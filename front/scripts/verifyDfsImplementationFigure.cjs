const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const cache = new Map();
function load(filename) {
  filename = path.resolve(filename);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, { exports, require: name => {
    if (!name.startsWith(".")) return require(name);
    const base = path.resolve(path.dirname(filename), name);
    return load([base + ".ts", base + ".tsx"].find(file => fs.existsSync(file)));
  } }, { filename });
  return exports;
}

const root = path.resolve(__dirname, "../src/features/learning");
const { GraphFigure, graphFromInput } = load(root + "/bfs/implementation/GraphFigure.tsx");
const { dfsImplementationContent: content, graphInputText } = load(root + "/dfs/implementation/implementation.content.ts");
const plain = value => JSON.parse(JSON.stringify(value));
const render = (props) => renderToStaticMarkup(createElement(GraphFigure, props));
const count = (html, pattern) => (html.match(pattern) || []).length;

// 問題仕様としての宝の配置（正本は content.tests のデータ。ここは仕様の固定）。
const expectedSpec = {
  D1: { start: "A", treasures: ["F", "C"] },
  D2: { start: "G", treasures: ["J", "L"] },
  J1: { start: "A", treasures: ["F", "C", "Z"] },
  J2: { start: "A", treasures: ["A"] },
  J3: { start: "A", treasures: ["C", "E"] },
};
assert.deepEqual(plain(Object.fromEntries(content.tests.map(test => [test.id,
  { start: test.inputText.split("\n")[0], treasures: test.treasures }]))), expectedSpec);

// ケースごとに、図へそのケースの宝と出発点ロボットが出ること。
for (const test of content.tests) {
  const graph = graphFromInput(graphInputText(test.inputText));
  assert.equal(graph.start, expectedSpec[test.id].start);
  const html = render({ ...graph, treasures: test.treasures, startRobot: true, label: `${test.id}の入力` });
  assert.equal(count(html, /data-treasure-place=/g), test.treasures.length, `${test.id}: 宝箱の数が仕様と一致する`);
  for (const place of test.treasures) {
    assert(html.includes(`data-treasure-place="${place}"`), `${test.id}: ${place} に宝箱が出る`);
  }
  assert.equal(count(html, /data-robot-start=/g), 1, `${test.id}: ロボットは1つだけ出る`);
  assert(html.includes(`data-robot-start="${graph.start}"`), `${test.id}: ロボットは出発点 ${graph.start} に出る`);
  assert(!html.includes("出発点</text>"), `${test.id}: ロボット表示時は文字ラベルと重ねない`);
}

// 出力の例の図（訪問順バッジ付き）でもマーカーが消えないこと。
const d1 = content.tests.find(test => test.id === "D1");
const d1Graph = graphFromInput(graphInputText(d1.inputText));
const outputHtml = render({ ...d1Graph,
  distances: Object.fromEntries(d1.expected.map((node, index) => [node, index + 1])),
  treasures: d1.treasures, startRobot: true, label: "出力の例" });
assert.equal(count(outputHtml, /data-treasure-place=/g), 2);
assert.equal(count(outputHtml, /data-robot-start=/g), 1);

// マーカーを渡さない描画（幅優先探索など従来の使い方）は従来どおりであること。
const plainHtml = render({ ...d1Graph, label: "従来の図" });
assert.equal(count(plainHtml, /data-treasure-place=/g), 0);
assert.equal(count(plainHtml, /data-robot-start=/g), 0);
assert(plainHtml.includes("出発点</text>"));

// 画面側の配線：フェーズ7の図すべてに、そのテストの宝とロボットを渡していること。
const previewSource = fs.readFileSync(root + "/dfs/implementation/DfsImplementationPreview.tsx", "utf8");
assert(previewSource.includes("treasures={sampleTest.treasures}"), "問題タブの図に D1 の宝を渡す");
assert(previewSource.includes("treasures={bandTest?.treasures}"), "ミッションバンドの図に D1 の宝を渡す");
assert(previewSource.includes("treasures={sample.treasures}"), "達成モーダルの図に D1 の宝を渡す");
const resultsSource = fs.readFileSync(root + "/dfs/implementation/ProgramResults.tsx", "utf8");
assert(resultsSource.includes("treasures={test.treasures}"), "テスト結果の図に、そのテストの宝を渡す");
assert(resultsSource.includes("startRobot"), "テスト結果の図にロボットを渡す");

console.log("DFS implementation figure verified: robot + treasure markers per test case (D1/D2/J1/J2/J3), output-figure form, plain form unchanged, preview/results wiring.");
