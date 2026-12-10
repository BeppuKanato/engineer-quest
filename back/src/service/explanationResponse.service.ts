/**
 * Explanations to Aldo (2026-12-04, owner instruction).
 * Fixed prompts (feedbackGuidance.ts) asked after phases 3 / 5 / 6, before the
 * phase feedback is generated. Rows are append-only: "あとで答える" (DEFERRED)
 * may be recorded any number of times; once ANSWERED or DONT_KNOW is recorded,
 * the prompt is no longer asked. Deferred prompts come back with the next
 * scene's prompts. Nothing here depends on the experiment condition.
 */
import { Prisma, type ExplanationResponseStatus } from "@prisma/client";
import { AppError } from "../error/appError";
import { prisma } from "../lib/prisma";
import {
  EXPLANATION_MAX_CHARS,
  EXPLANATION_PROMPTS,
  FEEDBACK_GUIDANCE_VERSION,
  explanationPhaseOrder,
  explanationPromptById,
  type ExplanationPrompt,
} from "./feedbackGuidance";

const FINAL: readonly ExplanationResponseStatus[] = ["ANSWERED", "DONT_KNOW"];
const STATUSES: readonly ExplanationResponseStatus[] = ["ANSWERED", "DONT_KNOW", "DEFERRED"];

type Row = { promptId: string; status: ExplanationResponseStatus };
type Db = Pick<Prisma.TransactionClient, "explanationResponse" | "phaseLearningProgress">;

const requireString = (value: unknown, code: string, message: string) => {
  if (typeof value !== "string" || !value.trim()) throw new AppError(400, code, message);
  return value.trim();
};

/** Prompts still open when the learner finishes `phaseKey`: this scene's and earlier scenes' unanswered ones. */
export function pendingExplanationPrompts(courseId: string, phaseKey: string, rows: readonly Row[]) {
  const order = explanationPhaseOrder(courseId);
  const index = order.indexOf(phaseKey);
  if (index < 0) return [];
  const closed = new Set(rows.filter(row => FINAL.includes(row.status)).map(row => row.promptId));
  const deferCount = (id: string) => rows.filter(row => row.promptId === id && row.status === "DEFERRED").length;
  return order.slice(0, index + 1)
    .flatMap(phase => EXPLANATION_PROMPTS.filter(p => p.courseId === courseId && p.phaseKey === phase))
    .filter(p => !closed.has(p.id))
    .map(p => ({ id: p.id, phaseKey: p.phaseKey, central: p.central, prompt: p.prompt, deferCount: deferCount(p.id) }));
}

async function requireCompletedPhase(db: Db, userId: string, courseId: string, phaseKey: string) {
  if (!explanationPhaseOrder(courseId).includes(phaseKey)) throw new AppError(400, "INVALID_PHASE", "このフェーズには説明の問いがありません。");
  const progress = await db.phaseLearningProgress.findFirst({ where: { userId, courseId, phaseKey, status: "COMPLETED" }, select: { id: true } });
  if (!progress) throw new AppError(409, "PHASE_NOT_COMPLETED", "フェーズを終えてから答えてください。");
}

export async function listPendingExplanations(userId: string, courseIdInput: unknown, phaseKeyInput: unknown) {
  const courseId = requireString(courseIdInput, "INVALID_COURSE_ID", "単元を指定してください。");
  const phaseKey = requireString(phaseKeyInput, "INVALID_PHASE", "フェーズを指定してください。");
  if (!explanationPhaseOrder(courseId).includes(phaseKey)) return { prompts: [], maxChars: EXPLANATION_MAX_CHARS };
  await requireCompletedPhase(prisma, userId, courseId, phaseKey);
  const rows = await prisma.explanationResponse.findMany({ where: { userId, courseId }, select: { promptId: true, status: true } });
  return { prompts: pendingExplanationPrompts(courseId, phaseKey, rows), maxChars: EXPLANATION_MAX_CHARS };
}

export function validateExplanationAnswer(input: { courseId?: unknown; phaseKey?: unknown; promptId?: unknown; status?: unknown; text?: unknown }) {
  const courseId = requireString(input.courseId, "INVALID_COURSE_ID", "単元を指定してください。");
  const askedPhaseKey = requireString(input.phaseKey, "INVALID_PHASE", "フェーズを指定してください。");
  const prompt: ExplanationPrompt | null = explanationPromptById(requireString(input.promptId, "INVALID_PROMPT", "問いを指定してください。"));
  const order = explanationPhaseOrder(courseId);
  if (!prompt || prompt.courseId !== courseId || order.indexOf(prompt.phaseKey) < 0 || order.indexOf(prompt.phaseKey) > order.indexOf(askedPhaseKey)) {
    throw new AppError(400, "INVALID_PROMPT", "この場面の問いではありません。");
  }
  const status = STATUSES.find(s => s === input.status);
  if (!status) throw new AppError(400, "INVALID_STATUS", "回答の種類が正しくありません。");
  let text: string | null = null;
  if (status === "ANSWERED") {
    text = requireString(input.text, "EMPTY_EXPLANATION", "説明を入力してください。");
    if ([...text].length > EXPLANATION_MAX_CHARS) throw new AppError(400, "EXPLANATION_TOO_LONG", `${EXPLANATION_MAX_CHARS}文字以内で書いてください。`);
  } else if (input.text !== undefined && input.text !== null && input.text !== "") {
    throw new AppError(400, "INVALID_STATUS", "「分からない」「あとで答える」には本文を付けません。");
  }
  return { courseId, askedPhaseKey, promptId: prompt.id, status, text };
}

export async function recordExplanation(userId: string, input: Parameters<typeof validateExplanationAnswer>[0]) {
  const answer = validateExplanationAnswer(input);
  return prisma.$transaction(async (tx) => {
    await requireCompletedPhase(tx, userId, answer.courseId, answer.askedPhaseKey);
    const closed = await tx.explanationResponse.findFirst({ where: { userId, promptId: answer.promptId, status: { in: [...FINAL] } }, select: { id: true } });
    if (closed) throw new AppError(409, "ALREADY_ANSWERED", "この問いにはもう答えています。");
    const saved = await tx.explanationResponse.create({ data: { userId, ...answer, promptVersion: FEEDBACK_GUIDANCE_VERSION } });
    return { response: { id: saved.id, promptId: saved.promptId, status: saved.status, text: saved.text, createdAt: saved.createdAt.toISOString() } };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

export type ExplanationRow = { id: string; promptId: string; askedPhaseKey: string; status: ExplanationResponseStatus; text: string | null; createdAt: Date };

/**
 * Feedback input for one phase scene: the latest response of each prompt asked
 * in this scene, recorded before the cutoff. Returns undefined when nothing was
 * asked, so inputs without explanations keep their former shape.
 */
export function buildFeedbackExplanations(phaseKey: string, rowsChronological: readonly ExplanationRow[]) {
  const latest = new Map<string, ExplanationRow>();
  for (const row of rowsChronological) if (row.askedPhaseKey === phaseKey) latest.set(row.promptId, row);
  const entries = [...latest.values()].flatMap(row => {
    const prompt = explanationPromptById(row.promptId);
    return prompt ? [{
      sourceId: `explanation:${row.id}`,
      promptId: prompt.id,
      fromPhaseKey: prompt.phaseKey,
      conceptId: prompt.conceptId,
      central: prompt.central,
      prompt: prompt.prompt,
      keyPoints: [...prompt.keyPoints],
      status: row.status,
      text: row.status === "ANSWERED" ? row.text : null,
    }] : [];
  });
  return entries.length ? { version: FEEDBACK_GUIDANCE_VERSION, maxChars: EXPLANATION_MAX_CHARS, entries } : undefined;
}
