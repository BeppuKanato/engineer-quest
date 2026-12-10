/**
 * フェーズ7の完了記録（clears）が全9単元で残ることの構造担保。
 *
 * 2026-11-28 の共通化で、完了記録の配線は2つの共通シェル
 * （ProgramImplementationShell / StandardImplementationShell）に集約した。
 * 重み付き単元（ダイクストラ法・A*探索）は当初 WeightedUnitPreview 内蔵の
 * 独自配線だったが、2026-12-02 のフェーズ7プログラム形式統一で
 * ProgramImplementationShell 側のバインディングへ移った。
 * このスクリプトは次を固定する:
 *  1. 記録の型（answerReveal.ts の ImplementationClearRecord）が
 *     5項目（completedAt / viewedSolution / usedAiConsultation / usedHint / inputLevel）を持つ。
 *  2. 2つの配線箇所すべてが、記録を組み立てて onComplete の clears に渡し、
 *     AI相談の利用確認（checkUsedAiConsultation）と試行リセットを行う。
 *  3. 全9単元のフェーズ7入口が、その配線を通る（バインディングが共通シェルを使う）。
 *  4. LearningScreen が summary.clears を汎用的に取り込む（appendImplementationClear）。
 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../src/features/learning");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

// 1. 記録の型
const answerReveal = read("implementation/answerReveal.ts");
for (const field of ["completedAt", "viewedSolution", "usedAiConsultation", "usedHint", "inputLevel"]) {
  assert.match(answerReveal, new RegExp(`readonly ${field}:`), `ImplementationClearRecord に ${field} が無い`);
}
assert.match(answerReveal, /export function appendImplementationClear/, "appendImplementationClear が無い");

// 2. 配線箇所（器）すべてが記録を残す
const shells = {
  "リッチ系シェル": "implementation/ProgramImplementationShell.tsx",
  "標準系シェル": "implementation/StandardImplementationShell.tsx",
};
for (const [label, file] of Object.entries(shells)) {
  const source = read(file);
  assert.match(source, /checkUsedAiConsultation/, `${label}: AI相談の利用確認が無い`);
  assert.match(source, /useSolutionRevealAttempt/, `${label}: 試行管理（開始時刻）が無い`);
  assert.match(source, /clears:\s*\[record\]/, `${label}: onComplete へ clears を渡していない`);
  assert.match(source, /resetAttempt\(\)/, `${label}: 完了後の試行リセットが無い`);
  for (const field of ["viewedSolution", "usedAiConsultation", "usedHint", "inputLevel"]) {
    assert.match(source, new RegExp(`${field}[:,]`), `${label}: 記録に ${field} が無い`);
  }
}

// 3. 全9単元の入口が配線を通る
const bindings = {
  "幅優先探索": ["bfs/implementation/BfsImplementationPreview.tsx", /ProgramImplementationShell/],
  "深さ優先探索": ["dfs/implementation/DfsImplementationPreview.tsx", /ProgramImplementationShell/],
  "二分探索": ["binary-search/implementation/BinarySearchImplementationPreview.tsx", /ProgramImplementationShell/],
  "バブルソート": ["bubble-sort/implementation/BubbleSortImplementationPreview.tsx", /StandardImplementationShell/],
  "貪欲法": ["greedy-coins/implementation/GreedyCoinsImplementationPreview.tsx", /StandardImplementationShell/],
  "穴掘り法": ["maze-digging/implementation/MazeDiggingImplementationPreview.tsx", /StandardImplementationShell/],
  "棒倒し法": ["wall-extension/implementation/WallExtensionImplementationPreview.tsx", /StandardImplementationShell/],
  "ダイクストラ法／A*探索": ["weighted-search/program/WeightedImplementationPreview.tsx", /ProgramImplementationShell/],
};
for (const [unit, [file, shellPattern]] of Object.entries(bindings)) {
  assert.match(read(file), shellPattern, `${unit}: フェーズ7が共通シェルを通っていない`);
}

// 4. LearningScreen の汎用取り込み
const learningScreen = read("app/LearningScreen.tsx");
assert.match(learningScreen, /appendImplementationClear/, "LearningScreen が clears を取り込んでいない");
assert.match(learningScreen, /summary\.clears/, "LearningScreen が summary.clears を読んでいない");

console.log("verifyImplementationClears: 全9単元のフェーズ7で完了記録（clears）が残る配線を確認しました。");
