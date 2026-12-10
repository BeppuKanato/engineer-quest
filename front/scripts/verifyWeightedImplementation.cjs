/**
 * ダイクストラ法・A*探索フェーズ7（プログラム形式）の検証。
 * 2026-12-02 の統一（関数形 → プログラム形式）で追加した。
 *
 * 確認内容:
 *  1. 問題データの形（ID・版・テスト構成）と、単元ミッション登録との一致。
 *  2. 期待コストを独立実装（JS のダイクストラ）で再計算し、教材の期待値と照合。
 *     A* の推定コストが許容性（本当の最小コスト以下）を満たすことも見る。
 *  3. お手本プログラムを Python で実行し、全テスト（名前つき＋自動）で
 *     期待コストと経路の正しさが得られること。未編集の骨格／穴埋め
 *     テンプレートが全通過しないこと（プレースホルダ数も数える）。
 *  4. 判定（parseProgramOutput / validProgramAnswer）が、同点の別経路を
 *     通し、誤ったコストや壊れた経路を落とすこと。
 *  5. 単元フローがプログラム形式の入口を通り、旧・関数形が
 *     implementation-legacy に保存されていること。
 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const ts = require("typescript");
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
    return load([`${base}.ts`, `${base}.tsx`].find(file => fs.existsSync(file)));
  } }, { filename });
  return exports;
}
const root = path.resolve(__dirname, "../src/features/learning");
const contentModule = load(`${root}/weighted-search/program/implementation.content.ts`);
const implModule = load(`${root}/weighted-search/program/implementation.ts`);
const { unitMissions } = load(`${root}/app/missionRegistry.ts`);
const plain = value => JSON.parse(JSON.stringify(value));

/** 教材の参照実装とは別に書いた、期待コストの独立再計算。 */
function independentCost(nodes, edges, start, goal) {
  const graph = new Map(nodes.map(node => [node, []]));
  for (const [a, b, w] of edges) { graph.get(a).push([b, w]); graph.get(b).push([a, w]); }
  const dist = new Map([[start, 0]]);
  const done = new Set();
  for (;;) {
    let u, best = Infinity;
    for (const [node, d] of dist) if (!done.has(node) && d < best) { best = d; u = node; }
    if (u === undefined) return null;
    if (u === goal) return best;
    done.add(u);
    for (const [v, w] of graph.get(u)) {
      const candidate = best + w;
      if (candidate < (dist.get(v) ?? Infinity)) dist.set(v, candidate);
    }
  }
}

const payload = { modes: {} };
for (const mode of ["dijkstra", "astar"]) {
  const content = contentModule.weightedImplementationContent(mode);
  const auto = contentModule.weightedAutoTests(mode);
  // 1. 形とミッション登録
  assert.equal(content.id, `${mode}-implementation`);
  assert.equal(content.phase, 7);
  assert.equal(content.version, 2, "プログラム形式は版2（関数形が版1）");
  const mission = unitMissions[`course-algorithm-${mode}-v1`];
  assert(mission, `mission registry has ${mode}`);
  assert.equal(content.mission.title, mission.title, "ミッションバンドの題は単元ミッション登録と一致");
  assert.equal(content.mission.successCondition, mission.successCondition);
  assert.deepEqual(plain(content.tests.map(test => test.id)), ["D1", "D2", "J1", "J2", "J3", "J4", "J5"]);
  assert.deepEqual(plain(content.tests.map(test => test.visibility)), ["display", "display", "judgement", "judgement", "judgement", "judgement", "judgement"]);
  assert.equal(auto.length, 24);
  assert.deepEqual(Object.keys(content.templates).sort(), ["fill-in", "full", "skeleton"]);
  const countPlaceholders = template => template.split("\n").filter(line => line.includes("ここを書く") && line.includes("raise NotImplementedError")).length;
  assert.equal(countPlaceholders(content.templates.skeleton), 6, "骨格は要点6行がプレースホルダ");
  assert.equal(countPlaceholders(content.templates["fill-in"]), 3, "穴埋めは要点3行がプレースホルダ");
  // 2. 期待値の独立再計算と、参照経路・推定コストの検証
  for (const test of [...content.tests, ...auto]) {
    assert.equal(independentCost(test.nodes, test.edges, test.start, test.goal), test.cost, `${mode}/${test.id} cost`);
    assert.equal(implModule.validProgramAnswer(test, { cost: test.cost, path: test.path }), true, `${mode}/${test.id} reference path must validate`);
    if (mode === "astar") {
      for (const node of test.nodes) {
        const truth = independentCost(test.nodes, test.edges, node, test.goal);
        assert(test.heuristic[node] >= 0, `${mode}/${test.id} h[${node}] >= 0`);
        if (truth !== null) assert(test.heuristic[node] <= truth, `${mode}/${test.id} h[${node}] must be admissible`);
      }
      // 入力には全場所の推定コスト行が含まれる
      const lines = test.inputText.split("\n").slice(1);
      assert.equal(lines.filter(line => line.split(" ").length === 2).length, test.nodes.length, `${mode}/${test.id} heuristic lines`);
    }
  }
  // 4. 判定の単体確認（同点の別経路は通す／誤りは落とす）
  const tie = content.tests.find(test => test.id === "J4");
  assert.equal(implModule.validProgramAnswer(tie, { cost: 3, path: ["S", "B", "T"] }), true, "tie: alternative optimal path passes");
  assert.equal(implModule.validProgramAnswer(tie, { cost: 2, path: ["S", "B", "T"] }), false, "wrong cost fails");
  assert.equal(implModule.validProgramAnswer(tie, { cost: 3, path: ["S", "T"] }), false, "nonexistent edge fails");
  assert.deepEqual(plain(implModule.parseProgramOutput("6\nA B D F")), { answer: { cost: 6, path: ["A", "B", "D", "F"] } });
  assert.deepEqual(plain(implModule.parseProgramOutput("-1")), { answer: { cost: null, path: [] } });
  assert.deepEqual(plain(implModule.parseProgramOutput("")), { issue: "empty" });
  assert.deepEqual(plain(implModule.parseProgramOutput("x\nA B")), { issue: "cost" });
  assert.deepEqual(plain(implModule.parseProgramOutput("-1\nA B")), { issue: "path" });
  assert.deepEqual(plain(implModule.parseProgramOutput("6")), { issue: "path" });
  payload.modes[mode] = {
    tests: plain([...content.tests, ...auto]),
    example: contentModule.weightedExampleProgram(mode),
    templates: plain(content.templates),
  };
}

// 3. Python でお手本とテンプレートを実行する
const python = spawnSync(process.env.PYTHON || "python3", ["-c", `
import json, subprocess, sys
data = json.load(sys.stdin)
def run_program(code, input_text):
    p = subprocess.run([sys.executable, "-c", code], input=input_text, capture_output=True, text=True, timeout=20)
    return p.stdout
def parse(stdout):
    lines = [l.strip() for l in stdout.splitlines() if l.strip()]
    if not lines: return None
    try: cost = int(lines[0])
    except Exception: return None
    if cost == -1: return (None, [])
    return (cost, " ".join(lines[1:]).split())
def valid(test, ans):
    cost, path = ans
    if test["cost"] is None: return cost is None and path == []
    if cost != test["cost"]: return False
    if not path or path[0] != test["start"] or path[-1] != test["goal"]: return False
    if len(set(path)) != len(path): return False
    w = {}
    for a, b, x in test["edges"]:
        w[(a, b)] = x; w[(b, a)] = x
    total = 0
    for i in range(1, len(path)):
        if (path[i-1], path[i]) not in w: return False
        total += w[(path[i-1], path[i])]
    return total == test["cost"]
report = {}
for mode, bundle in data["modes"].items():
    entry = {}
    for name in ["example", "skeleton", "fill-in"]:
        code = bundle["example"] if name == "example" else bundle["templates"][name]
        results = {}
        for test in bundle["tests"]:
            try:
                ans = parse(run_program(code, test["inputText"]))
                results[test["id"]] = bool(ans) and valid(test, ans)
            except Exception:
                results[test["id"]] = False
        entry[name] = results
    report[mode] = entry
print(json.dumps(report))
`], { input: JSON.stringify(payload), encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
assert.equal(python.status, 0, python.stderr);
const report = JSON.parse(python.stdout.trim().split("\n").at(-1));
for (const mode of ["dijkstra", "astar"]) {
  const named = ["D1", "D2", "J1", "J2", "J3", "J4", "J5"];
  const all = payload.modes[mode].tests.map(test => test.id);
  for (const id of all) assert.equal(report[mode].example[id], true, `${mode} example must pass ${id}`);
  assert(named.some(id => !report[mode].skeleton[id]), `${mode} untouched skeleton must not pass all named tests`);
  assert(named.some(id => !report[mode]["fill-in"][id]), `${mode} untouched fill-in must not pass all named tests`);
}

// 5. 構造（単元フローの接続とレガシー保存）
const unitSource = fs.readFileSync(`${root}/weighted-search/WeightedUnitPreview.tsx`, "utf8");
assert.match(unitSource, /WeightedImplementationPreview/, "単元フローはプログラム形式の入口を通る");
assert(!/weightedTests|validWeightedResult/.test(unitSource), "単元フローに旧・関数形の判定が残っていない");
const legacySource = fs.readFileSync(`${root}/weighted-search/implementation-legacy/implementation.ts`, "utf8");
for (const name of ["weightedTests", "weightedTemplates", "validWeightedResult", "weightedReferenceCode"]) {
  assert(legacySource.includes(name), `旧・関数形の ${name} がレガシーに保存されている`);
}
assert(fs.existsSync(`${root}/weighted-search/implementation-legacy/WeightedImplementationLegacy.tsx`), "旧・関数形の画面がレガシーに保存されている");
assert(!fs.existsSync(`${root}/weighted-search/implementation.ts`), "旧・関数形は weighted-search 直下から移設済み");

console.log("Weighted implementation (program form): mission match, independent cost recomputation, A* admissibility, example program passing all named+auto tests in Python, untouched templates not passing, tie-path judging, unit-flow wiring and legacy preservation passed.");
