import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { AppError } from "../error/appError";
import { buildFeedbackV1Context } from "./feedbackV1.context";
import { generate, validateSelection, type Input } from "./feedbackV1.engine";
import { generateFeedbackV2, feedbackActionNotices, feedbackPlanningKey, feedbackSupportKey, supportPlanSchema, normalizedCommonFeedbackSchema, FEEDBACK_V2_STAGE1_PROMPT_VERSION, FEEDBACK_V2_PROMPT_VERSION, type CommonFeedback, type FeedbackV2Input, type SupportPlanResult } from "./feedbackV2.engine";
import { enqueueFeedbackTask, tasksEnabled, type FeedbackTaskPayload } from "./feedbackV1.tasks";
const json = (v: unknown): Prisma.InputJsonValue => JSON.parse(JSON.stringify(v));
/** Only a fully validated plan from this same feedback event and prompt version
 * may be reused. The saved input remains frozen across attempts.
 */
async function reusableStage1(feedbackId: string, planningKey: string): Promise<SupportPlanResult | undefined> {
  const record = await prisma.feedbackV1Call.findFirst({
    where: {
      feedbackId,
      data: { path: ["stage"], equals: "support-plan-validated" },
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { data: true },
  });
  const entry = record?.data;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return undefined;
  const audit = entry as Record<string, unknown>;
  // The validated-plan log entry carries the Stage 1 prompt version (the
  // engine logs each stage under its own version since the v19 integration).
  if (audit.promptVersion !== FEEDBACK_V2_STAGE1_PROMPT_VERSION || audit.planningKey !== planningKey) return undefined;
  const parsed = supportPlanSchema.safeParse(audit.plan);
  return parsed.success ? parsed.data : undefined;
}
async function reusableCommon(feedbackId: string, planningKey: string, plan: SupportPlanResult): Promise<CommonFeedback | undefined> {
  const record = await prisma.feedbackV1Call.findFirst({
    where: { feedbackId, data: { path: ["stage"], equals: "common-text-validated" } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { data: true },
  });
  const entry = record?.data;
  if (!entry || typeof entry !== "object" || Array.isArray(entry) || entry.promptVersion !== FEEDBACK_V2_PROMPT_VERSION || entry.planningKey !== planningKey || entry.supportKey !== feedbackSupportKey(plan)) return undefined;
  const parsed = normalizedCommonFeedbackSchema.safeParse(entry.common);
  return parsed.success ? parsed.data : undefined;
}
const generateForExperiment = async (
  input: Input,
  generator: typeof generate,
  log: (entry: unknown) => Promise<void>,
  feedbackId?: string,
) => {
  if (generator === generate && input.experimentV2) {
    const v2Input = input as FeedbackV2Input;
    const key = feedbackPlanningKey(v2Input);
    const previous = feedbackId ? await reusableStage1(feedbackId, key) : undefined;
    return generateFeedbackV2(v2Input, undefined, log, previous, previous && feedbackId ? await reusableCommon(feedbackId, key, previous) : undefined);
  }
  return generator(input, undefined, log);
};
function validateGeneratedSelection(input: Input, result: Awaited<ReturnType<typeof generateForExperiment>>, original?: Input) {
  const validation = validateSelection(input, result.selection);
  const composed = (result as { composedFeedback?: { recommendations: { candidateId: string }[] } }).composedFeedback;
  if (composed) {
    if (original) {
      for (const c of result.selection.candidates ?? [result.selection]) {
        if (!c.actionId) continue;
        const before = original.targets[c.actionId]?.find(t => t.id === c.targetId);
        const after = input.targets[c.actionId]?.find(t => t.id === c.targetId);
        if (before?.name !== after?.name || before?.learningContent !== after?.learningContent
          || JSON.stringify(before?.facts?.achievement, ["conditionText","conditionCode","courseId","phaseKey","conditionUnitIds","acquired"]) !==
            JSON.stringify(after?.facts?.achievement, ["conditionText","conditionCode","courseId","phaseKey","conditionUnitIds","acquired"]))
          throw new Error("TARGET_NOT_AVAILABLE: recommendation facts changed");
      }
    }
    const seenNotices = (result as {actionNotices?:string[]}).actionNotices;
    if (seenNotices && JSON.stringify(seenNotices) !== JSON.stringify(feedbackActionNotices(input,result.selection))) {
      throw new Error("TARGET_NOT_AVAILABLE: common notices changed");
    }
    // Keep short, code-issued candidate IDs in the UI even after refreshing URL availability.
    composed.recommendations.forEach((candidate, i) => {
      if (validation.candidates[i]) validation.candidates[i].candidateId = candidate.candidateId;
    });
  }
  return validation;
}

export type FeedbackV1Kind = "mission" | "create" | "phase" | "unit";

/**
 * Display stage of an in-progress generation, for the waiting screen's lines.
 * The call log's stage names differ between engines (v1: analysis/selection;
 * v2: support/compose/frame) and include bookkeeping entries; normalize them onto
 * the four display stages. Call records are written when a call completes, so
 * the stage reflects the latest finished step: no generation call yet (or only
 * bookkeeping entries such as manual_retry) reads as "preparing". Unknown
 * future stage names also fall back to "preparing" rather than failing.
 */
export type FeedbackGenerationStage = "preparing" | "analysis" | "selection" | "validation";
const GENERATION_STAGE_BY_LOG_STAGE: Record<string, FeedbackGenerationStage> = {
  analysis: "analysis",
  support: "analysis",
  "support-plan-reused": "analysis",
  "support-plan-validated": "analysis",
  "source-id-validation": "analysis",
  selection: "selection",
  compose: "selection",
  "common-text-validated": "selection",
  "common-text-reused": "selection",
  frame: "selection",
  validation: "validation",
};
async function generationStage(feedbackId: string): Promise<FeedbackGenerationStage> {
  try {
    const latest = await prisma.feedbackV1Call.findFirst({
      where: { feedbackId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: { data: true },
    });
    const data = latest?.data;
    const raw = data && typeof data === "object" && !Array.isArray(data)
      ? (data as Record<string, unknown>).stage : undefined;
    return typeof raw === "string" ? GENERATION_STAGE_BY_LOG_STAGE[raw] ?? "preparing" : "preparing";
  } catch {
    // Stage is display-only progress information; never fail the response for it.
    return "preparing";
  }
}

// New-flow events are identified by the progress row plus its completion time,
// so re-completing the same phase/unit later is a distinct feedback event.
async function resolveEventKey(userId: string, kind: FeedbackV1Kind, eventId: string): Promise<string> {
  if (kind === "phase") {
    const [courseId, phaseKey] = eventId.split(":");
    const row = courseId && phaseKey ? await prisma.phaseLearningProgress.findUnique({ where: { userId_courseId_phaseKey: { userId, courseId, phaseKey } } }) : null;
    if (!row || row.status !== "COMPLETED" || !row.completedAt) throw new AppError(404, "EVENT_NOT_FOUND", "Completion event not found");
    return `phase:${row.id}:${row.completedAt.toISOString()}`;
  }
  if (kind === "unit") {
    const row = await prisma.unitLearningProgress.findUnique({ where: { userId_courseId: { userId, courseId: eventId } } });
    if (!row || row.status !== "COMPLETED" || !row.completedAt) throw new AppError(404, "EVENT_NOT_FOUND", "Completion event not found");
    return `unit:${row.id}:${row.completedAt.toISOString()}`;
  }
  return `${kind}:${eventId}`;
}

export async function feedbackV1(firebaseUid: string, kind: FeedbackV1Kind, eventId: string, start = false, generator: typeof generate = generate, retryFailed = false) {
  const user = await prisma.user.findUnique({ where: { firebaseUid }, select: { id: true } });
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found");
  // Previously generated results remain immutable; v1 applies to new events.
  if (kind === "create") {
    const legacy = await prisma.createQuestFeedback.findFirst({ where: { submissionId: eventId, submission: { attempt: { userId: user.id } }, status: "COMPLETED" } });
    if (legacy) return { conceptSnapshot: null, id: undefined, status: legacy.status, source: "GENERATED", requestedAt: legacy.createdAt.toISOString(), completedAt: legacy.generatedAt?.toISOString() ?? null, feedback: { currentState: legacy.currentState, nextGoal: legacy.nextGoal, nextStep: legacy.nextStep, actionType: legacy.actionType, actionLabel: legacy.actionLabel } };
  }
  const key = await resolveEventKey(user.id, kind, eventId);
  let row = await prisma.feedbackV1.findUnique({ where: { eventKey: key } });
  let created = false;
  if (row && row.userId !== user.id) throw new AppError(404, "EVENT_NOT_FOUND", "Event not found");
  if (row?.status === "GENERATING" && Date.now() - row.createdAt.getTime() > (tasksEnabled() ? 35 : 10) * 60_000) {
    await prisma.feedbackV1.updateMany({ where: { id: row.id, status: "GENERATING" }, data: { status: "FAILED", failureCode: "GENERATION_INTERRUPTED_OR_TIMEOUT" } });
    row = await prisma.feedbackV1.findUniqueOrThrow({ where: { eventKey: key } });
  }
  if (retryFailed) {
    if (!row) throw new AppError(404, "FEEDBACK_NOT_FOUND", "Feedback not found");
    if (row.status === "FAILED") {
      const restarted = await prisma.feedbackV1.updateMany({
        where: { id: row.id, userId: user.id, status: "FAILED" },
        data: { status: "GENERATING", failureCode: null, generatedAt: null,
          createdAt: new Date(), retryCount: { increment: 1 }, runAttempts: 0,
          runToken: null, runExpiresAt: null },
      });
      if (restarted.count === 1) {
        created = true;
        await prisma.feedbackV1Call.create({ data: { feedbackId: row.id, data: json({
          stage: "manual_retry", attemptedAt: new Date().toISOString(),
          previousFailureCode: row.failureCode, previousRetryCount: row.retryCount,
        }) } });
      }
      row = await prisma.feedbackV1.findUniqueOrThrow({ where: { eventKey: key } });
    }
  }
  if (row?.status === "COMPLETED" && start) {
    await prisma.feedbackV1Interaction.create({ data: { id: crypto.randomUUID(), feedbackId: row.id, type: "REUSED", data: { occurredAt: new Date().toISOString() } } });
  }
  if (!row && start) {
    const context = await buildFeedbackV1Context(firebaseUid, kind, eventId);
    if (await resolveEventKey(user.id, kind, eventId) !== key) throw new AppError(409, "COMPLETION_CHANGED", "Completion changed; retry feedback request");
    try {
      row = await prisma.feedbackV1.create({ data: { userId: user.id, eventKey: key, condition: context.condition, status: "GENERATING", input: json(context.input) } });
      created = true;
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
      row = await prisma.feedbackV1.findUniqueOrThrow({ where: { eventKey: key } });
    }
  }
  if (tasksEnabled() && start && row?.status === "GENERATING") {
    // Repeated POST is safe: deterministic Cloud Tasks names deduplicate dispatch.
    // If enqueueing fails the row remains retryable on the next POST.
    try {
      await enqueueFeedbackTask({ feedbackId: row.id, kind, eventId, retryCount: row.retryCount });
    } catch (error) {
      console.error("feedback_v1_enqueue_failed", { id: row.id, error });
      throw new AppError(503, "FEEDBACK_QUEUE_UNAVAILABLE", "Unable to enqueue feedback");
    }
  } else if (created && row && !tasksEnabled()) {
    const id = row.id;
    const context = { input: row.input as unknown as Input };
    void (async () => {
      try {
        const result = await generateForExperiment(context.input, generator, async data => {
          await prisma.feedbackV1Call.create({ data: { feedbackId: id, data: json(data) } });
        }, id);
        // Recheck access and execution constraints after generation; never trust a model URL.
        const fresh = await buildFeedbackV1Context(firebaseUid, kind, eventId, context.input.experimentV2);
        result.validation = validateGeneratedSelection({ ...fresh.input, hexad: context.input.hexad }, result, context.input);
        await prisma.feedbackV1.update({ where: { id, status: "GENERATING" }, data: { status: "COMPLETED", result: json(result), generatedAt: new Date() } });
      } catch (error) {
        await prisma.feedbackV1.update({ where: { id }, data: { status: "FAILED", failureCode: error instanceof Error ? error.message : "GENERATION_FAILED" } });
      }
    })().catch(error => console.error("feedback_v1_persistence_failed", { id, error }));
  }
  if (!row) throw new AppError(404, "FEEDBACK_NOT_FOUND", "Feedback not found");
  const stage = row.status === "GENERATING" ? await generationStage(row.id) : null;
  return response(row, stage);
}

/** Manually retry a FAILED feedback using its original saved input. */
export function retryFailedFeedbackV1(firebaseUid: string, kind: FeedbackV1Kind, eventId: string) {
  return feedbackV1(firebaseUid, kind, eventId, true, generate, true);
}

// Cloud Tasks runs this in a dedicated authenticated HTTP request. The database
// claim is atomic across Cloud Run instances, unlike the former fire-and-forget promise.
export async function processFeedbackV1Task(
  payload: FeedbackTaskPayload,
  generator: typeof generate = generate,
): Promise<"done" | "retry"> {
  const row = await prisma.feedbackV1.findUnique({
    where: { id: payload.feedbackId },
    include: { user: { select: { firebaseUid: true } } },
  });
  if (!row || row.status !== "GENERATING" || (payload.retryCount ?? 0) !== row.retryCount) return "done";
  if (Date.now() - row.createdAt.getTime() > 35 * 60_000) {
    await prisma.feedbackV1.updateMany({ where: { id: row.id, status: "GENERATING" }, data: { status: "FAILED", failureCode: "GENERATION_EXPIRED" } });
    return "done";
  }
  if (row.runExpiresAt && row.runExpiresAt.getTime() > Date.now()) {
    // If the original Cloud Run instance dies, ordinary Cloud Tasks retries
    // would be exhausted before its lease expires. Schedule one follow-up
    // after the lease deadline; a completed job will simply acknowledge it.
    await enqueueFeedbackTask(payload, row.runAttempts, new Date(row.runExpiresAt.getTime() + 5000));
    return "done";
  }
  if (row.runAttempts >= 3) {
    await prisma.feedbackV1.updateMany({ where: { id: row.id, status: "GENERATING" }, data: { status: "FAILED", failureCode: "MAX_GENERATION_ATTEMPTS" } });
    return "done";
  }
  const token = crypto.randomUUID();
  const acquired = await prisma.feedbackV1.updateMany({
    where: { id: row.id, status: "GENERATING", OR: [{ runExpiresAt: null }, { runExpiresAt: { lte: new Date() } }] },
    data: { runToken: token, runExpiresAt: new Date(Date.now() + 300_000), runAttempts: { increment: 1 } },
  });
  if (acquired.count !== 1) {
    const active = await prisma.feedbackV1.findUnique({ where: { id: row.id } });
    if (active?.status === "GENERATING" && active.runExpiresAt) {
      await enqueueFeedbackTask(payload, active.runAttempts, new Date(active.runExpiresAt.getTime() + 5000));
    }
    return "done";
  }

  const owned = { id: row.id, status: "GENERATING" as const, runToken: token };
  try {
    // Fail closed if an event has been re-completed since the request was made.
    if (await resolveEventKey(row.userId, payload.kind, payload.eventId) !== row.eventKey) {
      throw new Error("COMPLETION_CHANGED");
    }
    const savedInput = row.input as unknown as Input;
    const logCall = async (data: unknown) => {
      await prisma.feedbackV1Call.create({ data: { feedbackId: row.id, data: json(data) } });
    };
    // Generate against the saved input, then re-validate against a freshly
    // built context. If a recommended target moved between the request
    // snapshot and re-validation (e.g. the learner completed the target
    // unit meanwhile), the completed generation is discarded by the
    // validation although the text itself is fine. Re-run generation once
    // with a refreshed context instead of failing the row: the new attempt
    // recommends against current targets. A second TARGET_NOT_AVAILABLE
    // failure keeps the existing terminal outcome (see the catch below).
    let generationInput = savedInput;
    let result = await generateForExperiment(generationInput, generator, logCall, row.id);
    const validateAgainstFresh = async () => {
      const fresh = await buildFeedbackV1Context(row.user.firebaseUid, payload.kind, payload.eventId, savedInput.experimentV2);
      return validateGeneratedSelection({ ...fresh.input, hexad: savedInput.hexad }, result, generationInput);
    };
    try {
      result.validation = await validateAgainstFresh();
    } catch (error) {
      if (!(error instanceof Error) || !error.message.startsWith("TARGET_NOT_AVAILABLE")) throw error;
      await prisma.feedbackV1Call.create({ data: { feedbackId: row.id, data: json({
        stage: "target_refresh_retry", attemptedAt: new Date().toISOString(),
        previousFailureCode: "TARGET_NOT_AVAILABLE",
      }) } });
      const refreshed = await buildFeedbackV1Context(row.user.firebaseUid, payload.kind, payload.eventId, savedInput.experimentV2);
      generationInput = { ...refreshed.input, hexad: savedInput.hexad };
      result = await generateForExperiment(generationInput, generator, logCall, row.id);
      result.validation = await validateAgainstFresh();
    }
    const updated = await prisma.feedbackV1.updateMany({
      where: owned,
      data: { status: "COMPLETED", result: json(result), generatedAt: new Date(), runToken: null, runExpiresAt: null, failureCode: null },
    });
    if (updated.count !== 1) console.warn("feedback_v1_claim_lost", { id: row.id });
    return "done";
  } catch (error) {
    const message = error instanceof Error ? error.message : "GENERATION_FAILED";
    const nonRetryable = /^(UNSUPPORTED_|UNKNOWN_EVIDENCE_SOURCE|MISSING_CONCEPT_CLAIMS|INVALID_|ACTION_NOT_ALLOWED|TARGET_NOT_AVAILABLE|STANDARD_HEXAD_LEAK|HEXAD_|COMPLETION_CHANGED|EVENT_NOT_FOUND|HEXAD_RESPONSE_REQUIRED)/.test(message);
    if (!nonRetryable && row.runAttempts + 1 < 3) {
      await prisma.feedbackV1.updateMany({
        where: owned,
        data: { runToken: null, runExpiresAt: null, failureCode: message.slice(0, 1000) },
      });
      console.warn("feedback_v1_retryable_failure", { id: row.id, attempt: row.runAttempts + 1, error: message });
      return "retry";
    }
    await prisma.feedbackV1.updateMany({
      where: owned,
      data: { status: "FAILED", failureCode: message.slice(0, 1000), runToken: null, runExpiresAt: null },
    });
    console.error("feedback_v1_terminal_failure", { id: row.id, error: message });
    return "done";
  }
}

function response(row: { id: string; status: string; createdAt: Date; generatedAt: Date | null; result: Prisma.JsonValue | null; input?: Prisma.JsonValue }, stage: FeedbackGenerationStage | null = null) {
  const result = row.result as unknown as (Awaited<ReturnType<typeof generate>> & { feedbackText?: string }) | null;
  const learning = (row.input as unknown as { learning?: { conceptSnapshot?: unknown } } | undefined)?.learning;
  const goal = (row.input as unknown as Input | null)?.bigGoal;
  const goalSnapshot = goal ? {
    displayText: goal.displayText,
    status: goal.status,
    progress: goal.progress.fraction,
    requirements: goal.progress.requirements ?? [],
  } : null;
  // Structured sections (feedback-result-v2/v3/v4/v5/v6) are the learner-facing source
  // of truth when present. Legacy saved results (v1 composed shape or the V1
  // engine) have no sections: keep the previous flat mapping for them.
  // v3 adds the two framing slots (meaningText / inviteText); v2 records do
  // not carry them, so they read as null and the front omits the slot lines.
  // v4 merges the goal and the step into one nextActionText: the stored
  // selection carries that merged text as both nextGoal and nextStep, so the
  // response nulls nextGoal for v4 results and the front renders the merged
  // step plus its reason without the separate goal box. Stored v2/v3 results
  // keep their distinct nextGoal / nextStep mapping unchanged.
  // v5 separates the goal and the step again (nextGoalText / nextStepText):
  // the stored selection carries a distinct nextGoal, so the response
  // returns it and the front renders the goal band as with v3.
  // v6 keeps the v5 shape; only the recommendation count changes (Stage 1
  // approves exactly one candidate, so the selection holds one candidate).
  const composed = (result as unknown as { composedFeedback?: {
    schemaVersion?: string; praise?: string; praiseHeadline?: string;
    meaningText?: string;
    strength?: string; strengthHeadline?: string;
    improvement?: string | null; improvementHeadline?: string | null;
    currentState?: string | null;
    inviteText?: string;
  } | null } | null)?.composedFeedback ?? null;
  const structured = composed?.schemaVersion === "feedback-result-v2" || composed?.schemaVersion === "feedback-result-v3" || composed?.schemaVersion === "feedback-result-v4" || composed?.schemaVersion === "feedback-result-v5" || composed?.schemaVersion === "feedback-result-v6" ? composed : null;
  const notices = (result as { actionNotices?: unknown } | null)?.actionNotices;
  const actionNotices = Array.isArray(notices) ? notices.filter((x): x is string => typeof x === "string") : [];
  const isV4 = composed?.schemaVersion === "feedback-result-v4";
  return { conceptSnapshot: learning?.conceptSnapshot ?? null, goalSnapshot, id: row.id, status: row.status, stage, source: "GENERATED", requestedAt: row.createdAt.toISOString(), completedAt: row.generatedAt?.toISOString() ?? null,
    feedback: result ? { actionNotices, praise: structured?.praise ?? null, praiseHeadline: structured?.praiseHeadline ?? null, meaningText: structured?.meaningText ?? null, strength: structured?.strength ?? null, strengthHeadline: structured?.strengthHeadline ?? null, improvement: structured?.improvement ?? null, improvementHeadline: structured?.improvementHeadline ?? null, currentState: structured ? structured.currentState ?? null : result.analysis.currentState, inviteText: structured?.inviteText ?? null, explanation: result.feedbackText ?? null, nextGoal: isV4 ? null : result.selection.nextGoal, nextStep: result.selection.nextStep, reason: result.selection.reason, actionType: "V1_ACTION", actionLabel: result.selection.actionLabel, actionHref: result.validation.actionHref, recommendations: (result.selection.candidates ?? [result.selection]).map((candidate, index) => ({
      candidateId: result.validation.candidates?.[index]?.candidateId ?? `candidate-${index+1}`,
      actionId: candidate.actionId,
      nextStep: candidate.nextStep, reason: candidate.reason, actionLabel: candidate.actionLabel,
      actionHref: result.validation.candidates?.[index]?.actionHref ?? (index === 0 ? result.validation.actionHref : null),
    })), recommendation: result.selection } : null };
}
