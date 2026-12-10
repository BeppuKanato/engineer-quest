/**
 * Practice sets (2026-12-04). No database: in-memory fixtures.
 *  (a) selection: first misses of the current phase first, then earlier phases;
 *      "分からない" concepts (two per concept); mastered, unreached and
 *      incomplete phases left out; at most five
 *  (b) one set per feedback target: an existing set is reused as is, nothing
 *      is created when there is nothing to practise, a concurrent create converges
 *  (c) answers: first answer only, same resend accepted, change refused, owner-scoped
 *  (d) feedback context: action 24 is offered after a phase with a miss, with a
 *      fixed source key and the practice screen as destination
 *  (e) activity facts for the practice screen
 */
import assert from "node:assert/strict";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { conceptDefinitions } from "../service/feedbackConcepts";
import { PRACTICE_SET_MAX_ITEMS, answerPracticeItem, ensurePracticeSet, selectPracticeQuestions } from "../service/practiceSet.service";
import { activityFactsFor, PRACTICE_SET_FACTS } from "../service/activityFacts";
import { buildFeedbackV1Context } from "../service/feedbackV1.context";
import * as achievements from "../service/achievement.service";
import * as goals from "../service/bigGoal.service";

const bfs = "course-algorithm-breadth-first-search-v1";
const unit = conceptDefinitions.find(u => u.courseId === bfs)!;
const questionsOf = (phaseKey: string) => unit.concepts.flatMap(c => c.questions).filter(q => q.phaseKey === phaseKey);
const evidence = (phaseKey: string, missed: string[]) => {
  const qs = questionsOf(phaseKey);
  return { assessmentEvidence: { version: 1, assessmentId: qs[0].assessmentId, sessionId: "s", startedAt: 1,
    records: qs.map(q => ({ questionId: q.questionId, attempts: [{ number: 1, correct: !missed.includes(q.questionId) }, { number: 2, correct: true }] })) } };
};

async function main() {
  const check = questionsOf("bfs-check"), code = questionsOf("bfs-code-check");
  const phases = unit.phases.map(p => p.id);
  const upTo = (key: string) => phases.slice(0, phases.indexOf(key) + 1);
  const rows = [
    { phaseKey: "bfs-check", status: "COMPLETED", summary: evidence("bfs-check", [check[1].questionId]) },
    { phaseKey: "bfs-code-check", status: "COMPLETED", summary: evidence("bfs-code-check", [code[0].questionId, code[2].questionId]) },
  ];

  // (a)
  const picked = selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-code-check"), currentPhaseKey: "bfs-code-check", phaseRows: rows, explanationRows: [], masteredKeys: new Set() });
  assert.deepEqual(picked.map(q => [q.phaseKey, q.questionId, q.reason]), [
    ["bfs-code-check", code[0].questionId, "FIRST_MISS"], ["bfs-code-check", code[2].questionId, "FIRST_MISS"], ["bfs-check", check[1].questionId, "FIRST_MISS"],
  ], "current phase first, then earlier phases; only first-attempt misses");
  assert.ok(picked.every(q => q.label.length > 0));
  const atCheck = selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-check"), currentPhaseKey: "bfs-check", phaseRows: rows, explanationRows: [], masteredKeys: new Set() });
  assert.deepEqual(atCheck.map(q => q.phaseKey), ["bfs-check"], "phases after the current one are not used");
  const mastered = new Set([`bfs-code-check/${code[0].assessmentId}/${code[0].questionId}`]);
  assert.ok(!selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-code-check"), currentPhaseKey: "bfs-code-check", phaseRows: rows, explanationRows: [], masteredKeys: mastered })
    .some(q => q.questionId === code[0].questionId && q.phaseKey === "bfs-code-check"), "questions solved in an earlier set are left out");
  const incomplete = rows.map(r => r.phaseKey === "bfs-check" ? { ...r, status: "IN_PROGRESS" } : r);
  assert.ok(!selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-code-check"), currentPhaseKey: "bfs-code-check", phaseRows: incomplete, explanationRows: [], masteredKeys: new Set() })
    .some(q => q.phaseKey === "bfs-check"), "incomplete phases are not used");
  const dontKnow = selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-code-check"), currentPhaseKey: "bfs-code-check",
    phaseRows: rows.map(r => ({ ...r, summary: evidence(r.phaseKey, []) })),
    explanationRows: [{ promptId: "bfs-check:explain-2", status: "DEFERRED" }, { promptId: "bfs-check:explain-2", status: "DONT_KNOW" }, { promptId: "bfs-check:explain-3", status: "ANSWERED" }],
    masteredKeys: new Set() });
  assert.ok(dontKnow.length >= 1 && dontKnow.length <= 2 && dontKnow.every(q => q.reason === "DONT_KNOW_CONCEPT"));
  const discovered = new Set(unit.concepts.find(c => c.conceptId === "bfs:discovered")!.questions.map(q => q.questionId));
  assert.ok(dontKnow.every(q => discovered.has(q.questionId)), "questions come from the concept answered 分からない");
  const allMissed = rows.map(r => ({ ...r, summary: evidence(r.phaseKey, questionsOf(r.phaseKey).map(q => q.questionId)) }));
  assert.equal(selectPracticeQuestions({ courseId: bfs, reachedPhaseKeys: upTo("bfs-code-check"), currentPhaseKey: "bfs-code-check", phaseRows: allMissed, explanationRows: [], masteredKeys: new Set() }).length, PRACTICE_SET_MAX_ITEMS);
  assert.deepEqual(selectPracticeQuestions({ courseId: "unknown", reachedPhaseKeys: [], currentPhaseKey: null, phaseRows: [], explanationRows: [], masteredKeys: new Set() }), []);

  // (b)
  const db = prisma as unknown as Record<string, unknown>;
  const stored = { id: "set1", userId: "owner", courseId: bfs, sourceKey: "k", version: "v", createdAt: new Date(0),
    items: [{ id: "i1", setId: "set1", position: 0, phaseKey: "bfs-check", assessmentId: "bfs-check", questionId: check[1].questionId, reason: "FIRST_MISS", answeredAt: null, correct: null }] };
  let creates = 0, existing: typeof stored | null = stored, conflict = false;
  db.practiceSet = {
    findUnique: async () => existing,
    create: async () => { creates++; if (conflict) { existing = stored; throw new Prisma.PrismaClientKnownRequestError("dup", { code: "P2002", clientVersion: "x" }); } return stored; },
    findFirst: async ({ where }: { where: { id: string; userId: string } }) => where.userId === "owner" && where.id === "set1" ? stored : null,
  };
  let selected = 0;
  assert.equal((await ensurePracticeSet("owner", bfs, "k", () => { selected++; return picked; }))?.id, "set1");
  assert.equal(selected + creates, 0, "an existing set is reused without selecting again");
  existing = null;
  assert.equal(await ensurePracticeSet("owner", bfs, "k", () => []), null);
  assert.equal(creates, 0, "nothing is created without questions");
  conflict = true;
  assert.equal((await ensurePracticeSet("owner", bfs, "k", () => picked))?.id, "set1", "a concurrent create converges on the stored set");

  // (c)
  const item = stored.items[0];
  db.practiceSetItem = {
    findFirst: async ({ where }: { where: { id: string; set: { userId: string } } }) => where.set.userId === "owner" && where.id === "i1" ? item : null,
    updateMany: async ({ data }: { data: { answeredAt: Date; correct: boolean } }) => { if (item.answeredAt === null) Object.assign(item, data); return { count: 1 }; },
    findUnique: async () => item,
  };
  const first = await answerPracticeItem("owner", "set1", "i1", false);
  assert.equal(first.set.items[0].correct, false);
  await answerPracticeItem("owner", "set1", "i1", false);
  await assert.rejects(() => answerPracticeItem("owner", "set1", "i1", true), /PRACTICE_ITEM_ALREADY_ANSWERED|回答済み/);
  await assert.rejects(() => answerPracticeItem("intruder", "set1", "i1", true), /見つかりません/);
  await assert.rejects(() => answerPracticeItem("owner", "set1", "i1", "yes"), /正誤/);

  // (d)
  let createdKey: string | null = null;
  db.practiceSet = {
    findUnique: async () => null,
    create: async ({ data }: { data: { sourceKey: string; items: { create: { position: number; phaseKey: string; questionId: string; reason: string }[] } } }) => {
      createdKey = data.sourceKey;
      return { ...stored, id: "set2", sourceKey: data.sourceKey, items: data.items.create.map((c, i) => ({ ...item, ...c, id: `n${i}` })) };
    },
  };
  db.practiceSetItem = { findMany: async () => [] };
  const completedAt = new Date("2026-12-04T03:00:00Z");
  db.user = { findUnique: async () => ({ id: "owner", firebaseUid: "uid", experience: 0, selectedTargetAchievementId: null, hexadResponse: null,
    experimentAssignments: [{ id: "a", condition: "STANDARD", top1Type: null, assignedAt: new Date(0) }], experimentUnitAssignments: [] }) };
  db.course = { findUnique: async () => ({ id: bfs, title: "幅優先探索" }), findMany: async () => [{ id: bfs, title: "幅優先探索" }] };
  db.unitLearningProgress = { findUnique: async () => ({ status: "IN_PROGRESS", completedAt: null }), findMany: async () => [] };
  db.phaseLearningProgress = { findMany: async () => rows.slice(0, 1).map(r => ({ ...r, id: "p1", courseId: bfs, startedAt: completedAt, completedAt })) };
  db.learningEvent = { findMany: async () => [] };
  db.explanationResponse = { findMany: async () => [] };
  for (const name of ["createQuest", "knowledgeCard", "achievement", "questPost", "feedbackV1", "createQuestFeedback", "aiConsultation"]) db[name] = { findMany: async () => [] };
  db.bigGoal = { findFirst: async () => null };
  (achievements as { getAchievementsByUser: unknown }).getAchievementsByUser = async () => ({ groups: [] });
  (goals as { getActiveBigGoal: unknown }).getActiveBigGoal = async () => null;
  (goals as { loadBigGoalFacts: unknown }).loadBigGoalFacts = async () => ({});
  const context = await buildFeedbackV1Context("uid", "phase", `${bfs}:bfs-check:bfs-code-mapping`);
  assert.equal(createdKey, `phase:${bfs}:bfs-check:${completedAt.toISOString()}`);
  const target = context.input.targets[24]?.[0];
  assert.equal(target?.id, "practice-set:set2");
  assert.equal(target?.href, "/practice/set2");
  assert.ok(target?.learningContent?.includes("初回で間違えた問題"));
  assert.ok(context.input.actions.some(a => a.id === 24), "phase feedback may recommend the practice set");

  // (e)
  assert.deepEqual(activityFactsFor("practice-set:set2"), PRACTICE_SET_FACTS);
  assert.ok(!activityFactsFor("bfs-check").includes(PRACTICE_SET_FACTS[0]));

  console.log("PASS: practice selection order and limits, one fixed set per feedback target, first-answer-only recording, action 24 in phase feedback, practice activity facts");
}

void main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
