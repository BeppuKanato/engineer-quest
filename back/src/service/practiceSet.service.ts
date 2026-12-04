/**
 * Practice sets (2026-12-04, owner instruction).
 *
 * When phase or unit feedback is built, the code (never the LLM) picks up to
 * PRACTICE_SET_MAX_ITEMS questions of the unit the learner has reached:
 *  1. questions answered wrong on the first attempt (FIRST_MISS), the phase
 *     just completed first, then earlier phases from the most recent;
 *  2. questions of concepts whose explanation to Aldo was "分からない"
 *     (DONT_KNOW_CONCEPT), at most two per concept.
 * Questions already answered correctly in an earlier practice set of the unit
 * are left out. One set per feedback target (one completion of a phase/unit);
 * its contents are fixed when created, so regenerating feedback offers the
 * same set. Answers are recorded once and never enter the assessment evidence
 * or the concept progress. Nothing here depends on the experiment condition.
 */
import { Prisma } from "@prisma/client";
import { AppError } from "../error/appError";
import { prisma } from "../lib/prisma";
import { conceptDefinitions, evidenceSchema } from "./feedbackConcepts";
import { explanationPromptById } from "./feedbackGuidance";

export const PRACTICE_SET_VERSION = "practice-set-2026-12-04-v1";
export const PRACTICE_SET_MAX_ITEMS = 5;
const PER_CONCEPT = 2;

export type PracticeReason = "FIRST_MISS" | "DONT_KNOW_CONCEPT";
export type PracticeQuestion = { phaseKey: string; assessmentId: string; questionId: string; reason: PracticeReason; label: string };

const key = (q: { phaseKey: string; assessmentId: string; questionId: string }) => `${q.phaseKey}/${q.assessmentId}/${q.questionId}`;
const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};

export function selectPracticeQuestions(input: {
  courseId: string;
  /** Phases the feedback may look at, in learning order. */
  reachedPhaseKeys: readonly string[];
  /** The phase just completed; null for unit feedback. */
  currentPhaseKey: string | null;
  phaseRows: readonly { phaseKey: string; status: string; summary: unknown }[];
  explanationRows: readonly { promptId: string; status: string }[];
  /** Questions answered correctly in an earlier practice set of this unit. */
  masteredKeys: ReadonlySet<string>;
}): PracticeQuestion[] {
  const unit = conceptDefinitions.find(u => u.courseId === input.courseId);
  if (!unit) return [];
  const questions = unit.concepts.flatMap(concept => concept.questions.map(q => ({ ...q, conceptId: concept.conceptId })));
  const reached = new Set(input.reachedPhaseKeys);
  const completed = new Set(input.phaseRows.filter(row => row.status === "COMPLETED" && reached.has(row.phaseKey)).map(row => row.phaseKey));
  const chosen = new Map<string, PracticeQuestion>();
  const take = (q: (typeof questions)[number], reason: PracticeReason) => {
    const id = key(q);
    if (chosen.size >= PRACTICE_SET_MAX_ITEMS || chosen.has(id) || input.masteredKeys.has(id)) return false;
    chosen.set(id, { phaseKey: q.phaseKey, assessmentId: q.assessmentId, questionId: q.questionId, reason, label: q.questionLabel });
    return true;
  };

  // 1. First-attempt misses: the current phase first, then the most recent phases.
  const phaseOrder = [...input.reachedPhaseKeys].reverse()
    .sort((a, b) => Number(b === input.currentPhaseKey) - Number(a === input.currentPhaseKey));
  for (const phaseKey of phaseOrder) {
    if (!completed.has(phaseKey)) continue;
    const row = input.phaseRows.find(r => r.phaseKey === phaseKey && r.status === "COMPLETED");
    const parsed = evidenceSchema.safeParse(object(row?.summary).assessmentEvidence);
    if (!parsed.success) continue;
    const evidence = parsed.data;
    for (const q of questions) {
      if (q.phaseKey !== phaseKey || q.assessmentId !== evidence.assessmentId) continue;
      const first = evidence.records.find(record => record.questionId === q.questionId)?.attempts[0];
      if (first?.correct === false) take(q, "FIRST_MISS");
    }
  }

  // 2. Concepts the learner said they do not know (latest response per prompt).
  const latest = new Map<string, string>();
  for (const row of input.explanationRows) latest.set(row.promptId, row.status);
  const concepts = [...latest].filter(([, status]) => status === "DONT_KNOW")
    .map(([promptId]) => explanationPromptById(promptId)?.conceptId)
    .filter((id): id is string => !!id);
  for (const conceptId of [...new Set(concepts)]) {
    let added = 0;
    for (const q of questions) {
      if (added >= PER_CONCEPT) break;
      if (q.conceptId === conceptId && completed.has(q.phaseKey) && take(q, "DONT_KNOW_CONCEPT")) added++;
    }
  }
  return [...chosen.values()];
}

type SetWithItems = Prisma.PracticeSetGetPayload<{ include: { items: true } }>;
const view = (set: SetWithItems) => ({
  id: set.id,
  courseId: set.courseId,
  createdAt: set.createdAt.toISOString(),
  items: [...set.items].sort((a, b) => a.position - b.position).map(item => ({
    id: item.id, phaseKey: item.phaseKey, assessmentId: item.assessmentId, questionId: item.questionId,
    reason: item.reason, answeredAt: item.answeredAt?.toISOString() ?? null, correct: item.correct,
  })),
});

/**
 * The practice set of one feedback target. An existing set is returned as is
 * (fixed contents); otherwise one is created from `select()` when it picks any
 * question. Returns null when there is nothing to practise.
 */
export async function ensurePracticeSet(userId: string, courseId: string, sourceKey: string, select: () => PracticeQuestion[]) {
  const where = { userId_sourceKey: { userId, sourceKey } };
  const existing = await prisma.practiceSet.findUnique({ where, include: { items: true } });
  if (existing) return existing.items.length ? existing : null;
  const picked = select();
  if (!picked.length) return null;
  try {
    return await prisma.practiceSet.create({
      data: {
        userId, courseId, sourceKey, version: PRACTICE_SET_VERSION,
        items: { create: picked.map((q, position) => ({ position, phaseKey: q.phaseKey, assessmentId: q.assessmentId, questionId: q.questionId, reason: q.reason })) },
      },
      include: { items: true },
    });
  } catch (error) {
    // A concurrent build of the same feedback created it first: use that one.
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
    return prisma.practiceSet.findUnique({ where, include: { items: true } });
  }
}

/** Questions of this unit already answered correctly in a practice set. */
export async function masteredPracticeKeys(userId: string, courseId: string) {
  const rows = await prisma.practiceSetItem.findMany({ where: { correct: true, set: { userId, courseId } }, select: { phaseKey: true, assessmentId: true, questionId: true } });
  return new Set(rows.map(key));
}

export async function getPracticeSet(userId: string, setId: string) {
  const set = await prisma.practiceSet.findFirst({ where: { id: setId, userId }, include: { items: true } });
  if (!set) throw new AppError(404, "PRACTICE_SET_NOT_FOUND", "問題集が見つかりません。");
  return { set: view(set) };
}

/** First answer only; resending the same result is accepted, changing it is not. */
export async function answerPracticeItem(userId: string, setId: string, itemId: string, correctInput: unknown) {
  if (typeof correctInput !== "boolean") throw new AppError(400, "INVALID_ANSWER", "正誤を送ってください。");
  const item = await prisma.practiceSetItem.findFirst({ where: { id: itemId, setId, set: { userId } } });
  if (!item) throw new AppError(404, "PRACTICE_ITEM_NOT_FOUND", "問題が見つかりません。");
  await prisma.practiceSetItem.updateMany({ where: { id: itemId, answeredAt: null }, data: { answeredAt: new Date(), correct: correctInput } });
  const saved = await prisma.practiceSetItem.findUnique({ where: { id: itemId } });
  if (!saved) throw new AppError(404, "PRACTICE_ITEM_NOT_FOUND", "問題が見つかりません。");
  if (saved.correct !== correctInput) throw new AppError(409, "PRACTICE_ITEM_ALREADY_ANSWERED", "この問題には回答済みです。");
  return getPracticeSet(userId, setId);
}
