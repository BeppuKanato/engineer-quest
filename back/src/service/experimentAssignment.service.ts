import {
  FeedbackCondition,
  Prisma,
} from "@prisma/client";

import { AppError } from "../error/appError";
import { prisma } from "../lib/prisma";

export const HEXAD_FEEDBACK_EXPERIMENT_KEY = "HEXAD_FEEDBACK_2026";

/**
 * In-app assignment slots. The app only ever shows the slot number; the
 * condition name stays server-side so the label cannot reveal the arm.
 * 1 = STANDARD, 2 = TOP_1, 3 = ROULETTE.
 */
export const ASSIGNMENT_SLOT_CONDITIONS = {
  1: FeedbackCondition.STANDARD,
  2: FeedbackCondition.TOP_1,
  3: FeedbackCondition.ROULETTE,
} as const;

export type AssignmentSlot = keyof typeof ASSIGNMENT_SLOT_CONDITIONS;

export const isAssignmentSlot = (value: unknown): value is AssignmentSlot =>
  value === 1 || value === 2 || value === 3;

export const slotForCondition = (
  condition: FeedbackCondition | null | undefined
): AssignmentSlot => {
  const entry = Object.entries(ASSIGNMENT_SLOT_CONDITIONS).find(
    ([, c]) => c === condition
  );
  return entry ? (Number(entry[0]) as AssignmentSlot) : 1;
};

/**
 * New assignments always start at the default (slot 1 / STANDARD).
 * There is no automatic allocation; the slot is changed explicitly
 * in the app (or by the operator script) before feedback exists.
 */
export const ensureHexadFeedbackExperimentAssignment = async (
  tx: Prisma.TransactionClient,
  userId: string
) => {
  const existing = await tx.experimentAssignment.findUnique({
    where: {
      userId_experimentKey: {
        userId,
        experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY,
      },
    },
  });
  if (existing) return existing;

  return tx.experimentAssignment.create({
    data: {
      userId,
      experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY,
      condition: FeedbackCondition.STANDARD,
    },
  });
};

export const getExperimentAssignment = (
  userId: string,
  experimentKey: string
) =>
  prisma.experimentAssignment.findUnique({
    where: { userId_experimentKey: { userId, experimentKey } },
  });

export const getFeedbackCondition = async (userId: string) => {
  const assignment = await getExperimentAssignment(
    userId,
    HEXAD_FEEDBACK_EXPERIMENT_KEY
  );
  return assignment?.condition ?? null;
};

export const getFeedbackAssignmentSlot = async (
  userId: string
): Promise<AssignmentSlot> => slotForCondition(await getFeedbackCondition(userId));

/**
 * Change the caller's own assignment slot. Mirrors the operator script's
 * guards (setFeedbackExperimentCondition): a condition is never changed
 * after feedback has been generated for the user, and non-default slots
 * require a HEXAD response. Changing the slot clears the persisted
 * TOP_1 type so it is re-derived under the new condition.
 */
export const setFeedbackAssignmentSlot = async (
  userId: string,
  slot: AssignmentSlot
): Promise<AssignmentSlot> => {
  const condition = ASSIGNMENT_SLOT_CONDITIONS[slot];
  await prisma.$transaction(
    async (tx) => {
      const [feedbackCount, user] = await Promise.all([
        tx.feedbackV1.count({ where: { userId } }),
        tx.user.findUnique({
          where: { id: userId },
          select: { id: true, hexadResponse: { select: { id: true } } },
        }),
      ]);
      if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found");
      if (feedbackCount > 0) {
        throw new AppError(
          409,
          "FEEDBACK_ALREADY_EXISTS",
          "フィードバックが生成済みのため、設定は変更できません"
        );
      }
      if (condition !== FeedbackCondition.STANDARD && !user.hexadResponse) {
        throw new AppError(
          409,
          "HEXAD_RESPONSE_REQUIRED",
          "この設定には特性アンケートへの回答が必要です"
        );
      }
      await tx.experimentAssignment.upsert({
        where: {
          userId_experimentKey: {
            userId,
            experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY,
          },
        },
        update: { condition, top1Type: null, assignedAt: new Date() },
        create: {
          userId,
          experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY,
          condition,
        },
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  );
  return slot;
};

/** Conditions a unit row may hold (the unit-level experiment compares these two). */
export const UNIT_ASSIGNMENT_CONDITIONS = [
  FeedbackCondition.STANDARD,
  FeedbackCondition.ROULETTE,
] as const;
export type UnitAssignmentCondition = typeof UNIT_ASSIGNMENT_CONDITIONS[number];
export const isUnitAssignmentCondition = (value: unknown): value is UnitAssignmentCondition =>
  UNIT_ASSIGNMENT_CONDITIONS.includes(value as UnitAssignmentCondition);

/**
 * Feedback rows already generated for this learner's phases or unit of one
 * course. Event keys are `phase:<phase progress id>:...` and
 * `unit:<unit progress id>:...` (see feedbackV1.service resolveEventKey).
 */
export const countUnitFeedback = async (
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string
) => {
  const [phaseRows, unitRow] = await Promise.all([
    tx.phaseLearningProgress.findMany({ where: { userId, courseId }, select: { id: true } }),
    tx.unitLearningProgress.findUnique({ where: { userId_courseId: { userId, courseId } }, select: { id: true } }),
  ]);
  const prefixes = [
    ...phaseRows.map((row) => `phase:${row.id}:`),
    ...(unitRow ? [`unit:${unitRow.id}:`] : []),
  ];
  if (!prefixes.length) return 0;
  return tx.feedbackV1.count({
    where: { userId, OR: prefixes.map((prefix) => ({ eventKey: { startsWith: prefix } })) },
  });
};

/**
 * Set one unit's condition for one learner (operator use; 2026-12-04 owner
 * instruction). Refused once feedback exists for that unit, so a learner
 * never sees two conditions inside one unit. ROULETTE needs a HEXAD response.
 */
export const setUnitExperimentCondition = async (
  userId: string,
  courseId: string,
  condition: UnitAssignmentCondition
) =>
  prisma.$transaction(
    async (tx) => {
      const [user, course, feedbackCount] = await Promise.all([
        tx.user.findUnique({ where: { id: userId }, select: { id: true, hexadResponse: { select: { id: true } } } }),
        tx.course.findUnique({ where: { id: courseId }, select: { id: true } }),
        countUnitFeedback(tx, userId, courseId),
      ]);
      if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found");
      if (!course) throw new AppError(404, "COURSE_NOT_FOUND", "Course not found");
      if (feedbackCount > 0) {
        throw new AppError(409, "UNIT_FEEDBACK_ALREADY_EXISTS", "Feedback already exists for this unit");
      }
      if (condition !== FeedbackCondition.STANDARD && !user.hexadResponse) {
        throw new AppError(409, "HEXAD_RESPONSE_REQUIRED", "HEXAD required");
      }
      await ensureHexadFeedbackExperimentAssignment(tx, userId);
      return tx.experimentUnitAssignment.upsert({
        where: { userId_experimentKey_courseId: { userId, experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY, courseId } },
        update: { condition, assignedAt: new Date() },
        create: { userId, experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY, courseId, condition },
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  );

export const listUnitExperimentConditions = (userId: string) =>
  prisma.experimentUnitAssignment.findMany({
    where: { userId, experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY },
    orderBy: { courseId: "asc" },
    select: { courseId: true, condition: true, assignedAt: true },
  });

/**
 * 単元ごとの条件の自動割り当て（2026-12-10、リポジトリ所有者の指示。凍結範囲の例外）。
 * アカウント（User の行）を作る時点で、それまでにいる User の人数の偶数・奇数で決める。
 * - 偶数（最初の1人は 0 人目なので偶数）: 幅優先探索 STANDARD / 深さ優先探索 ROULETTE
 * - 奇数: 幅優先探索 ROULETTE / 深さ優先探索 STANDARD
 * 本番では研究者が参加者のアカウントを事前に順に作る運用を前提にする。
 * 既に条件がある単元と、フィードバックが出ている単元は変えない。
 * 例外の手直しは、これまでどおり setFeedbackUnitCondition スクリプトで行う。
 */
export const AUTO_ASSIGNED_BFS_COURSE_ID = "course-algorithm-breadth-first-search-v1";
export const AUTO_ASSIGNED_DFS_COURSE_ID = "course-algorithm-depth-first-search-v1";

export const unitConditionsForUserCount = (
  existingUserCount: number
): { courseId: string; condition: UnitAssignmentCondition }[] => {
  if (!Number.isInteger(existingUserCount) || existingUserCount < 0) {
    throw new Error(`Invalid user count: ${existingUserCount}`);
  }
  const even = existingUserCount % 2 === 0;
  return [
    { courseId: AUTO_ASSIGNED_BFS_COURSE_ID, condition: even ? FeedbackCondition.STANDARD : FeedbackCondition.ROULETTE },
    { courseId: AUTO_ASSIGNED_DFS_COURSE_ID, condition: even ? FeedbackCondition.ROULETTE : FeedbackCondition.STANDARD },
  ];
};

export const autoAssignUnitConditions = async (
  tx: Prisma.TransactionClient,
  userId: string,
  existingUserCount: number
) => {
  const assigned: { courseId: string; condition: UnitAssignmentCondition }[] = [];
  for (const target of unitConditionsForUserCount(existingUserCount)) {
    const existing = await tx.experimentUnitAssignment.findUnique({
      where: { userId_experimentKey_courseId: { userId, experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY, courseId: target.courseId } },
      select: { id: true },
    });
    if (existing) continue;
    if ((await countUnitFeedback(tx, userId, target.courseId)) > 0) continue;
    await tx.experimentUnitAssignment.create({
      data: { userId, experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY, courseId: target.courseId, condition: target.condition },
    });
    assigned.push(target);
  }
  return assigned;
};
