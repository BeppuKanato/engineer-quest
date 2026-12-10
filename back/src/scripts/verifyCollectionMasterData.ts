import { FIXED_CARD_SCHEDULE } from "../learning/knowledgeCardSchedule";
import assert from "node:assert/strict";
import { AchievementConditionType as Condition, AchievementRarity as Rarity } from "@prisma/client";
import { achievementSeed } from "../../prisma/seedData/achievementSeed";
import { courseSeed } from "../../prisma/seedData/courseSeed";
import { createQuestSeed } from "../../prisma/seedData/createQuestSeed";
import {
  BFS_CARD_PHASE_SLOTS,
  BFS_COURSE_ID,
  BINARY_SEARCH_CARD_PHASE_SLOTS,
  BINARY_SEARCH_COURSE_ID,
  BUBBLE_SORT_CARD_PHASE_SLOTS,
  BUBBLE_SORT_COURSE_ID,
  DFS_CARD_PHASE_SLOTS,
  DFS_COURSE_ID,
  GREEDY_COINS_CARD_PHASE_SLOTS,
  DIJKSTRA_COURSE_ID,
  DIJKSTRA_CARD_PHASE_SLOTS,
  ASTAR_COURSE_ID,
  ASTAR_CARD_PHASE_SLOTS,
  GREEDY_COINS_COURSE_ID,
  MAZE_DIGGING_CARD_PHASE_SLOTS,
  MAZE_DIGGING_COURSE_ID,
  WALL_EXTENSION_CARD_PHASE_SLOTS,
  WALL_EXTENSION_COURSE_ID,
  knowledgeCardPhaseScheduleSeed,
  knowledgeCardSeed,
} from "../../prisma/seedData/knowledgeCardSeed";

const fail = (message: string): never => { throw new Error(message); };
const courseIds = new Set(courseSeed.map((course) => course.id));
const questIds = new Set<string>(createQuestSeed.map((quest) => quest.id));

if (courseSeed.length !== 12) fail(`Expected 12 courses, found ${courseSeed.length}`);
if (new Set(achievementSeed.map((a) => a.id)).size !== achievementSeed.length) fail("Duplicate achievement ids");

// フェーズキー（front の単元コンテンツが正本。seed 側の参照整合性のためにここで固定する）
const BFS_PHASE_KEYS: readonly string[] = [
  "bfs-motivation",
  "bfs-execution",
  "bfs-check",
  "bfs-code-mapping",
  "bfs-code-check",
  "bfs-consolidation",
  "bfs-implementation",
];
const DFS_PHASE_KEYS: readonly string[] = [
  "dfs-motivation",
  "dfs-execution",
  "dfs-check",
  "dfs-code-mapping",
  "dfs-code-check",
  "dfs-consolidation",
  "dfs-implementation",
];
const WALL_EXTENSION_PHASE_KEYS: readonly string[] = [
  "wall-extension-motivation",
  "wall-extension-execution",
  "wall-extension-check",
  "wall-extension-code-mapping",
  "wall-extension-code-check",
  "wall-extension-consolidation",
  "wall-extension-implementation",
];

const BUBBLE_SORT_PHASE_KEYS: readonly string[] = [
  "bubble-sort-motivation",
  "bubble-sort-execution",
  "bubble-sort-check",
  "bubble-sort-code-mapping",
  "bubble-sort-code-check",
  "bubble-sort-consolidation",
  "bubble-sort-implementation",
];

const MAZE_DIGGING_PHASE_KEYS: readonly string[] = [
  "maze-digging-motivation",
  "maze-digging-execution",
  "maze-digging-check",
  "maze-digging-code-mapping",
  "maze-digging-code-check",
  "maze-digging-consolidation",
  "maze-digging-implementation",
];

const BINARY_SEARCH_PHASE_KEYS: readonly string[] = [
  "binary-search-motivation",
  "binary-search-execution",
  "binary-search-check",
  "binary-search-code-mapping",
  "binary-search-code-check",
  "binary-search-consolidation",
  "binary-search-implementation",
];

const GREEDY_COINS_PHASE_KEYS: readonly string[] = [
  "greedy-coins-motivation",
  "greedy-coins-execution",
  "greedy-coins-check",
  "greedy-coins-code-mapping",
  "greedy-coins-code-check",
  "greedy-coins-consolidation",
  "greedy-coins-implementation",
];

/** カードを持つ単元ごとの、カード配布スロットとフェーズキー。 */
const weightedPhaseKeys = (kind: string) => ["motivation","execution","check","code-mapping","code-check","consolidation","implementation"].map(suffix => kind+"-"+suffix);
const CARD_COURSES = [
  { courseId: BFS_COURSE_ID, slots: BFS_CARD_PHASE_SLOTS, phaseKeys: BFS_PHASE_KEYS },
  { courseId: DFS_COURSE_ID, slots: DFS_CARD_PHASE_SLOTS, phaseKeys: DFS_PHASE_KEYS },
  { courseId: WALL_EXTENSION_COURSE_ID, slots: WALL_EXTENSION_CARD_PHASE_SLOTS, phaseKeys: WALL_EXTENSION_PHASE_KEYS },
  { courseId: BUBBLE_SORT_COURSE_ID, slots: BUBBLE_SORT_CARD_PHASE_SLOTS, phaseKeys: BUBBLE_SORT_PHASE_KEYS },
  { courseId: MAZE_DIGGING_COURSE_ID, slots: MAZE_DIGGING_CARD_PHASE_SLOTS, phaseKeys: MAZE_DIGGING_PHASE_KEYS },
  { courseId: BINARY_SEARCH_COURSE_ID, slots: BINARY_SEARCH_CARD_PHASE_SLOTS, phaseKeys: BINARY_SEARCH_PHASE_KEYS },
  { courseId: GREEDY_COINS_COURSE_ID, slots: GREEDY_COINS_CARD_PHASE_SLOTS, phaseKeys: GREEDY_COINS_PHASE_KEYS },
  { courseId: DIJKSTRA_COURSE_ID, slots: DIJKSTRA_CARD_PHASE_SLOTS, phaseKeys: weightedPhaseKeys("dijkstra") },
  { courseId: ASTAR_COURSE_ID, slots: ASTAR_CARD_PHASE_SLOTS, phaseKeys: weightedPhaseKeys("astar") },
] as const;

// Issue #471: 単元21件・横断10件・作る19件と、狙える目標の条件を検証する。
// ステージ4（実績の再構成）: 単元ごとに4種（単元完了／最終ミッションクリア／
// ノーヒントクリア／ほぼ自力でノーヒントクリア）となり、総数は 60 → 69 件。
// 2026-12-02: 作る系（CREATE_QUEST）の実績20件を全削除した。発展ミッションに
// 対応する実績が存在しないため、一度消して作り直す判断（Kanato）。総数は 69 → 49 件。
const normalAchievements = achievementSeed.filter(a => !a.isSecret);
assert.equal(achievementSeed.length, 49);
assert.equal(normalAchievements.length, 46);
for (const [rarity, count] of [[Rarity.COMMON, 11], [Rarity.RARE, 12], [Rarity.EPIC, 21], [Rarity.LEGENDARY, 2]] as const) {
  assert.equal(normalAchievements.filter((achievement) => achievement.rarity === rarity).length, count, rarity);
}
assert.equal(normalAchievements.filter((achievement) => achievement.category === "CREATE_QUEST").length, 0);
for (const course of CARD_COURSES) {
  const achievements = achievementSeed.filter((achievement) => achievement.courseId === course.courseId);
  assert.equal(achievements.length, 4, course.courseId);
  for (const [condition, rarity] of [[Condition.UNIT_COMPLETE, Rarity.COMMON], [Condition.PHASE_COMPLETED, Rarity.RARE], [Condition.PHASE_NO_HINT_COMPLETE, Rarity.EPIC], [Condition.PHASE_FULL_NO_HINT_COMPLETE, Rarity.EPIC]] as const) {
    const achievement = achievements.find((item) => item.conditionType === condition);
    assert.ok(achievement, `${course.courseId}: ${condition}`);
    assert.equal(achievement.rarity, rarity);
    if (condition !== Condition.UNIT_COMPLETE) assert.equal(achievement.phaseKey, course.phaseKeys[6]);
  }
  assert.equal(achievements.find((item) => item.conditionType === Condition.PHASE_COMPLETED)?.title, "最終ミッションクリア");
  assert.equal(achievements.find((item) => item.conditionType === Condition.PHASE_FULL_NO_HINT_COMPLETE)?.title, "ほぼ自力でノーヒントクリア");
  assert.ok(achievements.find((item) => item.conditionType === Condition.PHASE_NO_HINT_COMPLETE)?.description.includes("AI"), `${course.courseId}: nohint description must mention AI consultation`);
}
assert.equal(achievementSeed.some((achievement) => achievement.conditionType === Condition.PHASE_FIRST_ATTEMPT_PERFECT), false);
const secrets = achievementSeed.filter(a => a.isSecret);
assert.equal(secrets.length, 3);
assert.deepEqual(secrets.map(a => [a.conditionType, a.conditionValue, a.rarity, a.sortOrder]), [
  [Condition.BOARD_SAVED_ME_COUNT, 1, Rarity.EPIC, 900], [Condition.DAILY_REVIEW_CORRECT_STREAK, 3, Rarity.RARE, 901],
  [Condition.EPIC_KNOWLEDGE_CARD_COUNT, 1, Rarity.RARE, 902],
]);
const allUnits = achievementSeed.find((achievement) => achievement.id === "ach-unit-count-lv3");
assert.ok(allUnits);
assert.equal(allUnits.title, "全単元制覇");
assert.equal(allUnits.conditionType, Condition.UNIT_COMPLETED_COUNT);
assert.equal(allUnits.conditionValue, 7);
assert.equal(allUnits.rarity, Rarity.LEGENDARY);
const allCards = achievementSeed.find((achievement) => achievement.id === "ach-knowledge-all");
assert.ok(allCards);
assert.equal(allCards.conditionType, Condition.KNOWLEDGE_CARD_COUNT);
assert.equal(allCards.conditionValue, 21);
assert.equal(allCards.courseId, undefined);
assert.equal(allCards.rarity, Rarity.LEGENDARY);
const exploration = achievementSeed.find((achievement) => achievement.conditionType === Condition.UNIT_GROUP_COMPLETE);
assert.ok(exploration);
assert.deepEqual(exploration.conditionUnitIds, [BFS_COURSE_ID, DFS_COURSE_ID, BINARY_SEARCH_COURSE_ID, MAZE_DIGGING_COURSE_ID]);
assert.equal(exploration.conditionGroupName, "探索系");
assert.equal(exploration.rarity, Rarity.EPIC);
assert.deepEqual(achievementSeed.filter((achievement) => achievement.conditionType === Condition.STREAK_DAYS).map((achievement) => [achievement.conditionValue, achievement.rarity]), [[3, Rarity.RARE], [7, Rarity.EPIC], [30, Rarity.EPIC]]);

// 知識カード: カードを持つ単元ごとに3枚（Issue #108 の BFS に、Issue #215 で棒倒し法、Issue #236 でバブルソート、Issue #266 で穴掘り法、Issue #295 で二分探索、Issue #390 で貪欲法を追加）
const expectedCardCount = CARD_COURSES.reduce((sum, course) => sum + course.slots.length, 0);
if (knowledgeCardSeed.length !== expectedCardCount) fail(`Card pool must contain ${expectedCardCount} cards, got ${knowledgeCardSeed.length}`);
for (const card of knowledgeCardSeed) {
  if (!courseIds.has(card.courseId)) fail(`knowledge card ${card.id} references unknown course ${card.courseId}`);
  if (!card.description || !card.connection || !card.useCase) fail(`knowledge card ${card.id} misses description/connection/useCase`);
}
const cardIds = new Set(knowledgeCardSeed.map((card) => card.id));
const catalogs = new Set(knowledgeCardSeed.map((card) => `${card.courseId}:${card.catalogNumber}`));
if (catalogs.size !== knowledgeCardSeed.length) fail("duplicate catalogNumber within a course");
for (const course of CARD_COURSES) {
  const courseCards = new Set(knowledgeCardSeed.filter((card) => card.courseId === course.courseId).map((card) => card.id));
  for (const slot of course.slots) {
    if (!courseCards.has(slot.knowledgeCardId)) fail(`slot ${slot.phaseKey} references card ${slot.knowledgeCardId} outside course ${course.courseId}`);
  }
}

// 単元ごとに全員共通の3行だけがあり、各行が正しいフェーズ→カード対応を指す
for (const course of CARD_COURSES) {
  const tables = new Map<number, number>();
  for (const entry of knowledgeCardPhaseScheduleSeed.filter((e) => e.courseId === course.courseId)) {
    if (!cardIds.has(entry.knowledgeCardId)) fail(`schedule ${entry.id} references unknown card ${entry.knowledgeCardId}`);
    const slot = course.slots.find((s) => s.phaseKey === entry.phaseKey);
    if (!slot) throw new Error(`schedule ${entry.id} uses a phase that awards no card: ${entry.phaseKey}`);
    if (slot.knowledgeCardId !== entry.knowledgeCardId) fail(`schedule ${entry.id} maps ${entry.phaseKey} to ${entry.knowledgeCardId}, expected ${slot.knowledgeCardId}`);
    tables.set(entry.tableNumber, (tables.get(entry.tableNumber) ?? 0) + 1);
  }
  if (tables.size !== 1 || tables.get(FIXED_CARD_SCHEDULE) !== 3) fail(`Expected exactly three fixed schedules for ${course.courseId}`);
  const version = courseSeed.find(entry => entry.id === course.courseId)?.version;
  if (knowledgeCardPhaseScheduleSeed.some(entry => entry.courseId === course.courseId && entry.courseVersion !== version)) fail(`Course version mismatch: ${course.courseId}`);
}
const scheduledCourseIds = new Set(knowledgeCardPhaseScheduleSeed.map((entry) => entry.courseId));
for (const courseId of scheduledCourseIds) {
  if (!CARD_COURSES.some((course) => course.courseId === courseId)) fail(`schedule entries exist for course without card slots: ${courseId}`);
}

for (const achievement of achievementSeed) {
  if (achievement.courseId && !courseIds.has(achievement.courseId)) fail(`${achievement.id}: unknown course ${achievement.courseId}`);
  if (achievement.createQuestId && !questIds.has(achievement.createQuestId)) fail(`${achievement.id}: unknown create quest ${achievement.createQuestId}`);
  const phaseKey = (achievement as { phaseKey?: string | null }).phaseKey;
  if (phaseKey) {
    const course = CARD_COURSES.find((c) => c.courseId === achievement.courseId);
    if (!course) throw new Error(`${achievement.id}: phaseKey requires a course scope with known phase keys`);
    for (const key of phaseKey.split(",")) {
      if (!course.phaseKeys.includes(key.trim())) fail(`${achievement.id}: unknown phase key ${key}`);
    }
  }
}
console.log(`Collection master data verified: ${courseSeed.length} courses, ${achievementSeed.length} achievements, ${knowledgeCardSeed.length} knowledge cards, ${knowledgeCardPhaseScheduleSeed.length} fixed schedule entries (3 per course).`);
