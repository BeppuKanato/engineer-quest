import assert from "node:assert/strict";
import { mock } from "node:test";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { getHomeByUser, homeFeedbackNextStep, homeFeedbackStep } from "../service/home.service";
import definitions from "../learning/feedback/concepts.json";
import { knowledgeCardSeed } from "../../prisma/seedData/knowledgeCardSeed";
import { achievementSeed } from "../../prisma/seedData/achievementSeed";
const owner = "home-owner", now = new Date("2027-01-01T03:00:00Z");
const [bfs, dfs] = [definitions.find(unit => unit.kind === "bfs")!, definitions.find(unit => unit.kind === "dfs")!];
const user = { id: owner, displayName: "学び手", selectedMascotId: "red-panda", selectedTargetAchievementId: null };
let populated = true, completed = false;
const unitRows = () => !populated ? [] : [
  { courseId: bfs.courseId, status: completed ? "COMPLETED" : "IN_PROGRESS", lastPhaseKey: bfs.phases[1].id, startedAt: now, updatedAt: new Date("2026-12-30T00:00:00Z"), completedAt: completed ? now : null },
  { courseId: dfs.courseId, status: completed ? "COMPLETED" : "IN_PROGRESS", lastPhaseKey: dfs.phases[2].id, startedAt: new Date("2026-12-01T00:00:00Z"), updatedAt: now, completedAt: completed ? now : null },
];
const phaseRows = () => !populated ? [] : [
  ...[bfs, dfs].flatMap(unit => unit.phases.slice(0, 2).map(phase => ({ courseId: unit.courseId, phaseKey: phase.id, status: "COMPLETED", summary: null, completedAt: new Date("2026-12-31T03:00:00Z"), updatedAt: new Date("2026-12-31T03:00:00Z") }))),
  { courseId: dfs.courseId, phaseKey: dfs.phases[2].id, status: "IN_PROGRESS", summary: null, completedAt: null, updatedAt: now },
];
const readOnly = (methods: Record<string, unknown>) => new Proxy(methods, { get: (target, key: string) => {
  if (!(key in target)) throw new Error(`Forbidden DB operation: ${key}`); return target[key];
} });
const db = prisma as unknown as Record<string, unknown>;
db.course = readOnly({ findMany: async ({ where }: Prisma.CourseFindManyArgs) => { assert.equal(where?.isPublished, true); return definitions.map(unit => ({ id: unit.courseId, title: unit.title })); } });
db.unitLearningProgress = readOnly({ findMany: async ({ where }: Prisma.UnitLearningProgressFindManyArgs) => { assert.equal(where?.userId, owner); return unitRows().filter(row => !where?.completedAt || row.completedAt); } });
db.phaseLearningProgress = readOnly({ findMany: async ({ where }: Prisma.PhaseLearningProgressFindManyArgs) => { assert.equal(where?.userId, owner); return phaseRows().filter(row => !where?.completedAt || row.completedAt); } });
db.knowledgeCard = readOnly({ findMany: async ({ where, select }: Prisma.KnowledgeCardFindManyArgs) => {
  assert.equal(where?.isPublished, true); assert.deepEqual(where?.course, { isPublished: true });
  assert.deepEqual(select?.userKnowledgeCards, { where: { userId: owner }, select: { id: true, collectedAt: true } });
  return knowledgeCardSeed.map(card => ({ courseId: card.courseId, label: card.label, title: card.title, rarity: card.rarity, userKnowledgeCards: populated && card.courseId === bfs.courseId && card.catalogNumber < 3 ? [{ id: String(card.id), collectedAt: new Date("2026-12-31T03:00:00Z") }] : [] }));
} });
db.userKnowledgeCard = readOnly({ count: async () => 0, findMany: async ({ where }: Prisma.UserKnowledgeCardFindManyArgs) => { assert.equal(where?.userId, owner); return populated ? [{ knowledgeCard: { courseId: bfs.courseId } }, { knowledgeCard: { courseId: bfs.courseId } }] : []; } });
db.questReaction = readOnly({ count: async () => 0 });
db.dailyReview = readOnly({ findMany: async () => populated ? [{ reviewDate: new Date("2026-12-30"), correct: true }, { reviewDate: new Date("2026-12-31"), correct: true }] : [] });
db.createQuestAttempt = readOnly({ findMany: async ({ where }: Prisma.CreateQuestAttemptFindManyArgs) => { assert.equal(where?.userId, owner); return []; } });
db.createQuestSubmission = readOnly({ findMany: async ({ where, select }: Prisma.CreateQuestSubmissionFindManyArgs) => { assert.deepEqual(where, { attempt: { userId: owner } }); return select?.attempt ? [] : populated ? [{ results: [], submittedAt: new Date("2026-12-30T03:00:00Z") }] : []; } });
db.achievement = readOnly({ findMany: async () => [...achievementSeed, { ...achievementSeed.find(a => a.id === "ach-streak-3")!, id: "secret", conditionValue: 3, isSecret: true }].map(a => ({ ...a, userAchievements: populated && a.id === "ach-streak-3" ? [{ achievedAt: now }] : [] })) });
db.userAchievement = readOnly({ count: async () => 0 });
db.feedbackV1 = readOnly({ findFirst: async ({ where, select }: Prisma.FeedbackV1FindFirstArgs) => {
  assert.deepEqual(where, { userId: owner, status: "COMPLETED" }); assert.deepEqual(select, { result: true });
  return populated ? { result: { selection: { candidates: [{ nextStep: "次の問題を\n確かめよう", actionLabel: "問題を開く" }] },
    validation: { actionHref: "/fallback", candidates: [{ candidateId: "candidate-1", actionHref: "/courses/roadmap/dfs/learn?phase=check" }] } } } : null;
} });
db.questPost = readOnly({ findMany: async ({ where, take }: Prisma.QuestPostFindManyArgs) => {
  // 掲示板欄は「修了した単元の未解決の質問」だけを引く（自分の投稿は除く）。
  assert.equal(where?.category, "QUESTION"); assert.equal(where.status, "OPEN"); assert.equal(where.visibility, "PUBLIC"); assert.equal(take, 10);
  assert.deepEqual(where?.courseId, { in: [bfs.courseId, dfs.courseId] });
  assert.deepEqual(where?.userId, { not: owner });
  return populated ? [
    { id: "answered", title: "回答のついた質問", body: "本文です", createdAt: new Date("2026-12-29T00:00:00Z"), course: { title: bfs.title }, user: { displayName: "先輩" }, _count: { comments: 2 } },
    { id: "question", title: "新しい質問", body: "本文です", createdAt: now, course: { title: dfs.title }, user: { displayName: "仲間" }, _count: { comments: 0 } },
  ] : [];
} });
async function main() {
  mock.timers.enable({ apis: ["Date"], now: now.getTime() });
  try {
    const home = await getHomeByUser(user);
    assert.equal(home.overview.totalUnits, 9); assert.equal(home.overview.totalCards, 27); assert.equal(home.overview.collectedCards, 2);
    assert.equal(home.resume?.id, dfs.courseId, "開始日ではなく最近更新した単元に戻る");
    assert.equal(home.resume?.nextPhase, dfs.phases[2].formalName); assert.ok(home.resume?.resumeHref.endsWith(`?phase=${dfs.phases[2].id}`));
    assert.equal(home.resume?.nextStep, "次の問題を 確かめよう"); assert.equal(home.today.recommended?.id, dfs.courseId);
    assert.deepEqual(home.nextStep, { text: "次の問題を 確かめよう", actionLabel: "問題を開く", actionHref: "/courses/roadmap/dfs/learn?phase=check", inviteText: null }, "主役候補は候補別の検証済み href を優先する");
    assert.equal(home.today.nearCards[0]?.id, bfs.courseId); assert.equal(home.today.nearCards[0]?.collectedCards, 2);
    assert.ok(home.today.nearAchievements.length > 0 && home.today.nearAchievements.length <= 2);
    assert.ok(home.today.nearAchievements.every(a => a.progress > 0 && a.progress < a.goal));
    assert.ok(!home.today.nearAchievements.some(a => a.id === "ach-streak-3" || a.id === "secret"));
    assert.ok(!JSON.stringify(home.today).includes("ach-secret-"), "復習が2/3でもシークレットを今日の狙いへ出さない");
    assert.ok(home.today.nearAchievements.every((a, i, list) => i === 0 || Math.min(1, list[i - 1].progress / list[i - 1].goal) >= Math.min(1, a.progress / a.goal)));
    assert.deepEqual(home.week.days.filter(day => day.learned).map(day => day.date), ["2026-12-30", "2026-12-31"]);
    assert.equal(home.week.streakDays, 2, "今日未学習でも昨日までの継続を保つ");
    assert.deepEqual(home.questions, [], "修了した単元がなければ掲示板欄は空");
    const expectedLatest = knowledgeCardSeed.find(card => card.courseId === bfs.courseId && card.catalogNumber < 3)!;
    assert.equal(home.latestCard?.title, expectedLatest.title); assert.equal(home.latestCard?.courseTitle, bfs.title);
    populated = false;
    const empty = await getHomeByUser(user);
    assert.equal(empty.resume, null); assert.equal(empty.nextStep, null, "フィードバックが無ければ再掲も無い"); assert.equal(empty.hasInProgressUnit, false); assert.equal(empty.today.recommended?.id, definitions[0].courseId);
    // 初回でも「次の実績」は消さない（空状態方針：場所と目標は常設）。進捗0の未達成実績から出す。
    assert.deepEqual(empty.today.nearAchievements.map(a => [a.id, a.progress]), [["ach-knowledge-all", 0], ["ach-knowledge-lv1", 0]]);
    assert.deepEqual(empty.today.nearCards, []); assert.deepEqual(empty.questions, []);
    assert.equal(empty.latestCard, null);
    assert.equal(empty.week.streakDays, 0); assert.ok(empty.week.days.every(day => !day.learned));
    populated = true; completed = true;
    const done = await getHomeByUser(user);
    assert.notEqual(done.today.recommended?.id, bfs.courseId);
    assert.equal(done.questions[0]?.id, "question", "回答が少ない順に出す");
    assert.equal(done.questions[0]?.commentCount, 0); assert.equal(done.questions[0]?.href, "/quest-board/question");
    assert.equal(done.questions[0]?.courseTitle, dfs.title); assert.equal(done.questions[1]?.commentCount, 2);
    assert.equal(homeFeedbackStep({ selection: { nextStep: "旧形式の一歩" } }), "旧形式の一歩");
    assert.equal(homeFeedbackStep({ selection: { candidates: [{ nextStep: " " }] } }), null); assert.equal(homeFeedbackStep(null), null);
    assert.deepEqual(homeFeedbackNextStep({ selection: { nextStep: "旧形式の一歩", actionLabel: "開く" }, validation: { actionHref: "/legacy" } }),
      { text: "旧形式の一歩", actionLabel: "開く", actionHref: "/legacy", inviteText: null }, "候補が無い旧形式は selection 側と validation.actionHref に落ちる");
    assert.deepEqual(homeFeedbackNextStep({ selection: { candidates: [{ nextStep: "一歩", actionLabel: "進む" }] } }),
      { text: "一歩", actionLabel: "進む", actionHref: null, inviteText: null }, "検証済み href が無ければボタン先は null");
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, composedFeedback: { schemaVersion: "feedback-result-v3", inviteText: "残る一点を\n使いこなそう" } })?.inviteText,
      "残る一点を 使いこなそう", "v3 の誘いは空白を整えて読み取る");
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, composedFeedback: { schemaVersion: "feedback-result-v4", inviteText: "残る一点を\n使いこなそう" } })?.inviteText,
      "残る一点を 使いこなそう", "v4 の誘いも空白を整えて読み取る");
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, composedFeedback: { schemaVersion: "feedback-result-v5", inviteText: "残る一点を\n使いこなそう" } })?.inviteText,
      "残る一点を 使いこなそう", "v5 の誘いも空白を整えて読み取る");
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, composedFeedback: { schemaVersion: "feedback-result-v6", inviteText: "残る一点を\n使いこなそう" } })?.inviteText,
      "残る一点を 使いこなそう", "v6 の誘いも空白を整えて読み取る");
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, composedFeedback: { schemaVersion: "feedback-result-v2", inviteText: "混入した誘い" } })?.inviteText,
      null, "v2 以前の保存結果では誘いを読まない");
    assert.equal(homeFeedbackNextStep({ selection: { candidates: [{ nextStep: " " }] } }), null); assert.equal(homeFeedbackNextStep(null), null);
    assert.equal(homeFeedbackNextStep({ selection: { nextStep: "一歩" }, validation: { actionHref: "https://example.com" } })?.actionHref, null, "外部 URL はボタン先にしない");
    console.log("PASS: home integration read-only owner scopes, 9 units/27 cards, most recently updated phase resume, real evaluator progress, near cards, stored feedback, latest collected card, unresolved questions in completed units ordered by fewest answers, empty state, JST cross-month week and yesterday grace.");
  } finally { mock.timers.reset(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
