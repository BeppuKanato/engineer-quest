/**
 * Explanations to Aldo, phase objectives and level policy (2026-12-04).
 * No database: services run against in-memory fixtures.
 *  (a) definitions: 4 units x 3 scenes, one central prompt each, ids unique,
 *      A* never refers to Dijkstra, scene/level policy for every scene
 *  (b) pending prompts: deferred ones come back with the next scene, closed ones never
 *  (c) answer validation: 150 chars, prompt/scene/course checks, no text unless ANSWERED
 *  (d) feedback input: latest response per prompt of this scene only; absent when none
 *  (e) evidence registry: explanation sources only when explanations exist
 *  (f) Stage 1: levels outside the policy are rejected; judgements of
 *      non-answered prompts or missing key points are dropped
 *  (g) context: stageGoals carries objective/levels and the unit route; learning.explanations present
 *  (h) unit route: unit objective and the scenes still ahead, none at the unit end
 */
import assert from "node:assert/strict";
import { prisma } from "../lib/prisma";
import {
  EXPLANATION_MAX_CHARS, EXPLANATION_PROMPTS, SCENE_LEVEL_POLICY, UNIT_GUIDANCE,
  explanationPhaseOrder, explanationPromptsFor, sceneGuidance, unitRoute,
} from "../service/feedbackGuidance";
import { buildFeedbackExplanations, pendingExplanationPrompts, validateExplanationAnswer } from "../service/explanationResponse.service";
import { buildEvidenceSources } from "../service/feedbackV1.evidence";
import { availableFeedbackCandidates, validateStage1, type FeedbackV2Input, type SupportPlanResult } from "../service/feedbackV2.engine";
import { resolveHexadCondition } from "../service/feedbackHexadConditions";
import { conceptDefinitions } from "../service/feedbackConcepts";
import { buildFeedbackV1Context } from "../service/feedbackV1.context";
import * as achievements from "../service/achievement.service";
import * as goals from "../service/bigGoal.service";

const bfs = "course-algorithm-breadth-first-search-v1";
const astar = "course-algorithm-astar-v1";

async function main() {
  // (a)
  assert.equal(Object.keys(UNIT_GUIDANCE).length, 4);
  assert.equal(new Set(EXPLANATION_PROMPTS.map(p => p.id)).size, EXPLANATION_PROMPTS.length, "prompt ids are unique");
  for (const courseId of Object.keys(UNIT_GUIDANCE)) {
    const phases = conceptDefinitions.find(u => u.courseId === courseId)?.phases.map(p => p.id) ?? [];
    for (const phaseKey of explanationPhaseOrder(courseId)) {
      assert.ok(phases.includes(phaseKey), `${phaseKey} exists in the unit`);
      const prompts = explanationPromptsFor(courseId, phaseKey);
      assert.ok(prompts.length >= 2 && prompts.length <= 4, `${phaseKey} has 2-4 prompts`);
      assert.equal(prompts.filter(p => p.central).length, 1, `${phaseKey} has one central prompt`);
      assert.ok(prompts.every(p => p.keyPoints.length >= 1 && !/です|ます/.test(p.prompt)), `${phaseKey} prompts are in Aldo's voice`);
      assert.ok(sceneGuidance(courseId, phaseKey)?.objective);
    }
    assert.equal(sceneGuidance(courseId, null)?.allowedLevels.primary, "FR", "unit end is FR-centred");
  }
  assert.ok(EXPLANATION_PROMPTS.filter(p => p.courseId === astar).every(p => !p.prompt.includes("ダイクストラ")), "A* prompts never assume Dijkstra");
  assert.deepEqual(SCENE_LEVEL_POLICY["code-check"], { ...SCENE_LEVEL_POLICY["code-check"], primary: "FP", secondary: "FT" });
  assert.equal(sceneGuidance(bfs, "bfs-intro"), null, "phases without feedback get no guidance");

  // (b)
  assert.deepEqual(pendingExplanationPrompts(bfs, "bfs-check", []).map(p => p.id), explanationPromptsFor(bfs, "bfs-check").map(p => p.id));
  const rows = [
    { promptId: "bfs-check:explain-1", status: "DEFERRED" as const },
    { promptId: "bfs-check:explain-1", status: "DEFERRED" as const },
    { promptId: "bfs-check:explain-2", status: "ANSWERED" as const },
    { promptId: "bfs-check:explain-3", status: "DONT_KNOW" as const },
  ];
  const next = pendingExplanationPrompts(bfs, "bfs-code-check", rows);
  assert.equal(next[0].id, "bfs-check:explain-1", "deferred prompt comes first in the next scene");
  assert.equal(next[0].deferCount, 2);
  assert.ok(!next.some(p => p.id === "bfs-check:explain-2" || p.id === "bfs-check:explain-3"), "closed prompts are not asked again");
  assert.equal(next.length, 1 + explanationPromptsFor(bfs, "bfs-code-check").length);
  assert.deepEqual(pendingExplanationPrompts(bfs, "bfs-intro", []), []);

  // (c)
  const base = { courseId: bfs, phaseKey: "bfs-code-check", promptId: "bfs-check:explain-1" };
  assert.equal(validateExplanationAnswer({ ...base, status: "ANSWERED", text: "あ".repeat(EXPLANATION_MAX_CHARS) }).text?.length, 150);
  assert.throws(() => validateExplanationAnswer({ ...base, status: "ANSWERED", text: "あ".repeat(151) }), /150文字/);
  assert.throws(() => validateExplanationAnswer({ ...base, status: "ANSWERED", text: "  " }), /説明を入力/);
  assert.throws(() => validateExplanationAnswer({ ...base, status: "DONT_KNOW", text: "x" }));
  assert.equal(validateExplanationAnswer({ ...base, status: "DEFERRED" }).text, null);
  assert.throws(() => validateExplanationAnswer({ ...base, phaseKey: "bfs-check", promptId: "bfs-code-check:explain-1", status: "DEFERRED" }), /この場面の問い/, "a later scene's prompt cannot be answered early");
  assert.throws(() => validateExplanationAnswer({ ...base, courseId: astar, status: "DEFERRED" }), /この場面の問い/);
  assert.throws(() => validateExplanationAnswer({ ...base, status: "SKIPPED" }), /回答の種類/);

  // (d)
  const at = (n: number) => new Date(1000 + n);
  const responses = [
    { id: "r1", promptId: "bfs-check:explain-1", askedPhaseKey: "bfs-check", status: "DEFERRED" as const, text: null, createdAt: at(1) },
    { id: "r2", promptId: "bfs-check:explain-1", askedPhaseKey: "bfs-code-check", status: "ANSWERED" as const, text: "先に入れた順", createdAt: at(2) },
    { id: "r3", promptId: "bfs-code-check:explain-1", askedPhaseKey: "bfs-code-check", status: "DEFERRED" as const, text: null, createdAt: at(3) },
    { id: "r4", promptId: "bfs-code-check:explain-2", askedPhaseKey: "bfs-code-check", status: "DONT_KNOW" as const, text: null, createdAt: at(4) },
  ];
  const explanations = buildFeedbackExplanations("bfs-code-check", responses)!;
  assert.deepEqual(explanations.entries.map(e => [e.promptId, e.status]), [
    ["bfs-check:explain-1", "ANSWERED"], ["bfs-code-check:explain-1", "DEFERRED"], ["bfs-code-check:explain-2", "DONT_KNOW"],
  ]);
  assert.equal(explanations.entries[0].sourceId, "explanation:r2");
  assert.equal(buildFeedbackExplanations("bfs-consolidation", responses), undefined, "nothing asked in this scene -> no field");

  // (e)
  const learning = { id: "learning", unit: { id: bfs } };
  const without = buildEvidenceSources({ learning, bigGoal: null });
  const withExplanations = buildEvidenceSources({ learning: { ...learning, explanations }, bigGoal: null });
  assert.deepEqual(withExplanations.slice(0, without.length), without, "existing sources keep their order");
  assert.deepEqual(withExplanations.slice(without.length).map(s => s.sourceId), ["explanation:r2", "explanation:r3", "explanation:r4"]);

  // (f)
  const input: FeedbackV2Input = {
    learning: { ...learning, explanations }, state: {}, hexad: null, bigGoal: null,
    stageGoals: { current: { phaseKey: "bfs-code-check", goal: "コード対応", allowedLevels: { primary: "FP", secondary: "FT" } }, next: null },
    actions: [{ id: 4, label: "復習", purpose: "学習", condition: "利用可", targetIds: ["review"] }],
    targets: { 4: [{ id: "review", href: "/review", name: "復習", learningContent: "復習" }] },
    experimentV2: resolveHexadCondition("STANDARD", null),
  };
  const candidates = availableFeedbackCandidates(input);
  const plan = (levels: ("FT" | "FP" | "FR")[]): SupportPlanResult => ({
    schemaVersion: "support-plan-v4",
    supportPlan: {
      educationalGoal: "確認", currentStateSummary: "記録", feedbackLevels: levels, feedbackLevelReason: "対応づけが中心",
      explanationJudgements: [
        { promptId: "bfs-check:explain-1", keyPointIndex: 0, judgement: "covered" },
        { promptId: "bfs-check:explain-1", keyPointIndex: 0, judgement: "missing" },
        { promptId: "bfs-check:explain-1", keyPointIndex: 7, judgement: "covered" },
        { promptId: "bfs-code-check:explain-2", keyPointIndex: 0, judgement: "missing" },
        { promptId: "invented", keyPointIndex: 0, judgement: "covered" },
      ],
      feedUp: null, feedBack: null, feedForward: null, improvementTarget: null, uncertainty: [], evidenceIds: ["explanation:r2"],
    },
    approvedCandidates: [{ candidateId: candidates[0].candidateId, educationalReason: "対応", expectedPractice: "説明", evidenceIds: [] }],
  });
  const ok = validateStage1(input, plan(["FP", "FT"]), candidates);
  assert.deepEqual(ok.supportPlan.explanationJudgements, [{ promptId: "bfs-check:explain-1", keyPointIndex: 0, judgement: "covered" }],
    "only ANSWERED prompts and existing key points are kept, once each");
  assert.deepEqual(ok.supportPlan.evidenceIds, ["explanation:r2"], "explanation sources are citable");
  validateStage1(input, plan(["FP"]), candidates);
  assert.throws(() => validateStage1(input, plan(["FT"]), candidates), /V2_FEEDBACK_LEVEL_OUT_OF_POLICY/, "primary is required");
  assert.throws(() => validateStage1(input, plan(["FP", "FR"]), candidates), /V2_FEEDBACK_LEVEL_OUT_OF_POLICY/, "levels outside the policy");
  validateStage1({ ...input, stageGoals: null }, plan(["FR"]), candidates);

  // (g)
  const db = prisma as unknown as Record<string, unknown>;
  db.user = { findUnique: async () => ({ id: "owner", firebaseUid: "uid", experience: 0, selectedTargetAchievementId: null, hexadResponse: null,
    experimentAssignments: [{ id: "a", condition: "STANDARD", top1Type: null, assignedAt: new Date(0) }], experimentUnitAssignments: [] }) };
  db.course = { findUnique: async () => ({ id: bfs, title: "幅優先探索" }), findMany: async () => [{ id: bfs, title: "幅優先探索" }] };
  db.unitLearningProgress = { findUnique: async () => ({ status: "IN_PROGRESS", completedAt: null }), findMany: async () => [] };
  db.phaseLearningProgress = { findMany: async () => [
    { id: "p1", phaseKey: "bfs-check", courseId: bfs, status: "COMPLETED", summary: null, startedAt: new Date(), completedAt: new Date() },
    { id: "p2", phaseKey: "bfs-code-check", courseId: bfs, status: "COMPLETED", summary: null, startedAt: new Date(), completedAt: new Date() },
  ] };
  db.learningEvent = { findMany: async () => [] };
  db.aiConsultation = { findMany: async () => [] };
  let explanationWhere: Record<string, unknown> | null = null;
  db.practiceSet = { findUnique: async () => null, create: async () => { throw new Error("no practice set expected"); } };
  db.practiceSetItem = { findMany: async () => [] };
  db.explanationResponse = { findMany: async (args: { where: Record<string, unknown> }) => { explanationWhere = args.where; return responses.filter(r => r.askedPhaseKey === args.where.askedPhaseKey); } };
  for (const name of ["createQuest", "knowledgeCard", "achievement", "questPost", "feedbackV1", "createQuestFeedback"]) db[name] = { findMany: async () => [] };
  db.bigGoal = { findFirst: async () => null };
  (achievements as { getAchievementsByUser: unknown }).getAchievementsByUser = async () => ({ groups: [] });
  (goals as { getActiveBigGoal: unknown }).getActiveBigGoal = async () => null;
  (goals as { loadBigGoalFacts: unknown }).loadBigGoalFacts = async () => ({});
  const nextPhase = conceptDefinitions.find(u => u.courseId === bfs)!.phases.map(p => p.id);
  const context = await buildFeedbackV1Context("uid", "phase", `${bfs}:bfs-code-check:${nextPhase[nextPhase.indexOf("bfs-code-check") + 1]}`);
  assert.deepEqual(context.input.stageGoals?.current.allowedLevels, { primary: "FP", secondary: "FT" });
  assert.ok(context.input.stageGoals?.current.objective?.includes("コード"));
  assert.deepEqual(context.input.stageGoals?.unit, unitRoute(bfs, "bfs-code-check"), "phase scenes carry the unit route");
  assert.equal((explanationWhere as Record<string, unknown> | null)?.askedPhaseKey, "bfs-code-check");
  const ctxExplanations = (context.input.learning as { explanations?: { entries: unknown[] } }).explanations;
  assert.equal(ctxExplanations?.entries.length, 3);
  assert.ok(context.input.evidenceSources?.some(s => s.sourceId === "explanation:r2"));

  // (h)
  for (const courseId of Object.keys(UNIT_GUIDANCE)) {
    const [check, codeCheck, consolidation] = explanationPhaseOrder(courseId);
    const unitObjective = UNIT_GUIDANCE[courseId].objectives.unit;
    const fromCheck = unitRoute(courseId, check)!;
    assert.equal(fromCheck.objective, unitObjective);
    assert.deepEqual(fromCheck.remainingScenes.map(s => s.phaseKey), [codeCheck, consolidation, null], `${check} has three scenes ahead`);
    assert.deepEqual(fromCheck.remainingScenes.map(s => s.objective), [sceneGuidance(courseId, codeCheck)!.objective, sceneGuidance(courseId, consolidation)!.objective, unitObjective]);
    assert.deepEqual(unitRoute(courseId, codeCheck)!.remainingScenes.map(s => s.phaseKey), [consolidation, null]);
    assert.deepEqual(unitRoute(courseId, consolidation)!.remainingScenes.map(s => s.phaseKey), [null], "only the unit end remains after consolidation");
    assert.equal(unitRoute(courseId, null), null, "the unit end is the unit objective itself");
  }
  assert.equal(unitRoute(bfs, "bfs-intro"), null, "phases without feedback get no route");
  assert.equal(unitRoute("course-algorithm-bubble-sort-v1", null), null, "units without guidance get no route");

  console.log("PASS: explanation prompts and guidance, pending/defer rules, answer validation, feedback input, evidence registry, level policy and judgements, context wiring, unit route");
}

void main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
