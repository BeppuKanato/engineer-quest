import { prepareEvidenceInput } from "./feedbackV1.evidence";
import { aggregateConcepts, conceptDefinitions } from "./feedbackConcepts";
import { summarizeReaction } from "./feedbackV1.observation";
import { prisma } from "../lib/prisma";
import { AppError } from "../error/appError";
import { conditionLabel, getAchievementsByUser } from "./achievement.service";
import { HEXAD_FEEDBACK_EXPERIMENT_KEY } from "./experimentAssignment.service";
import { selectTop1, resolveHexadCondition, type HexadType, type HexadScores } from "./feedbackHexadConditions";
import { evaluateBigGoal } from "./bigGoal.evaluate";
import { getActiveBigGoal, loadBigGoalFacts } from "./bigGoal.service";
import type { BigGoalParams } from "./bigGoal.types";
import type { Action, BigGoalInput, Input, Target } from "./feedbackV1.engine";
import { currentMaterialUnit, enrichLearningMaterials, phaseLearningDescription,record, relatedCourseIds, selectRelatedEvidence } from "./feedbackMaterials";
import { buildFeedbackAiConsultations } from "./feedbackConsultationInput";
import { buildFeedbackExplanations } from "./explanationResponse.service";
import { sceneGuidance, unitRoute } from "./feedbackGuidance";
import { ensurePracticeSet, masteredPracticeKeys, selectPracticeQuestions } from "./practiceSet.service";

/**
 * 分析段へ渡す大目標ブロックを組み立てる（Issue #368、実装仕様6.1）。
 * 渡すのはアクティブな大目標1つだけ。終了した目標の履歴は渡さない。
 * 進捗は生成時点の実態データからコード側で計算し直す（部分充足の内訳）。
 * 大目標が無い学習者では null とし、従来どおり目標ブロックなしで生成する。
 */
/** Objective and level policy of the scene; empty for units without guidance. */
const guidanceFields = (courseId: string, phaseKey: string | null) => {
  const guidance = sceneGuidance(courseId, phaseKey);
  return guidance ? { objective: guidance.objective, allowedLevels: guidance.allowedLevels, levelRationale: guidance.levelRationale, guidanceVersion: guidance.version } : {};
};

async function buildBigGoalInput(userId: string, completedAt: Date | null): Promise<BigGoalInput | null> {
  // 目標の達成処理はフィードバックより先に実行される。
  // そのため現在のACTIVEが消えていても、同じ完了イベントで閉じた目標を参照する。
  const recentlyClosed = completedAt ? await prisma.bigGoal.findFirst({
    where: {
      userId,
      status: { in: ["ACHIEVED", "CLOSED_UNMET"] },
      closedAt: {
        gte: new Date(completedAt.getTime() - 60_000),
        lte: new Date(completedAt.getTime() + 60_000),
      },
    },
    orderBy: { closedAt: "desc" },
  }) : null;
  const goal = recentlyClosed ?? await getActiveBigGoal(userId);
  if (!goal) return null;
  const params = (goal.params ?? {}) as BigGoalParams;
  const facts = await loadBigGoalFacts(userId, goal.type, params);
  const evaluation = evaluateBigGoal(goal.type, params, facts);
  return {
    sourceId: `goal:${goal.id}`,
    displayText: goal.displayText,
    type: goal.type,
    condition: params as Record<string, unknown>,
    progress: {
      outcome: evaluation.outcome,
      fraction: evaluation.fraction,
      detail: evaluation.detail,
      requirements: evaluation.requirements,
    },
    status: goal.status,
    confirmedAt: goal.confirmedAt?.toISOString() ?? null,
    daysSinceConfirmed: goal.confirmedAt
      ? Math.max(0, Math.floor((Date.now() - goal.confirmedAt.getTime()) / 86_400_000))
      : null,
  };
}

// Preserve cross-kind chronology without supplying elapsed time as an ability signal.
const sequence = (rows: { id: string; type: string; at: Date | undefined }[]) => rows
  .sort((a, b) => (a.at?.getTime() ?? 0) - (b.at?.getTime() ?? 0) || a.id.localeCompare(b.id))
  .map(({ id, type }, index) => ({ id, type, order: index + 1 }));

const withoutFields = (value: object, fields: string[]) =>
  Object.fromEntries(Object.entries(value).filter(([key]) => !fields.includes(key)));

const definitions = [
  ["新しい単元を始める", "新しい知識・技能の習得", "未着手の公開単元がある"],
  ["途中の単元を再開する", "学習の継続", "開始済み未完了の単元がある"],
  ["完了済み単元を復習する", "知識の再整理・定着", "完了済みの単元がある"],
  ["単元のフェーズを復習する", "理解が不確かな点の補強", "完了済みフェーズが閲覧可能"],
  ["自分で実装に取り組む・再挑戦する", "自力での実装と理解の確認", "フェーズ7（自分で実装）が解放済み"],
  ["新しい作る課題を始める", "学んだ知識の応用", "未着手の公開課題"],
  ["途中の作る課題を再開する", "実装の継続・完成への取り組み", "開始済み未完了で保存コードから再開可能"],
  ["提出済みの作る課題を改善する", "実装の改善・応用の深化", "提出済みで再編集可能。未達要件への挑戦は未達がある場合だけ"],
  ["関連する知識カードで復習する", "関連知識の確認・整理", "獲得済みで内容閲覧可能"],
  ["知識カードで関連知識や用途を知る", "学習範囲の拡張・興味の探索", "獲得済みで内容閲覧可能。閲覧済みも可"],
  ["カードの収集状況を確認する", "収集の楽しさ・達成の実感", "1枚以上獲得済み"],
  ["学習履歴を振り返る", "取り組みの振り返り・進捗の実感", "表示できる完了・提出・獲得履歴がある"],
  ["実績・進捗を確認する", "達成の意味の確認・次の見通しの形成", "獲得済みまたは非秘密の条件公開実績がある"],
  ["目標実績を設定する", "自分で目標を選ぶ・取り組みの方向付け", "未獲得・非秘密で現在の目標と異なる"],
  ["", "", ""], // Retired action 15: never reuse a stored action ID.
  ["作るの自己ベスト・提出状況を確認する", "応用課題への取り組みの振り返り", "開始済み課題がある"],
  ["関連する掲示板投稿を読む", "他者の視点・知識との接点を得る", "閲覧可能な公開投稿がある"],
  ["掲示板に質問する", "疑問の明確化・援助の要請", "質問フォームが利用可能。具体的疑問がある場合に推薦"],
  ["エラーについて相談する", "問題の切り分け・解決に向けた援助の要請", "エラー相談フォームが利用可能"],
  ["学習メモを掲示板に投稿する", "学習内容の言語化・整理と共有", "公開メモフォームが利用可能"],
  ["作ったものを共有する", "成果の説明・知識や工夫の共有", "共有可能な保存コードまたは提出作品がある"],
  ["他の人の投稿へ返信する", "他者への支援・説明を通じた理解の整理", "他者の公開・返信可能投稿がある"],
  ["次のフェーズへ進む", "学習の継続", "現在のフェーズの次のフェーズがある"],
  // 2026-12-04（所有者指示）: 問題集。中身はコードで選び（practiceSet.service.ts）、LLM は作らない。
  ["間違えた問題で練習する", "つまずいた問題の解き直しによる理解の確認", "この単元で初回に間違えた問題、またはアルドに「分からない」と答えた概念の問題がある"],
];
const TOPIC_TERMS: Record<string, readonly string[]> = {
  "breadth-first-search": ["BFS", "幅優先探索", "キュー", "訪問済み", "発見済み"],
  "depth-first-search": ["DFS", "深さ優先探索", "スタック", "帰りがけ", "再帰"],
  "binary-search": ["二分探索", "中央値", "探索範囲", "中央の値"],
  "bubble-sort": ["バブルソート", "隣り合う", "隣接交換"],
  "dijkstra": ["ダイクストラ", "最短経路", "優先度付きキュー"],
  "astar": ["A*", "ヒューリスティック", "評価関数"],
};
const normalizeTopic = (text: string) => text.normalize("NFKC").toLowerCase().replace(/\s/g, "");
function visibleRelatedPost(post: { title: string; body: string; visibility: string; courseId: string | null }, id: string, title: string) {
  if (post.courseId !== id || post.visibility !== "PUBLIC" ||
    (post.title === "この投稿は削除されました" && post.body === "この投稿は削除されました")) return false;
  const terms = [...title.split(/[（(]/).slice(0, 1), ...Object.entries(TOPIC_TERMS).flatMap(([key, words]) => id.includes(key) ? words : []),
    ...(conceptDefinitions.find(unit => unit.courseId === id)?.concepts.map(c => c.label) ?? [])];
  const topic = normalizeTopic(`${post.title} ${post.body.slice(0,1000)}`);
  return terms.some(term => normalizeTopic(term).length >= 2 && topic.includes(normalizeTopic(term)));
}

export async function buildFeedbackV1Context(firebaseUid: string, kind: "mission" | "create" | "phase" | "unit", eventId: string, frozenExperiment?: Input["experimentV2"]) {
  const user = await prisma.user.findUnique({ where: { firebaseUid }, include: { hexadResponse: true, experimentAssignments: { where: { experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY } }, experimentUnitAssignments: { where: { experimentKey: HEXAD_FEEDBACK_EXPERIMENT_KEY } } } });
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found");
  const assignment = user.experimentAssignments[0];
  if (!assignment) throw new AppError(409, "EXPERIMENT_ASSIGNMENT_REQUIRED", "Experiment assignment required");
  // Per-unit condition (2026-12-04, owner instruction): for phase/unit events a
  // unit row overrides the person-level condition, so one learner can receive
  // different conditions in different units. Units without a row keep the
  // person-level condition. Unit rows are limited to STANDARD / ROULETTE.
  const eventCourseId = kind === "unit" ? eventId : kind === "phase" ? eventId.split(":")[0] : null;
  const unitAssignment = eventCourseId
    ? (user.experimentUnitAssignments ?? []).find(a => a.courseId === eventCourseId)
    : undefined;
  if (unitAssignment && unitAssignment.condition !== "STANDARD" && unitAssignment.condition !== "ROULETTE") {
    throw new Error("UNIT_CONDITION_NOT_SUPPORTED");
  }
  const effectiveCondition = unitAssignment?.condition ?? assignment.condition;
  if (effectiveCondition !== "STANDARD" && !user.hexadResponse) throw new AppError(409, "HEXAD_RESPONSE_REQUIRED", "HEXAD required");
  const cutoff = new Date();
  let learning: unknown;
  let stageGoals: Input["stageGoals"] = null;
  let completionAt: Date | null = null;
  // Set for the new-flow kinds; the phase event may name the next phase so the
  // "proceed" action (id 23) can be offered with a concrete target.
  let phaseEvent: { courseId: string; phaseKey: string; nextPhaseKey: string | null } | null = null;
  let focalAnswerEvents: { id: string; targetId: string | null; phaseKey: string | null; eventType: string; payload: unknown; serverTimestamp: Date }[] = [];
  if (kind === "mission") {
    // Mission completion events no longer exist; mission-kind feedback is redefined with the new flow.
    throw new AppError(404, "EVENT_NOT_FOUND", "Completion event not found");
  } else if (kind === "phase" || kind === "unit") {
    const courseId = kind === "unit" ? eventId : eventId.split(":")[0];
    const course = await prisma.course.findUnique({ where: { id: courseId }, select: { id: true, title: true } });
    if (!course) throw new AppError(404, "EVENT_NOT_FOUND", "Unit not found");
    const [unitRow, allCurrentPhaseRows] = await Promise.all([
      prisma.unitLearningProgress.findUnique({ where: { userId_courseId: { userId: user.id, courseId } } }),
      prisma.phaseLearningProgress.findMany({ where: { userId: user.id, courseId }, orderBy: [{ startedAt: "asc" }, { id: "asc" }] }),
    ]);
    const unitStages=conceptDefinitions.find(u=>u.courseId===courseId)?.phases??[];
    const currentIndex=unitStages.findIndex(p=>p.id===eventId.split(":")[1]);
    const allowedPhaseKeys=kind==="unit"?unitStages.map(p=>p.id):unitStages.slice(0,currentIndex+1).map(p=>p.id);
    const phaseRows=allCurrentPhaseRows.filter(p=>allowedPhaseKeys.includes(p.phaseKey));
    const answerEvents = await prisma.learningEvent.findMany({ where: { userId: user.id, courseId, phaseKey:{in:allowedPhaseKeys},serverTimestamp: { lte: cutoff }, eventType: { in: ["answer_attempt", "assessment_snapshot", "assessment_evidence_missing", "implementation_test_result", "hint_open", "implementation_level_select", "implementation_complete"] } }, orderBy: [{ serverTimestamp: "asc" }, { id: "asc" }] });
    focalAnswerEvents = kind === "phase" ? answerEvents.filter(e => e.phaseKey === eventId.split(":")[1]) : answerEvents;
    const conceptSnapshot = aggregateConcepts(courseId, answerEvents, phaseRows, crypto.randomUUID());
    const phases = phaseRows.map(p => ({ id: p.phaseKey, status: p.status, summary: p.summary ?? null }));
    const phaseSequence = sequence(phaseRows.filter(p => p.completedAt).map(p => ({ id: p.phaseKey, type: "phase", at: p.completedAt ?? undefined })));
    if (kind === "unit") {
      if (!unitRow || unitRow.status !== "COMPLETED") throw new AppError(404, "EVENT_NOT_FOUND", "Completion event not found");
      completionAt = unitRow.completedAt;
      stageGoals = { current: { phaseKey: null, goal: "単元で確認できた内容を振り返り、次の学習方法を選ぶ", ...guidanceFields(courseId, null) }, next: null };
      learning = { id: `unit-event:${courseId}`, unit: { id: course.id, title: course.title, status: unitRow.status }, conceptSnapshot, sequence: phaseSequence, phases };
    } else {
      const [, phaseKey, nextPhaseKey] = eventId.split(":");
      const current = phaseRows.find(p => p.phaseKey === phaseKey);
      if (!current || current.status !== "COMPLETED") throw new AppError(404, "EVENT_NOT_FOUND", "Completion event not found");
      completionAt = current.completedAt;
      const unitDefinition = conceptDefinitions.find(u=>u.courseId===courseId);
      const phaseIndex = unitDefinition?.phases.findIndex(p=>p.id===phaseKey) ?? -1;
      const allowedNext = phaseIndex >= 0 ? unitDefinition?.phases[phaseIndex+1]?.id ?? null : null;
      phaseEvent = { courseId, phaseKey, nextPhaseKey: allowedNext };
      if (nextPhaseKey && nextPhaseKey !== allowedNext) throw new AppError(400, "INVALID_NEXT_PHASE", "Invalid next phase");
      const currentStage = unitDefinition?.phases[phaseIndex];
      const nextStage = unitDefinition?.phases[phaseIndex+1];
      const route = unitRoute(courseId, phaseKey);
      stageGoals = currentStage ? { current: {phaseKey,goal:currentStage.formalName,...guidanceFields(courseId, phaseKey)}, next: nextStage ? {phaseKey:nextStage.id,goal:nextStage.formalName} : null, ...(route ? { unit: route } : {}) } : null;
      learning = { id: `phase-event:${courseId}:${phaseKey}`, unit: { id: course.id, title: course.title, status: unitRow?.status ?? "IN_PROGRESS" }, conceptSnapshot, sequence: phaseSequence, phases, currentPhase: { id: phaseKey, stageNumber: unitDefinition?.phases.find(p=>p.id===phaseKey)?.phase ?? null, stageGoal: unitDefinition?.phases.find(p=>p.id===phaseKey)?.formalName ?? null, nextStage: unitDefinition?.phases[phaseIndex+1]?.formalName ?? null, summary: current.summary ?? null } };
    }
  } else {
    const event = await prisma.createQuestSubmission.findFirst({ where: { id: eventId, attempt: { userId: user.id } }, include: { attempt: { include: { quest: { include: { requirements: true } }, executions: { orderBy: { executedAt: "asc" } }, hintViews: { orderBy: { viewedAt: "asc" } }, submissions: { orderBy: { submittedAt: "asc" } } } } } });
    if (!event) throw new AppError(404, "EVENT_NOT_FOUND", "Submission not found");
    const a = event.attempt;
    learning = { sequence: sequence([
      ...a.executions.map(t => ({ id: t.id, type: "test", at: t.executedAt })), ...a.hintViews.map(t => ({ id: t.id, type: "hint", at: t.viewedAt })), ...a.submissions.map(t => ({ id: t.id, type: "submission", at: t.submittedAt })),
    ]), currentQuest: a.quest, selectedRequirementIds: a.selectedRequirementIds, tests: a.executions.map(v => withoutFields(v, ["executedAt"])), hints: a.hintViews.map(v => withoutFields(v, ["viewedAt"])), submissions: a.submissions.map(v => withoutFields(v, ["submittedAt"])) };
  }
  const [courseRows, quests, cards, achievements, posts, history, allUnitRows, allPhaseRows, bigGoal] = await Promise.all([
    prisma.course.findMany({ where: { isPublished: true }, select: { id: true, title: true } }),
    prisma.createQuest.findMany({ where: { isPublished: true }, include: { attempts: { where: { userId: user.id }, select: { status: true, bestScore: true, code: true } }, relatedCourses: true, requirements: { select: { id: true, title: true, description: true, kind: true } } } }),
    prisma.knowledgeCard.findMany({ where: { isPublished: true, userKnowledgeCards: { some: { userId: user.id } } } }),
    prisma.achievement.findMany({ where: { OR: [{ isSecret: false }, { userAchievements: { some: { userId: user.id } } }] }, include: { userAchievements: { where: { userId: user.id }, select: { id: true } } } }),
    eventCourseId ? prisma.questPost.findMany({ where: { visibility: "PUBLIC", createdAt: { lte: cutoff }, courseId: eventCourseId, NOT: { title: "この投稿は削除されました", body: "この投稿は削除されました" } }, orderBy: [{ createdAt: "desc" }, { id: "asc" }], take: 24, include: { comments: { where: { createdAt: { lte: cutoff } }, orderBy: [{ createdAt: "asc" }, { id: "asc" }], take: 3 } } }) : Promise.resolve([]),
    prisma.feedbackV1.findMany({ where: { userId: user.id, createdAt: { gte: assignment.assignedAt, lte: cutoff } }, orderBy: { createdAt: "asc" }, select: { id: true, result: true, interactions: true, status: true } }),
    prisma.unitLearningProgress.findMany({ where: { userId: user.id } }),
    prisma.phaseLearningProgress.findMany({ where: { userId: user.id } }),
    buildBigGoalInput(user.id, completionAt),
  ]);
  const legacyWhere = { createdAt: { gte: assignment.assignedAt, lte: cutoff } };
  const legacyCreateHistory = await prisma.createQuestFeedback.findMany({ where: { ...legacyWhere, submission: { attempt: { userId: user.id } } }, select: { id: true, actionType: true, status: true, generatedAt: true } });
  const achievementProgress = await getAchievementsByUser(user);
  // Legacy courses/missions no longer exist. Unit actions (ids 1-4) take their
  // targets from the new-flow progress tables below; action ids are not renumbered.
  const courses = courseRows.map(c => ({ id: c.id, status: "not_started", missions: [] as never[] }));
  const units = courseRows.map(c => {
    const unitRow = allUnitRows.find(r => r.courseId === c.id);
    return { id: c.id, title: c.title, status: unitRow?.status ?? "NOT_STARTED", phases: allPhaseRows.filter(p => p.courseId === c.id).map(p => ({ id: p.phaseKey, status: p.status })) };
  });
  const targets: Record<number, Target[]> = Object.fromEntries(definitions.map((_, i) => [i + 1, []]));
  // Human-readable, code-grounded target metadata is used by Stage1. URLs and
  // IDs remain authoritative; the model cannot invent destinations.
  const add = (id: number, targetId: string, href: string, name?: string, learningContent?: string, facts?: Target["facts"]) =>
    targets[id].push({ id: targetId, href, name:name??definitions[id-1][0], learningContent:learningContent??definitions[id-1][1], ...(facts ? { facts } : {}) });
  const describeUnit=(courseId:string)=>currentMaterialUnit(courseId)?.intro??"教材の説明は未登録。内容を推測して推薦しない。";
  const describePhase=(courseId:string,phaseKey:string)=>phaseLearningDescription(courseId,phaseKey)??"段階の具体的な内容は未登録。";
  const relatedIds = new Set(eventCourseId ? [eventCourseId, ...relatedCourseIds(eventCourseId, conceptDefinitions)] : []);
  const focalUnit = units.find(u => u.id === eventCourseId);
  const allowedUnits = units.filter(u => relatedIds.has(u.id));
  const learnHref = (courseId: string, phaseKey?: string | null) =>
    `/courses/roadmap/${encodeURIComponent(courseId)}/learn${phaseKey ? `?phase=${encodeURIComponent(phaseKey)}` : ""}`;
  for (const u of allowedUnits) {
    if (u.id === eventCourseId) continue; // Existing unit actions don't replace the current phase controls.
    if (u.status === "NOT_STARTED") add(1, u.id, `/courses/roadmap/${encodeURIComponent(u.id)}`, u.title, describeUnit(u.id));
    if (u.status === "IN_PROGRESS") add(2, u.id, learnHref(u.id), u.title, describeUnit(u.id));
    if (u.status === "COMPLETED") add(3, u.id, `/courses/roadmap/${encodeURIComponent(u.id)}`, u.title, describeUnit(u.id));
  }
  const visiblePhaseIds = phaseEvent ? new Set((record(learning).phases as { id: string }[]).map(p => p.id)) : null;
  for (const p of allPhaseRows.filter(p => p.courseId === eventCourseId && p.status === "COMPLETED" && (!visiblePhaseIds || visiblePhaseIds.has(p.phaseKey)))) {
    const phaseLabel = conceptDefinitions.find(unit => unit.courseId === p.courseId)?.phases.find(x => x.id === p.phaseKey)?.formalName;
    if (phaseLabel) add(4, phaseEvent ? p.phaseKey : `${p.courseId}:${p.phaseKey}`, learnHref(p.courseId, p.phaseKey), phaseLabel, describePhase(p.courseId, p.phaseKey));
  }
  if (phaseEvent?.nextPhaseKey) {
    const next = phaseEvent.nextPhaseKey;
    const phaseLabel = conceptDefinitions.find(unit => unit.courseId === phaseEvent.courseId)?.phases.find(x => x.id === next)?.formalName;
    add(23, next, learnHref(phaseEvent.courseId, next), phaseLabel, describePhase(phaseEvent.courseId, next));
  }
  const implementation = conceptDefinitions.find(u => u.courseId === eventCourseId)?.phases.find(p => p.phase === 7);
  if (eventCourseId && implementation && (phaseEvent?.nextPhaseKey === implementation.id || focalUnit?.status === "COMPLETED" || allPhaseRows.some(p => p.courseId === eventCourseId && p.phaseKey === implementation.id && ["IN_PROGRESS", "COMPLETED"].includes(p.status)))) {
    // Don't offer the same route twice if normal progression already opens it.
    if (!targets[23].some(t => t.id === implementation.id))
      add(5, implementation.id, learnHref(eventCourseId, implementation.id), implementation.formalName, describePhase(eventCourseId, implementation.id));
  }
  const currentQuestId = record(record(learning).currentQuest).id;
  for (const q of quests) {
    if (q.id !== currentQuestId && !q.relatedCourses.some(r => relatedIds.has(r.courseId))) continue;
    const a = q.attempts[0];
    const description=[q.description,q.scenario,...q.requirements.map(r=>r.description??r.title)].filter(Boolean).join("\n");
    add(!a ? 6 : a.status === "COMPLETED" ? 8 : 7, q.id, `/create/quests/${encodeURIComponent(q.id)}/work`,q.title,description);
    if (a) add(16, q.id, `/create/quests/${encodeURIComponent(q.id)}`,q.title,description);
    // The standalone post form does not hydrate saved work by targetId.
    // Do not promise a shareable code attachment through an unsupported route.
  }
  const relevantCards = cards.filter(c => relatedIds.has(c.courseId));
  for (const card of relevantCards) for (const id of [9, 10]) add(id, card.id, `/knowledge-cards?cardId=${encodeURIComponent(card.id)}`, card.title, card.description);
  if (relevantCards.length) add(11, "collection", "/knowledge-cards", undefined, "今回の学習に関連する獲得済みの知識カードがある。");
  add(12, "history", "/history");
  const displayedAchievementRows = achievementProgress.groups.flatMap(g => g.achievements);
  for (const a of achievements) {
    const directlyRelated = eventCourseId && (a.courseId === eventCourseId || a.conditionUnitIds?.includes(eventCourseId));
    const questRelated = currentQuestId && a.createQuestId === currentQuestId;
    if (!directlyRelated && !questRelated) continue;
    // In a phase scene, a phase-scoped condition must refer to the active
    // scene or the actual normal next scene, not an arbitrary future phase.
    if (phaseEvent && a.phaseKey && !a.phaseKey.split(",").some(key => [phaseEvent.phaseKey, phaseEvent.nextPhaseKey].includes(key.trim()))) continue;
    const acquired = a.userAchievements.length > 0;
    const current = displayedAchievementRows.find(p => p.id === a.id);
    if (!current) continue; // The list/destination uses this same visibility surface.
    const series = displayedAchievementRows.filter(p => p.seriesKey === current.seriesKey).sort((x,y)=>x.level-y.level);
    const nextLevel = series.find(p => p.status !== "achieved");
    const displayed = nextLevel ?? series.at(-1);
    if (displayed?.id !== a.id) continue; // Focus selects a series, not an arbitrary level.
    const solutionExcluded = ["UNIT_COMPLETE", "UNIT_COMPLETED_COUNT", "UNIT_GROUP_COMPLETE",
      "PHASE_NO_HINT_COMPLETE", "PHASE_FULL_NO_HINT_COMPLETE"].includes(a.conditionType)
      || (a.conditionType === "PHASE_COMPLETED" && !!a.phaseKey?.endsWith("-implementation"));
    const label = conditionLabel(a);
    if (!label) continue;
    const conditionText = solutionExcluded ? `${label}（解法例を見たクリアは対象外）` : label;
    const facts: NonNullable<Target["facts"]> = { achievement: {
      conditionText, conditionCode: `${a.conditionType}/${a.conditionValue}`, courseId: a.courseId, phaseKey: a.phaseKey,
      conditionUnitIds: a.conditionUnitIds, acquired,
    } };
    const details = `${a.description}。条件：${conditionText}。状態：${acquired ? "獲得済み" : "未獲得"}。`;
    add(13, a.id, `/achievements?focus=${encodeURIComponent(a.id)}`,a.title,details,facts);
    if (!a.isSecret && !acquired && nextLevel?.id === a.id && current.progress < current.goal && user.selectedTargetAchievementId !== a.id)
      add(14, a.id, `/achievements?focus=${encodeURIComponent(a.id)}`,a.title,details,facts);
  }
  const unitPosts = eventCourseId && focalUnit ? posts.filter(p => visibleRelatedPost(p, eventCourseId, focalUnit.title)).slice(0,8) : [];
  const returnQuery = eventCourseId ? `returnCourse=${encodeURIComponent(eventCourseId)}${phaseEvent?.nextPhaseKey ? `&returnPhase=${encodeURIComponent(phaseEvent.nextPhaseKey)}` : ""}` : "";
  for (const p of unitPosts) {
    const context = p.body.slice(0, 500);
    add(17, p.id, `/quest-board/${encodeURIComponent(p.id)}?${returnQuery}`,p.title,context);
    if (p.userId !== user.id) add(22, p.id, `/quest-board/${encodeURIComponent(p.id)}?${returnQuery}#reply`,p.title,context);
  }
  if (eventCourseId && focalUnit) {
    const orderedEvents = [...focalAnswerEvents].sort((a,b) => a.serverTimestamp.getTime() - b.serverTimestamp.getTime() || a.id.localeCompare(b.id));
    const latestAnswers = new Map(orderedEvents.filter(e => e.eventType === "answer_attempt" && e.targetId).map(e => [`${e.phaseKey}:${e.targetId}`, e]));
    const doubts = [...latestAnswers.values()].some(e => record(e.payload).correct === false);
    const error = orderedEvents.filter(e => e.eventType === "implementation_test_result" || e.eventType === "implementation_complete").at(-1);
    const failedTest = error?.eventType === "implementation_test_result" && Array.isArray(record(error?.payload).results) &&
      (record(error?.payload).results as unknown[]).some(r => record(r).passed === false);
    const explanations = await prisma.explanationResponse.findMany({
      where: { userId: user.id, courseId: eventCourseId, ...(phaseEvent ? { askedPhaseKey: phaseEvent.phaseKey } : {}), createdAt: { lte: cutoff } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      select: { id: true, promptId: true, askedPhaseKey: true, status: true, text: true, createdAt: true },
    });
    const latest = [...new Map(explanations.map(e => [e.promptId, e])).values()];
    const post = (id: number, category: string, reason: string) =>
      add(id, category, `/quest-board/new?category=${category}&courseId=${encodeURIComponent(eventCourseId)}&${returnQuery}`, undefined, reason);
    if (doubts || latest.some(e => e.status === "DONT_KNOW")) post(18, "QUESTION", "誤答または分からないという回答がある。具体的な疑問を記録から示せる場合に限り質問として勧める。");
    if (failedTest) post(19, "ERROR_HELP", "今回の実装の最新テストで不合格がある。出力や失敗条件を確認して相談する。");
    if (latest.some(e => e.status === "ANSWERED" && e.text?.trim())) post(20, "MEMO", "今回の学習で自分の言葉による説明を記入した。共有できる具体的な工夫や規則が記録にある場合だけ勧める。");
  }
  // 問題集（2026-12-04）: フィードバックの対象（フェーズ／単元の完了1回）ごとに
  // 1つ。完了時刻を含めた sourceKey で固定し、作り直しでも同じ問題集を出す。
  if ((kind === "phase" || kind === "unit") && completionAt) {
    const courseId = kind === "unit" ? eventId : eventId.split(":")[0];
    const currentPhaseKey = kind === "phase" ? eventId.split(":")[1] : null;
    const unitPhases = conceptDefinitions.find(u => u.courseId === courseId)?.phases.map(p => p.id) ?? [];
    const reachedPhaseKeys = currentPhaseKey ? unitPhases.slice(0, unitPhases.indexOf(currentPhaseKey) + 1) : unitPhases;
    const sourceKey = `${kind}:${courseId}${currentPhaseKey ? `:${currentPhaseKey}` : ""}:${completionAt.toISOString()}`;
    const [explanationRows, masteredKeys] = await Promise.all([
      prisma.explanationResponse.findMany({ where: { userId: user.id, courseId, createdAt: { lte: cutoff } }, orderBy: [{ createdAt: "asc" }, { id: "asc" }], select: { promptId: true, status: true } }),
      masteredPracticeKeys(user.id, courseId),
    ]);
    const phaseRowsForPractice = allPhaseRows.filter(p => p.courseId === courseId);
    const practice = await ensurePracticeSet(user.id, courseId, sourceKey, () => selectPracticeQuestions({
      courseId, reachedPhaseKeys, currentPhaseKey, phaseRows: phaseRowsForPractice, explanationRows, masteredKeys,
    }));
    if (practice) {
      const labels = conceptDefinitions.find(u => u.courseId === courseId)?.concepts.flatMap(c => c.questions) ?? [];
      const items = [...practice.items].sort((a, b) => a.position - b.position);
      add(24, `practice-set:${practice.id}`, `/practice/${encodeURIComponent(practice.id)}`, `解き直しの問題集（${items.length}問）`,
        items.map(item => `${labels.find(q => q.phaseKey === item.phaseKey && q.questionId === item.questionId)?.questionLabel ?? item.questionId}（${item.reason === "FIRST_MISS" ? "初回で間違えた問題" : "「分からない」と答えた考え方の問題"}）`).join("、"));
    }
  }
  const allActions: Action[] = definitions.map(([label, purpose, condition], i) => ({ id: i + 1, label, purpose, condition, targetIds: targets[i + 1].map(t => t.id) })).filter(a => a.targetIds.length);
  const actions = allActions;
  const h = user.hexadResponse;
  const scores: HexadScores | null = h ? {
    Philanthropist: h.philanthropistScore, Socialiser: h.socialiserScore,
    FreeSpirit: h.freeSpiritScore, Achiever: h.achieverScore,
    Disruptor: h.disruptorScore, Player: h.playerScore,
  } : null;
  // Preserve legacy PERSONALIZED inputs for already assigned / persisted rows.
  const hexad: Input["hexad"] = effectiveCondition === "PERSONALIZED" && h && scores
    ? { questionnaireVersion: h.questionnaireVersion, scoreRange: [4, 28], scores } : null;
  let experimentV2: Input["experimentV2"];
  if (frozenExperiment) {
    if (frozenExperiment.condition !== effectiveCondition) throw new Error("EXPERIMENT_CONDITION_CHANGED");
    experimentV2 = frozenExperiment;
  } else if (effectiveCondition === "STANDARD") {
    experimentV2 = resolveHexadCondition("STANDARD", null);
  } else if (effectiveCondition === "TOP_1" || effectiveCondition === "ROULETTE" || effectiveCondition === "MULTI") {
    if (!scores) throw new AppError(409, "HEXAD_RESPONSE_REQUIRED", "HEXAD required");
    let fixedTop1 = assignment.top1Type as HexadType | null;
    if (effectiveCondition === "TOP_1" && !fixedTop1) {
      const proposed = selectTop1(scores);
      // Concurrent first generation requests must share the SAME persisted tie resolution.
      await prisma.experimentAssignment.updateMany({
        where: { id: assignment.id, top1Type: null },
        data: { top1Type: proposed.type },
      });
      const stored = await prisma.experimentAssignment.findUnique({ where: { id: assignment.id }, select: { top1Type: true } });
      fixedTop1 = stored?.top1Type as HexadType | null ?? null;
      if (!fixedTop1) throw new Error("TOP1_CHOICE_NOT_STORED");
    }
    experimentV2 = resolveHexadCondition(effectiveCondition, scores, fixedTop1);
  }
  const historyView = history.map(h => {
    const result = h.result as unknown as { selection?: { actionId: number; targetId: string | null; purpose: string; reason: string; candidates?: { actionId: number | null; targetId: string | null; capabilityId?: string | null; purpose: string; reason: string }[] }; validation?: { actionHref: string | null } } | null;
    const s = result?.selection;
    return { id: h.id, status: h.status, observation: summarizeReaction(h.interactions), recommendations: s ? (s.candidates ?? [s]).map((c,index)=>({ candidateId: `candidate-${index+1}`, actionId: c.actionId, targetId: c.targetId, purpose: c.purpose, reason: c.reason })) : [], interactions: h.interactions };
  });
  // The phase kind gets a lean state: the selection prompt carries the state, so
  // trimming it (no board posts / quest details) keeps generation fast.
  const state: Input["state"] = kind === "phase" ? {
    unit: units.find(u => u.id === phaseEvent?.courseId) ?? null,
    cards: cards.map(c => ({ id: c.id, title: c.title, acquired: true })),
    history: historyView,
  } : {
    courses, units, quests: quests.map(({ attempts, id, title, description, scenario, requirements, relatedCourses }) => ({ id, title, description, scenario, requirements, relatedCourses, attempts: attempts.map(({ code, ...a }) => ({ ...a, hasSavedCode: Boolean(code) })) })), cards: cards.map(c => ({ ...withoutFields(c, ["createdAt", "updatedAt"]), acquired: true, viewed: history.some(h => h.interactions.some(i => i.type === "ARRIVED" && (i.data as Record<string, unknown>).targetId === c.id)) ? "observed_arrival" : "not_observed" })),
    achievementProgress, achievements: achievements.map(({ userAchievements, ...a }) => ({ ...a, acquired: userAchievements.length > 0, isTarget: a.id === user.selectedTargetAchievementId })), legacyRecommendations: legacyCreateHistory.map(h => ({ ...h, targetId: "not_recorded", presentation: "not_observed", viewing: "not_observed", arrival: "not_observed" })),
    posts: unitPosts.map(p => ({ id: p.id, category: p.category, title: p.title, body: p.body, code: p.code, courseId: p.courseId, isSelf: p.userId === user.id, comments: p.comments.map(c => ({ id: c.id, body: c.body, isSelf: c.userId === user.id })) })), history: historyView,
  };
  if(kind==="phase"||kind==="unit") {
    learning=enrichLearningMaterials(learning);
    const courseId=String(record(record(learning).unit).id);
    const related=[];
    for(const otherId of relatedCourseIds(courseId,conceptDefinitions)) {
      const events=await prisma.learningEvent.findMany({where:{userId:user.id,courseId:otherId,serverTimestamp:{lte:cutoff},eventType:{in:["assessment_snapshot","answer_attempt","assessment_evidence_missing"]}}});
      const phaseRows=allPhaseRows.filter(p=>p.courseId===otherId&&(!p.completedAt||p.completedAt<=cutoff));
      const other=enrichLearningMaterials({unit:{id:otherId},conceptSnapshot:aggregateConcepts(otherId,events,phaseRows,`related:${otherId}`)});
      related.push(...selectRelatedEvidence(learning,other));
    }
    // AI 相談ログ（ステージ3、Kanato の 2026-11-28 の明示指示による入力仕様の
    // 変更）: この単元について cutoff 以前の相談を learning.aiConsultations に
    // 含める。打ち切り規則は feedbackConsultationInput.ts が正本。相談が無い
    // 場合はフィールド自体を付けず、入力は従来と完全に同一になる。
    const consultationRows=await prisma.aiConsultation.findMany({where:{userId:user.id,courseId,createdAt:{lte:cutoff}},orderBy:[{createdAt:"asc"},{id:"asc"}],select:{phaseKey:true,userMessage:true,assistantMessage:true,blocked:true,createdAt:true}});
    const aiConsultations=buildFeedbackAiConsultations(consultationRows);
    // アルドへの説明（2026-12-04、オーナー指示）: このフェーズの場面でたずねた
    // 問いへの最新の応答だけを渡す。単元末は問いを出さず、実装の記録を読む。
    // 何もたずねていなければフィールド自体を付けない。
    const currentPhaseKey=kind==="phase"?eventId.split(":")[1]:null;
    const explanations=currentPhaseKey?buildFeedbackExplanations(currentPhaseKey,await prisma.explanationResponse.findMany({where:{userId:user.id,courseId,askedPhaseKey:currentPhaseKey,createdAt:{lte:cutoff}},orderBy:[{createdAt:"asc"},{id:"asc"}],select:{id:true,promptId:true,askedPhaseKey:true,status:true,text:true,createdAt:true}})):undefined;
    learning={...record(learning),...(aiConsultations?{aiConsultations}:{}),...(explanations?{explanations}:{}),relatedConceptHistory:related,relatedHistoryStatus:related.length?"observed":"no-related-answer-evidence",
      referencePosts: unitPosts.map(p=>({id:p.id,courseId:p.courseId,title:p.title,body:p.body,code:p.code,
        comments:p.comments.map(c=>({body:c.body})),role:"参考資料。本人の理解の証拠ではない。"})),
      referencePostsStatus:unitPosts.length?"available":"no-public-posts",
      capturedAt:cutoff.toISOString()};
  }
  const input = prepareEvidenceInput({ learning, targets, actions, hexad, state, bigGoal, stageGoals, experimentV2 });
  return { input, userId: user.id, condition: effectiveCondition };
}
