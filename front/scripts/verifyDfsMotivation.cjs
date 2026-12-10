const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const ts = require("typescript");
const { createElement } = require("react"), { renderToStaticMarkup } = require("react-dom/server");
const cache = new Map();
function load(filename) {
  filename = path.resolve(filename);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {}; cache.set(filename, exports);
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), { fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(source, { exports, require: name => {
    if (!name.startsWith(".")) return require(name);
    const base = path.resolve(path.dirname(filename), name);
    return load([`${base}.ts`, `${base}.tsx`].find(file => fs.existsSync(file)));
  } }, { filename });
  return exports;
}
const root = path.resolve(__dirname, "../src/features/learning");
const feature = `${root}/dfs/motivation`;
const plain = value => JSON.parse(JSON.stringify(value));
const { dfsMotivationContent: content, dfsMotivationWalk, dfsMotivationRoute } = load(`${feature}/motivation.content.ts`);
const { validateDfsMotivationCanvas: validate } = load(`${feature}/motivation.types.ts`);
const { searchGraph, searchMaze: maze } = load(`${root}/graphs/searchGraph.ts`);
const { dfsGraph: graph, dfsMaze, dfsMazeWalls } = load(`${root}/graphs/dfsGraph.ts`);
const { bfsMotivationContent: bfs } = load(`${root}/bfs/motivation/motivation.content.ts`);
const { DfsMotivationCanvas } = load(`${feature}/DfsMotivationCanvas.tsx`);
const { DfsMotivationPreview } = load(`${feature}/DfsMotivationPreview.tsx`);
const { steps } = content;
const get = id => { const step = steps.find(step => step.id === id); assert(step, `Missing scene: ${id}`); return step.canvas; };
const caption = id => steps.find(step => step.id === id).caption;
assert.equal(content.id, "dfs-motivation"); assert.equal(content.phase, 1); assert.equal(content.stageName, "導入");
assert(content.intervalMs >= 2500);
assert.deepEqual(plain(steps.map(step => step.id)), [
  "maze-question", "compare-wander", "compare-dive", "dive-one", "dive-two", "dive-three", "dead-end", "back-to-fork", "dive-four", "dive-five",
  "return-trail", "label-maze", "map-to-graph", "graph-no-ef", "graph-restart", "graph-walk-one", "graph-walk-two", "graph-walk-three", "graph-walk-four",
  "utility-transition", "utility-folder", "name-and-exit",
]);
assert(steps.every(step => (step.caption.match(/[。？]/gu) ?? []).length === 1), "One sentence per scene");
assert(!steps.slice(0, -1).some(step => /深さ優先探索|DFS|スタック|再帰/u.test(step.caption)));
assert.match(steps.at(-1).caption, /深さ優先探索/u);
assert.match(steps.at(-1).caption, /同じ場所を近い順に調べる幅優先探索/u);
assert.match(steps.at(-1).caption, /行き止まりでは分かれ道まで戻る/u);
// BFSで学んだ図からE–Fの道をなくしたことを、グラフへ切り替えた最初の場面で伝える。
assert.match(caption("graph-no-ef"), /幅優先探索で使った図/u);
assert.match(caption("graph-no-ef"), /EとFをつなぐ道をなくした/u);
assert.equal(get("graph-no-ef").data.view, "graph");
assert.equal(get("graph-no-ef").state.removedEdges, true);
assert(steps.filter(step => step.id !== "graph-no-ef").every(step => !step.canvas.state.removedEdges));
// 行き止まりに着いて戻る場面を、ノード名つきで具体的に書く（グラフ側）。
assert.match(caption("graph-walk-two"), /Fまで進むと、隣はDだけなので行き止まり/u);
assert.match(caption("graph-walk-three"), /FからD、Bへと戻り/u);
assert(!steps.some(step => /フェーズ|最短|最少|何歩|\d歩/u.test(step.caption)), "No developer terms or shortest-path claims");
assert(steps.slice(0, -1).every(step => !step.canvas.state.exit));
assert.equal(steps.at(-1).canvas.state.exit, true);
assert.equal(content.vocabulary.length, new Set(content.vocabulary.map(entry => entry.concept)).size);
assert(content.vocabulary.every(entry => steps.some(step => step.id === entry.firstStepId)));

// BFSは共通の正本のまま。DFSは同じ場所・座標・格子から、E–Fの辺だけを除いたグラフを使う（2026-12-08）。
assert.equal(bfs.steps[0].canvas.data.graph, searchGraph);
assert.equal(bfs.steps[0].canvas.data.maze, maze);
assert.equal(dfsMaze, maze);
assert.equal(graph.nodes, searchGraph.nodes);
assert.deepEqual(plain(graph.edges), plain(searchGraph.edges.filter(edge => edge.id !== "ef")));
assert.deepEqual(plain(dfsMazeWalls), [["E", "F"]]);
for (const step of [...steps].reverse()) {
  validate(step.canvas);
  assert.equal(step.canvas.data.graph, graph);
  assert.equal(step.canvas.data.maze, maze);
  assert.deepEqual(plain(step.canvas.data.treasures), ["F", "C"]);
  assert.equal(step.canvas.data.graph.layers.length, 0);
}
for (const a of maze.places) for (const b of maze.places) {
  const adjacent = Math.abs(a.row - b.row) + Math.abs(a.column - b.column) === 1;
  const connected = graph.edges.some(edge => edge.from === a.id && edge.to === b.id || edge.from === b.id && edge.to === a.id);
  const walled = dfsMazeWalls.some(([x, y]) => x === a.id && y === b.id || x === b.id && y === a.id);
  assert.equal(connected, adjacent && !walled);
}
// コードのmark-at-push／逆順投入を独立に実行し、正本の隣接順で訪問順を求める。
const neighbors = id => graph.edges.flatMap(edge => edge.from === id ? [edge.to] : edge.to === id ? [edge.from] : []);
assert.deepEqual(plain(Object.fromEntries(graph.nodes.map(node => [node.id, neighbors(node.id)]))), {
  A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "E"], D: ["B", "F"], E: ["B", "C"], F: ["D"],
});
const stack = ["A"], seen = new Set(stack), order = [];
while (stack.length) {
  const current = stack.pop(); order.push(current);
  for (const next of [...neighbors(current)].reverse()) if (!seen.has(next)) { seen.add(next); stack.push(next); }
}
assert.deepEqual(order, ["A", "B", "D", "F", "E", "C"]);
assert.deepEqual(plain(dfsMotivationWalk), order);
// 歩く道筋は、行き止まりのFからD、Bへ戻る区間を含む。初めて訪れた順は実行順と一致する。
assert.deepEqual(plain(dfsMotivationRoute), ["A", "B", "D", "F", "D", "B", "E", "C"]);
assert.deepEqual(plain([...new Set(dfsMotivationRoute)]), order);
assert.deepEqual(plain(neighbors("F")), ["D"], "F is a dead end");
for (const group of [["dive-one", "dive-two", "dive-three", "dead-end", "back-to-fork", "dive-four", "dive-five"], ["graph-walk-one", "graph-walk-two", "graph-walk-three", "graph-walk-four"]]) {
  const movement = ["A", ...group.flatMap(id => [...get(id).state.movement].slice(1))];
  assert.deepEqual(movement, plain(dfsMotivationRoute), "Both concrete and graph walks follow the same route, including the backtrack");
  assert.deepEqual(plain(get(group.at(-1)).state.trail), plain(dfsMotivationRoute));
  assert.deepEqual(plain(get(group.at(-1)).state.visited), order);
}
assert.equal(get("dead-end").state.current, "F");
assert.deepEqual(plain(get("back-to-fork").state.movement), ["F", "D", "B"]);
assert.deepEqual(plain(get("back-to-fork").highlights), [{ kind: "edge", id: "be" }], "The backtrack ends at the fork whose other branch remains");
assert.deepEqual(plain(get("graph-walk-three").state.movement), ["F", "D", "B", "E"]);
assert.deepEqual(plain(get("compare-wander").state.movement), ["A", "B", "A"]);
assert.equal(get("compare-dive").state.preview, true);
assert.deepEqual(plain(get("graph-restart").state.trail), ["A"]);
assert.deepEqual(get("utility-transition"), get("graph-walk-four"), "The utility cue must not start the folder example");
assert.equal(get("utility-folder").data.view, "folders");
assert.equal(get("label-maze").data.view, "maze");
assert.equal(get("map-to-graph").data.view, "maze", "Label concrete places before switching representation");
assert(get("label-maze").state.showNames && get("map-to-graph").state.annotations);
assert(get("return-trail").state.returnTrail);
assert.equal(get("return-trail").state.current, "C", "The reference scene shows the trail, not an invented backtrack");
// 宝は複数で、迷路・グラフの場面では最初から見えている（2026-11-28 の仕様変更）。フォルダの場面だけ宝なし。
assert(steps.filter(step => step.canvas.data.view !== "folders").every(step => step.canvas.state.treasureVisible));
assert.equal(get("utility-folder").state.treasureVisible, false);
assert.deepEqual(plain(get("dive-two").highlights), [{ kind: "edge", id: "be" }], "The fork scene shows the branch that was not taken");
assert.deepEqual(plain(get("name-and-exit").highlights), [{ kind: "node", id: "B" }, { kind: "edge", id: "ab" }]);

// 実描画でも宝は迷路・グラフの全場面で2つとも見え、グラフ・格子は共通描画、実用例は図で見せる。
for (const step of steps) {
  const html = renderToStaticMarkup(createElement(DfsMotivationCanvas, { canvas: step.canvas }));
  assert.equal((html.match(/data-treasure-place=/g) ?? []).length, step.canvas.state.treasureVisible ? 2 : 0);
  assert(!html.includes("フェーズ"));
  if (step.canvas.data.view !== "folders") assert(html.includes('viewBox="0 0 600 450"') && html.includes('preserveAspectRatio="xMidYMid meet"'));
  if (step.canvas.data.view === "maze") assert.equal((html.match(/data-maze-place=/g) ?? []).length, 6);
  if (step.canvas.data.view === "maze") assert.equal((html.match(/data-maze-wall="E-F"/g) ?? []).length, 1, "Draw the wall between E and F");
  assert.equal((html.match(/data-removed-edge="ef"/g) ?? []).length, step.canvas.state.removedEdges ? 1 : 0);
  if (step.canvas.data.view === "graph") assert.equal((html.match(/data-node-id=/g) ?? []).length, 6);
  if (step.canvas.data.view === "folders") assert(html.includes("写真") && html.includes("旅の記録.jpg") && html.includes("メモ.txt"));
  if (step.canvas.state.exit) assert.match(html, /<button[^>]+disabled=""[^>]*>動きの説明へ進む<\/button>/);
}
const firstHtml = renderToStaticMarkup(createElement(DfsMotivationPreview));
assert(firstHtml.includes('aria-label="導入"') && firstHtml.includes(steps[0].caption));
const canvasSource = fs.readFileSync(`${feature}/DfsMotivationCanvas.tsx`, "utf8");
const sharedSource = fs.readFileSync(`${root}/player/MotivationDrawing.tsx`, "utf8");
const bfsCanvasSource = fs.readFileSync(`${root}/bfs/motivation/BfsMotivationCanvas.tsx`, "utf8");
for (const source of [canvasSource, bfsCanvasSource]) assert(source.includes('from "../../player/MotivationDrawing"'));
assert(canvasSource.includes("GraphNodes") && canvasSource.includes("GraphEdges") && canvasSource.includes("GraphViewport"));
assert(canvasSource.includes("useReducedMotion") && sharedSource.includes("graphGeometry"));
const previewSource = fs.readFileSync(`${feature}/DfsMotivationPreview.tsx`, "utf8");
// 枠は共通シェル PlayerPhaseShell が担う。
const shellSource = fs.readFileSync(`${root}/player/PlayerPhaseShell.tsx`, "utf8");
assert.match(shellSource, /width: embedded \? "100%" : "84vw", height: embedded \? "100%" : "84dvh"/);
assert.doesNotMatch(previewSource, /fetch\(|localStorage/);
const embeddedExit = renderToStaticMarkup(createElement(DfsMotivationCanvas, { canvas: steps.at(-1).canvas, onExit() {} }));
assert.match(embeddedExit, /<button(?![^>]+disabled=)[^>]*>動きの説明へ進む<\/button>/);
assert(fs.readFileSync(path.resolve(__dirname, "../src/app/learning-preview/[contentId]/page.tsx"), "utf8").includes('contentId === "dfs-motivation"'));
const first = steps[0].canvas;
assert.throws(() => validate({ ...first, data: { ...first.data, graph: { ...graph, nodes: [] } } }), /canonical/);
assert.throws(() => validate({ ...first, data: { ...first.data, graph: searchGraph } }), /canonical/);
assert.throws(() => validate({ ...first, state: { ...first.state, trail: ["A", "B", "E", "F"], current: "F" } }), /Disconnected/);
assert.throws(() => validate({ ...first, state: { ...first.state, removedEdges: true } }), /Removed edges/);
assert.throws(() => validate({ ...first, state: { ...first.state, trail: ["A", "F"], current: "F" } }), /Disconnected/);
assert.throws(() => validate({ ...first, state: { ...first.state, treasureVisible: false } }), /Treasures must be visible/);
assert.throws(() => validate({ ...first, data: { ...first.data, treasures: ["F", "F"] } }), /Duplicate treasure/);
assert.throws(() => validate({ ...first, highlights: [{ kind: "edge", id: "missing" }] }), /highlight/);
console.log("DFS motivation: 22 scenes, shared maze with E|F wall, DFS graph without E–F, A-B-D-F(dead end)-D-B-E-C walks, two treasures visible from the start, vocabulary, cue, folder illustration, snapshots and standalone exit passed.");
