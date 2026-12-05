/**
 * Per-unit experiment condition (2026-12-04). No database: the context builder
 * runs against in-memory fixtures (same shape as verifyFeedbackConsultationInput).
 *  (a) no unit row -> the person-level condition is used, as before
 *  (b) a unit row overrides the person-level condition for that unit only
 *  (c) a unit row of another unit has no effect
 *  (d) a saved input with another condition fails closed on regeneration
 *  (e) unit rows other than STANDARD / ROULETTE are refused
 *  (f) a ROULETTE unit without a HEXAD response is refused
 *  (g) the unit feedback count looks only at this unit's phase/unit event keys
 */
import assert from "node:assert/strict";
import type { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { buildFeedbackV1Context } from "../service/feedbackV1.context";
import { countUnitFeedback, isUnitAssignmentCondition } from "../service/experimentAssignment.service";
import { resolveHexadCondition } from "../service/feedbackHexadConditions";
import * as achievements from "../service/achievement.service";
import * as goals from "../service/bigGoal.service";

const bfs = "course-algorithm-breadth-first-search-v1";
const dfs = "course-algorithm-depth-first-search-v1";
const hexadResponse = {
  questionnaireVersion: "test", philanthropistScore: 24, socialiserScore: 20, freeSpiritScore: 18,
  achieverScore: 22, disruptorScore: 10, playerScore: 26,
};

async function main() {
  const db = prisma as unknown as Record<string, unknown>;
  const phaseRows = [{ id: "progress", phaseKey: "bfs-check", courseId: bfs, status: "COMPLETED", summary: null, startedAt: new Date(), completedAt: new Date() }];
  let personCondition = "STANDARD";
  let unitRows: { courseId: string; condition: string }[] = [];
  let hexad: typeof hexadResponse | null = hexadResponse;
  db.user = {
    findUnique: async () => ({
      id: "owner", firebaseUid: "uid", experience: 0, selectedTargetAchievementId: null, hexadResponse: hexad,
      experimentAssignments: [{ id: "a", condition: personCondition, top1Type: null, assignedAt: new Date(0) }],
      experimentUnitAssignments: unitRows,
    }),
  };
  db.course = { findUnique: async () => ({ id: bfs, title: "幅優先探索" }), findMany: async () => [{ id: bfs, title: "幅優先探索" }] };
  db.unitLearningProgress = { findUnique: async () => ({ status: "IN_PROGRESS", completedAt: null }), findMany: async () => [] };
  db.phaseLearningProgress = { findMany: async () => phaseRows };
  db.learningEvent = { findMany: async () => [] };
  db.aiConsultation = { findMany: async () => [] };
  db.practiceSet = { findUnique: async () => null, create: async () => { throw new Error("no practice set expected"); } };
  db.practiceSetItem = { findMany: async () => [] };
  db.explanationResponse = { findMany: async () => [] };
  for (const name of ["createQuest", "knowledgeCard", "achievement", "questPost", "feedbackV1", "createQuestFeedback"]) db[name] = { findMany: async () => [] };
  db.bigGoal = { findFirst: async () => null };
  (achievements as { getAchievementsByUser: unknown }).getAchievementsByUser = async () => ({ groups: [] });
  (goals as { getActiveBigGoal: unknown }).getActiveBigGoal = async () => null;
  (goals as { loadBigGoalFacts: unknown }).loadBigGoalFacts = async () => ({});
  const phaseEvent = `${bfs}:bfs-check:bfs-code-mapping`;

  // (a)
  const plain = await buildFeedbackV1Context("uid", "phase", phaseEvent);
  assert.equal(plain.condition, "STANDARD");
  assert.equal(plain.input.experimentV2?.condition, "STANDARD");

  // (b) phase and unit events of BFS both follow the BFS row.
  unitRows = [{ courseId: bfs, condition: "ROULETTE" }];
  const roulette = await buildFeedbackV1Context("uid", "phase", phaseEvent);
  assert.equal(roulette.condition, "ROULETTE", "stored feedback row records the unit condition");
  assert.equal(roulette.input.experimentV2?.condition, "ROULETTE");
  assert.ok(roulette.input.experimentV2?.audit.selectedType, "a type is drawn for the ROULETTE unit");

  // (b') the person-level ROULETTE is overridden by a STANDARD unit row.
  personCondition = "ROULETTE";
  unitRows = [{ courseId: bfs, condition: "STANDARD" }];
  assert.equal((await buildFeedbackV1Context("uid", "phase", phaseEvent)).condition, "STANDARD");
  personCondition = "STANDARD";

  // (c)
  unitRows = [{ courseId: dfs, condition: "ROULETTE" }];
  assert.equal((await buildFeedbackV1Context("uid", "phase", phaseEvent)).condition, "STANDARD",
    "another unit's row does not leak into this unit");

  // (d)
  unitRows = [{ courseId: bfs, condition: "ROULETTE" }];
  await assert.rejects(
    () => buildFeedbackV1Context("uid", "phase", phaseEvent, resolveHexadCondition("STANDARD", null)),
    /EXPERIMENT_CONDITION_CHANGED/,
  );

  // (e)
  unitRows = [{ courseId: bfs, condition: "TOP_1" }];
  await assert.rejects(() => buildFeedbackV1Context("uid", "phase", phaseEvent), /UNIT_CONDITION_NOT_SUPPORTED/);
  assert.equal(isUnitAssignmentCondition("TOP_1"), false);
  assert.equal(isUnitAssignmentCondition("MULTI"), false);
  assert.equal(isUnitAssignmentCondition("ROULETTE"), true);

  // (f)
  unitRows = [{ courseId: bfs, condition: "ROULETTE" }];
  hexad = null;
  await assert.rejects(() => buildFeedbackV1Context("uid", "phase", phaseEvent), /HEXAD required/);
  hexad = hexadResponse;

  // (g)
  let where: { userId: string; OR: { eventKey: { startsWith: string } }[] } | null = null;
  const tx = {
    phaseLearningProgress: { findMany: async () => [{ id: "p1" }, { id: "p2" }] },
    unitLearningProgress: { findUnique: async () => ({ id: "u1" }) },
    feedbackV1: { count: async (args: { where: typeof where }) => { where = args.where; return 3; } },
  } as unknown as Prisma.TransactionClient;
  assert.equal(await countUnitFeedback(tx, "owner", bfs), 3);
  assert.deepEqual(where, { userId: "owner", OR: [
    { eventKey: { startsWith: "phase:p1:" } }, { eventKey: { startsWith: "phase:p2:" } }, { eventKey: { startsWith: "unit:u1:" } },
  ] });
  const empty = {
    phaseLearningProgress: { findMany: async () => [] },
    unitLearningProgress: { findUnique: async () => null },
    feedbackV1: { count: async () => { throw new Error("must not count without progress rows"); } },
  } as unknown as Prisma.TransactionClient;
  assert.equal(await countUnitFeedback(empty, "owner", bfs), 0);

  console.log("PASS: unit condition override, fallback, isolation between units, frozen-condition guard, allowed conditions, HEXAD guard, unit feedback count");
}

void main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
