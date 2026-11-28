/**
 * フェーズ2の予測（prediction）の機械検証。
 *
 * 予測は非採点（評価・完了・毎日の復習に数えない。#487 の扱いを全単元へ適用）が、
 * 正解が各単元の実際の例データと食い違うと教材として壊れる。ここでは表示用の
 * コンテンツを読み込むだけでなく、正解を元の実行記録・盤面状態から独立に
 * 再計算して、コンテンツに書かれた correctChoiceId と突き合わせる。
 * 数値や答えを手で写した検証はしない。
 */
const assert = require("node:assert/strict");
const path = require("node:path");
const { load } = require("./learningModuleLoader.cjs");

const root = path.resolve(__dirname, "../src/features/learning");
const plain = (value) => JSON.parse(JSON.stringify(value));

let checked = 0;
function expectPrediction(step, expectedText, unit) {
  assert.ok(step.prediction, `${unit}/${step.id}: prediction が無い`);
  const { choices, correctChoiceId } = step.prediction;
  const correct = choices.find((choice) => choice.id === correctChoiceId);
  assert.ok(correct, `${unit}/${step.id}: correctChoiceId が選択肢に無い`);
  assert.equal(correct.text, expectedText, `${unit}/${step.id}: 正解の文言が再計算結果と違う`);
  checked += 1;
  return correct;
}
function predictionsOf(content) {
  return content.steps.filter((step) => step.prediction);
}

// ---- BFS（既存。構造だけ確認し、変更していないことを数で担保する） ----
{
  const { bfsExecutionContent } = load(`${root}/bfs/execution/execution.content.ts`);
  const preds = predictionsOf(bfsExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["dequeue-b", "discover-e", "skip-e", "skip-b-from-e"]);
  for (const step of preds) {
    const correct = step.prediction.choices.find((c) => c.id === step.prediction.correctChoiceId);
    assert.ok(correct, `bfs/${step.id}`);
    checked += 1;
  }
  console.log("bfs: 4 (既存のまま)");
}

// ---- DFS: 盤面のスタック状態から再計算する ----
{
  const { dfsExecutionContent } = load(`${root}/dfs/execution/execution.content.ts`);
  const preds = predictionsOf(dfsExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["pop-b", "push-d-from-b", "skip-a-from-b", "pop-e"]);
  const steps = dfsExecutionContent.steps;
  for (const step of preds) {
    const prev = steps[steps.indexOf(step) - 1];
    const state = step.canvas.state;
    const op = state.operation;
    const correct = step.prediction.choices.find((c) => c.id === step.prediction.correctChoiceId);
    if (op.kind === "pop") {
      // 次に取り出すのは、直前のスタックの末尾で、このステップの current と一致する。
      assert.equal(state.current, prev.canvas.state.stack.at(-1), `dfs/${step.id}: 再計算した取り出し先が違う`);
      assert.ok(correct.text.includes(state.current), `dfs/${step.id}: 正解が取り出す場所を含まない`);
    } else if (op.kind === "push") {
      // 追加先は末尾で、このステップのスタック末尾が追加した場所と一致する。
      assert.equal(state.stack.at(-1), op.nodeId, `dfs/${step.id}: スタック末尾が追加先でない`);
      assert.ok(correct.text.includes("末尾") || correct.text.includes("後"), `dfs/${step.id}: 正解が末尾追加を表さない`);
    } else if (op.kind === "skip-visited") {
      assert.deepEqual(plain(state.stack), plain(prev.canvas.state.stack), `dfs/${step.id}: スタックが変わっている`);
      assert.ok(correct.text.includes("追加しない"), `dfs/${step.id}: 正解が追加しない扱いを表さない`);
    } else {
      throw new Error(`dfs/${step.id}: 未対応の operation ${op.kind}`);
    }
    checked += 1;
  }
  console.log("dfs: 4");
}

// ---- 二分探索: binarySearchProbes の実行記録から再計算する ----
{
  const { binarySearchExecutionContent } = load(`${root}/binary-search/execution/execution.content.ts`);
  const { binarySearchMainValues, binarySearchMainTarget, binarySearchProbes } =
    load(`${root}/binary-search/binarySearch.ts`);
  const probes = binarySearchProbes(binarySearchMainValues, binarySearchMainTarget);
  const preds = predictionsOf(binarySearchExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["probe-1-mid", "probe-1-drop-left", "probe-2-mid"]);
  for (const step of preds) {
    const nth = Number(step.id.split("-")[1]);
    const probe = probes[nth - 1];
    if (step.id.endsWith("-mid")) {
      expectPrediction(step, String(probe.value), "binary-search");
      for (const choice of step.prediction.choices) {
        assert.ok(binarySearchMainValues.includes(Number(choice.text)), `binary-search/${step.id}: 選択肢が配列の値でない`);
      }
    } else {
      const side = probe.outcome === "drop-left" ? "left" : "right";
      assert.equal(step.prediction.correctChoiceId, side, `binary-search/${step.id}: 捨てる側が outcome と違う`);
      checked += 1;
    }
  }
  console.log("binary-search: 3");
}

// ---- バブルソート: bubbleSortComparisons の比較記録から再計算する ----
{
  const { bubbleSortExecutionContent } = load(`${root}/bubble-sort/execution/execution.content.ts`);
  const { bubbleSortMainValues, bubbleSortComparisons } = load(`${root}/bubble-sort/bubbleSort.ts`);
  const comparisons = bubbleSortComparisons(bubbleSortMainValues);
  const preds = predictionsOf(bubbleSortExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["compare-1-0", "compare-1-1", "pass-end-1"]);
  for (const step of preds) {
    if (step.id.startsWith("compare-")) {
      const [, pass, j] = step.id.split("-").map(Number);
      const comparison = comparisons.find((c) => c.pass === pass && c.j === j);
      assert.equal(step.prediction.correctChoiceId, comparison.swapped ? "swap" : "stay",
        `bubble-sort/${step.id}: 入れ替え有無が比較記録と違う`);
      checked += 1;
    } else {
      const pass = Number(step.id.split("-")[2]);
      const lastOfPass = comparisons.filter((c) => c.pass === pass).at(-1);
      expectPrediction(step, String(lastOfPass.after.at(-1)), "bubble-sort");
    }
  }
  console.log("bubble-sort: 3");
}

// ---- 貪欲法: greedyCoinsSelections の選択記録から再計算する ----
{
  const { greedyCoinsExecutionContent } = load(`${root}/greedy-coins/execution/execution.content.ts`);
  const { greedyCoinsDenominations, greedyCoinsMainAmount, greedyCoinsSelections } =
    load(`${root}/greedy-coins/greedyCoins.ts`);
  const selections = greedyCoinsSelections(greedyCoinsMainAmount, greedyCoinsDenominations);
  const preds = predictionsOf(greedyCoinsExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["select-1", "select-4", "select-8"]);
  for (const step of preds) {
    const nth = Number(step.id.split("-")[1]);
    const selection = selections[nth - 1];
    expectPrediction(step, `${selection.coin}円`, "greedy-coins");
    const remainingBefore = nth === 1 ? greedyCoinsMainAmount : selections[nth - 2].remainingAfter;
    assert.ok(step.prediction.prompt.includes(`残り${remainingBefore}円`),
      `greedy-coins/${step.id}: 問題文の残額が選択記録と違う`);
  }
  console.log("greedy-coins: 3");
}

// ---- 穴掘り法: runMazeDigging の掘削・バックトラック記録から再計算する ----
{
  const { mazeDiggingExecutionContent } = load(`${root}/maze-digging/execution/execution.content.ts`);
  const { runMazeDigging, mazeDiggingBacktracks, mazeDiggingMainChoices, mazeDiggingMainSize } =
    load(`${root}/maze-digging/mazeDiggingMaze.ts`);
  const { parseMazeCellKey } = load(`${root}/player/mazeGrid.types.ts`);
  const run = runMazeDigging(mazeDiggingMainSize, mazeDiggingMainChoices);
  const backtracks = mazeDiggingBacktracks(run.digs);
  const directionName = (from, room) => {
    const s = parseMazeCellKey(from), e = parseMazeCellKey(room);
    if (e.x > s.x) return "右";
    if (e.x < s.x) return "左";
    if (e.y > s.y) return "下";
    return "上";
  };
  const coordinate = (key) => {
    const { x, y } = parseMazeCellKey(key);
    return `(${y}, ${x})`;
  };
  const preds = predictionsOf(mazeDiggingExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["dig-1", "dig-2", "dig-3", "backtrack-1"]);
  for (const step of preds) {
    if (step.id.startsWith("dig-")) {
      const dig = run.digs[Number(step.id.split("-")[1]) - 1];
      expectPrediction(step, directionName(dig.from, dig.room), "maze-digging");
    } else {
      expectPrediction(step, coordinate(backtracks[0].resumeRoom), "maze-digging");
      const texts = step.prediction.choices.map((c) => c.text);
      assert.equal(new Set(texts).size, texts.length, "maze-digging/backtrack-1: 選択肢の座標が重複している");
    }
  }
  console.log("maze-digging: 4");
}

// ---- 棒倒し法: wallExtensionExtensions の伸長記録から再計算する ----
{
  const { wallExtensionExecutionContent } = load(`${root}/wall-extension/execution/execution.content.ts`);
  const { wallExtensionExtensions, wallExtensionMainChoices, wallExtensionMainSize, wallExtensionDirections } =
    load(`${root}/wall-extension/wallExtensionMaze.ts`);
  const extensions = wallExtensionExtensions(wallExtensionMainSize, wallExtensionMainChoices);
  const preds = predictionsOf(wallExtensionExecutionContent);
  assert.deepEqual(plain(preds.map((s) => s.id)), ["extend-2-2", "extend-6-2", "extend-2-4"]);
  const directionText = { up: "上", right: "右", down: "下", left: "左" };
  for (const step of preds) {
    const pillar = step.id.replace("extend-", "").replace("-", ",");
    const extension = extensions.find((e) => e.pillar === pillar);
    assert.ok(extension, `wall-extension/${step.id}: 伸長記録が無い`);
    // direction フィールドと pillar→target のベクトルが一致することも確かめる。
    const [px, py] = extension.pillar.split(",").map(Number);
    const [tx, ty] = extension.target.split(",").map(Number);
    const vector = wallExtensionDirections[extension.direction];
    assert.equal(tx - px, vector.x, `wall-extension/${step.id}: direction と target がずれている`);
    assert.equal(ty - py, vector.y, `wall-extension/${step.id}: direction と target がずれている`);
    expectPrediction(step, directionText[extension.direction], "wall-extension");
  }
  console.log("wall-extension: 3");
}

// ---- ダイクストラ / A*: 直前ステップの候補と距離（+推定コスト）から再計算する ----
{
  const { weightedMaterials } = load(`${root}/weighted-search/content.ts`);
  const { weightedHeuristic } = load(`${root}/graphs/weightedSearch.ts`);
  const { defineLearningContent } = load(`${root}/player/content.types.ts`);
  const expected = {
    dijkstra: ["5-select-C-none", "11-relax-B-E", "15-select-E-none"],
    astar: ["5-select-B-none", "9-select-D-none", "11-relax-D-F"],
  };
  for (const mode of ["dijkstra", "astar"]) {
    // プレイヤー側と同じ検証（フェーズ2・先行ステップ・選択肢2〜4・正解の実在）を通す。
    const content = defineLearningContent(plain(weightedMaterials[mode].execution), () => {});
    const preds = predictionsOf(content);
    assert.deepEqual(plain(preds.map((s) => s.id)), expected[mode], `${mode}: 予測の置き場所が違う`);
    const steps = content.steps;
    for (const step of preds) {
      const prev = steps[steps.indexOf(step) - 1];
      const state = step.canvas.state;
      const prevState = prev.canvas.state;
      const correct = step.prediction.choices.find((c) => c.id === step.prediction.correctChoiceId);
      if (state.operation === "select") {
        // 次に選ばれるのは、直前の候補の中で優先値（ダイクストラは距離、A* は距離+推定）が最小の場所。
        const priority = (node) => prevState.distances[node] + (mode === "astar" ? weightedHeuristic[node] : 0);
        const winner = [...prevState.frontier].sort((a, b) => priority(a) - priority(b) || (a < b ? -1 : 1))[0];
        assert.equal(state.from, winner, `${mode}/${step.id}: 再計算した選択先がステップと違う`);
        assert.equal(correct.id, winner.toLowerCase(), `${mode}/${step.id}: 正解の選択肢が再計算と違う`);
        assert.ok(correct.text.includes(String(priority(winner))), `${mode}/${step.id}: 正解のコスト表示が再計算と違う`);
      } else if (state.operation === "relax") {
        // 更新後の距離は、このステップの distances と candidate に一致する。
        const after = state.distances[state.to];
        assert.equal(after, state.candidate, `${mode}/${step.id}: candidate と distances がずれている`);
        assert.ok(correct.text.includes(String(after)), `${mode}/${step.id}: 正解の数値が更新後の距離と違う`);
        const before = prevState.distances[state.to];
        assert.ok(before === null || after < before, `${mode}/${step.id}: 更新で距離が下がっていない`);
      } else {
        throw new Error(`${mode}/${step.id}: 未対応の operation ${state.operation}`);
      }
      checked += 1;
    }
    console.log(`${mode}: 3`);
  }
}

console.log(`verifyPredictions: OK (${checked} predictions recomputed and matched)`);
