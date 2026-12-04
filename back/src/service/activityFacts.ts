/**
 * What a learner can actually do in each learning phase.
 *
 * Read from the engineer-quest front-end source (develop, 2026-12-03), NOT from
 * model output and NOT per HEXAD type. No judgement about which type "fits" an
 * activity is stored here: the list only bounds what the framing may claim.
 * Sources: player/LearningPlayer.tsx, assessment/*Shell.tsx,
 * consolidation/ConsolidationShell.tsx, implementation/ProgramImplementationShell.tsx
 * and the phase READMEs under front/src/features/learning/bfs.
 * Re-check this file whenever those screens change.
 */
export const ACTIVITY_FACTS_VERSION = "activity-facts-2026-12-04-v4";

const PLAYBACK = "再生・一時停止、1つずつ進む・戻る、スライダーで好きな場面へ移動ができる";
const ALONE = "この画面の中に、他の学習者とのやり取りはない";
/** app/AiConsultationPanel.tsx, mounted by app/LearningScreen.tsx for every phase. */
const ALDO = "使いたい時に「アルドに相談」を開き、AIのチャットで考え方を整理できる（答えやプログラムは教えない。アルドは人ではなくAI）";

/** Keyed by the phase id suffix shared by all units (e.g. "bfs-code-mapping"). */
export const PHASE_ACTIVITY_FACTS: Readonly<Record<string, readonly string[]>> = {
  motivation: ["図の場面を順に見る", PLAYBACK, ALONE],
  execution: [
    "アルゴリズムの動きを図で順に見る", PLAYBACK,
    "途中で次の動きを予想する場面があり、採点されず、飛ばすこともできる", ALONE,
  ],
  check: [
    "図の問題に答える", "間違えた後に答え直せる",
    "間違えた後に、関係する動きの場面を見直せる（見るかどうかは自由）", ALONE,
  ],
  "code-mapping": [
    "図の動きと、その時に実行されるコードの行・変数の値を並べて見る", PLAYBACK,
    "問題への解答や採点はない", "コードを書き換えることはできない", ALONE,
  ],
  "code-check": [
    "コードの空欄に入るものを選択肢から選ぶ", "間違えた後に答え直せる",
    "間違えた後に、関係する動きの場面を見直せる（見るかどうかは自由）", ALONE,
  ],
  consolidation: [
    "別の図や例外的な場合の問題に答える", "コードの行を並べ替えて完成させる問題がある",
    "間違えた後に答え直せる。正解していなくても次へ進める",
    "間違えた後に、関係する内容を見直せる（見るかどうかは自由）",
    "最後に、初回の解答をもとにした診断結果を見られる", ALONE,
  ],
  implementation: [
    "自分でコードを書き、テストで確かめる", ALONE,
  ],
};

/** Phase 7 differs by unit; units absent here keep only the generic facts above. */
const WRITING_SUPPORT = [
  "「全部書く」「骨格から書く」「穴埋めで書く」から始め方を選べる",
  "決められた入力で、採点なしの実行を試して結果を見られる", "段階式のヒントを使える",
];
const IMPLEMENTATION_FACTS: Readonly<Record<string, readonly string[]>> = {
  // implementation/ProgramImplementationShell.tsx
  ...Object.fromEntries(["bfs", "dfs", "binary-search"].map(unit => [unit, [
    "標準入力から読み、標準出力へ出すプログラムを書く", "関数名・変数名・書き方は決められていない",
    ...WRITING_SUPPORT, "テストに5回つまずくと、解法例を見られるようになる",
  ]])),
  // implementation/StandardImplementationShell.tsx (no solution reveal)
  ...Object.fromEntries(["bubble-sort", "greedy-coins", "maze-digging", "wall-extension"].map(unit => [unit, [
    "決められた名前の関数を完成させる", ...WRITING_SUPPORT,
  ]])),
};

/** features/learning/practice/PracticeSetPage.tsx (2026-12-04, v4). */
export const PRACTICE_SET_FACTS: readonly string[] = [
  "学習した単元の問題を、学習の時と同じ図のまま1問ずつ解き直す",
  "問題は、初回で間違えた問題と「分からない」と答えた考え方の問題から選ばれている",
  "1問につき1回答え、すぐに正解か不正解かが表示される。答え直しはない",
  "解き直しの結果は、単元の理解度の記録には入らない",
  ALONE,
];

/** Empty for targets that are not a phase or a practice set (cards, other screens). */
export function activityFactsFor(targetId: string): readonly string[] {
  if (targetId.startsWith("practice-set:")) return PRACTICE_SET_FACTS;
  // Longest suffix first: "-code-check" must win over "-check".
  const key = Object.keys(PHASE_ACTIVITY_FACTS)
    .sort((a, b) => b.length - a.length)
    .find(suffix => targetId.endsWith("-" + suffix));
  if (!key) return [];
  const unit = targetId.slice(0, -(key.length + 1));
  const extra = key === "implementation" ? IMPLEMENTATION_FACTS[unit] ?? [] : [];
  return [...PHASE_ACTIVITY_FACTS[key], ...extra, ALDO];
}
