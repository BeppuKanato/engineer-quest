import type { ImplementationInputLevel } from "../../implementation/inputLevel";
import { weightedEdges, weightedHeuristic, weightedNodes, type WeightedSearchMode } from "../../graphs/weightedSearch";
import { weightedMaterials } from "../content";

/**
 * フェーズ7（自分で実装）の問題と判定データ（プログラム形式）。
 * 2026-12-02 の決定で、ダイクストラ法・A*探索も BFS・DFS と同じ
 * プログラム形式（標準入出力）に統一した。学習者は関数ではなく
 * プログラムを書く。関数名・変数名・書き方は固定しない。
 * 旧・関数形は ../implementation-legacy/ に保存した。
 *
 * 入力の形式：
 *   1行目：出発点とゴール「A F」
 *   2行目以降：通路「A B 2」（両端の場所とコスト、両方向にたどれる）
 *   A*のみ：各場所の推定コスト「A 6」（2つ並びの行）も混ざる
 * 出力：
 *   1行目：最小コスト（到達できない場合は -1 だけ）
 *   2行目：出発点からゴールまでの経路（場所をたどる順に並べる）
 * 最小コストの経路が複数ある場合はどれでもよい（判定はコストの一致と
 * 経路の正しさ＝辺のつながりと合計コストを照合する。旧・関数形の
 * validWeightedResult と同じ考え方）。
 */
export type WeightedProgramTest = {
  readonly id: string;
  readonly label: string;
  readonly visibility: "display" | "judgement";
  readonly inputText: string;
  readonly start: string;
  readonly goal: string;
  /** 入力に登場するすべての場所（アルファベット順）。 */
  readonly nodes: readonly string[];
  readonly edges: readonly (readonly [string, string, number])[];
  /** 期待する最小コスト。到達できない場合は null。 */
  readonly cost: number | null;
  /** 参照実装が求めた経路（表示用のお手本。到達できない場合は空）。 */
  readonly path: readonly string[];
  /** A*のみ：場所ごとの推定コスト（入力に含めた値）。 */
  readonly heuristic?: Readonly<Record<string, number>>;
};

type Graph = ReadonlyMap<string, readonly (readonly [string, number])[]>;

const buildGraph = (nodes: readonly string[], edges: readonly (readonly [string, string, number])[]): Graph => {
  const graph = new Map<string, [string, number][]>();
  for (const node of nodes) graph.set(node, []);
  for (const [a, b, w] of edges) {
    graph.get(a)!.push([b, w]);
    graph.get(b)!.push([a, w]);
  }
  return graph;
};

/** 期待値の正本：ダイクストラ法で最小コストと経路を求める（同点は場所名の順で決める）。 */
const referenceSolution = (graph: Graph, start: string, goal: string): { cost: number | null; path: string[] } => {
  const g = new Map<string, number>([[start, 0]]);
  const parent = new Map<string, string>();
  const frontier = new Set<string>([start]);
  while (frontier.size > 0) {
    let u: string | undefined;
    for (const node of frontier) {
      if (u === undefined || g.get(node)! < g.get(u)! || (g.get(node)! === g.get(u)! && node < u)) u = node;
    }
    frontier.delete(u!);
    if (u === goal) {
      const path = [u];
      while (path[0] !== start) path.unshift(parent.get(path[0])!);
      return { cost: g.get(u)!, path };
    }
    for (const [v, w] of graph.get(u!) ?? []) {
      const candidate = g.get(u!)! + w;
      if (candidate < (g.get(v) ?? Infinity)) {
        g.set(v, candidate);
        parent.set(v, u!);
        frontier.add(v);
      }
    }
  }
  return { cost: null, path: [] };
};

/** ゴールまでの本当の最小コスト（A*の推定コストの生成用。到達できない場所は 0）。 */
const trueDistancesTo = (graph: Graph, goal: string): ReadonlyMap<string, number> => {
  const distances = new Map<string, number>();
  for (const node of graph.keys()) {
    const { cost } = referenceSolution(graph, node, goal);
    distances.set(node, cost ?? 0);
  }
  return distances;
};

const testCase = (
  mode: WeightedSearchMode,
  id: string,
  label: string,
  visibility: WeightedProgramTest["visibility"],
  nodes: readonly string[],
  edges: readonly (readonly [string, string, number])[],
  start: string,
  goal: string,
  givenHeuristic?: Readonly<Record<string, number>>,
): WeightedProgramTest => {
  const graph = buildGraph(nodes, edges);
  const { cost, path } = referenceSolution(graph, start, goal);
  const heuristic = mode === "astar"
    ? givenHeuristic ?? Object.fromEntries(trueDistancesTo(graph, goal))
    : undefined;
  const inputText = [
    `${start} ${goal}`,
    ...edges.map(([a, b, w]) => `${a} ${b} ${w}`),
    ...(heuristic ? nodes.map(node => `${node} ${heuristic[node] ?? 0}`) : []),
  ].join("\n");
  return { id, label, visibility, inputText, start, goal, nodes: [...nodes], edges, cost, path, ...(heuristic ? { heuristic } : {}) };
};

const mainNodes = weightedNodes.map(node => node.id);
const mainEdges = weightedEdges.map(edge => [edge.from, edge.to, edge.weight] as const);
const transferNodes = ["S", "X", "Y", "T"] as const;
const transferEdges = [["S", "X", 8], ["S", "Y", 2], ["Y", "X", 2], ["X", "T", 3], ["Y", "T", 10]] as const;
const transferHeuristic = { S: 4, X: 2, Y: 3, T: 0 } as const;

const namedTests = (mode: WeightedSearchMode): readonly WeightedProgramTest[] => [
  testCase(mode, "D1", "基本（動きの説明のグラフ）", "display", mainNodes, mainEdges, "A", "F", mode === "astar" ? weightedHeuristic : undefined),
  testCase(mode, "D2", "応用（別のグラフ）", "display", transferNodes, transferEdges, "S", "T", mode === "astar" ? transferHeuristic : undefined),
  testCase(mode, "J1", "到達できない場合", "judgement", ["S", "T"], [], "S", "T"),
  testCase(mode, "J2", "開始点とゴールが同じ場合", "judgement", ["S"], [], "S", "S"),
  testCase(mode, "J3", "重みが0の辺と距離の再更新", "judgement", ["S", "A", "B", "T"], [["S", "A", 0], ["S", "B", 2], ["A", "B", 1], ["B", "T", 3]], "S", "T"),
  testCase(mode, "J4", "同じ最小コストの経路", "judgement", ["S", "A", "B", "T"], [["S", "A", 1], ["S", "B", 1], ["A", "T", 2], ["B", "T", 2]], "S", "T"),
  testCase(mode, "J5", "開始点とゴールを変更した場合", "judgement", mainNodes, mainEdges, "C", "D"),
];

/**
 * 自動チェック。種を固定した乱数でグラフを作り（毎回同じケースになり、
 * 結果が再現できる）、期待値は参照実装で求める。到達できないゴールや
 * コスト0の辺も自然に混ざる。A*の推定コストはゴールまでの本当の
 * 最小コスト（到達できない場所は0）で、許容性を満たす。
 */
const autoTests = (mode: WeightedSearchMode): readonly WeightedProgramTest[] => {
  let seed = 20261202;
  const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const cases: WeightedProgramTest[] = [];
  for (let index = 0; index < 24; index++) {
    const nodeCount = 2 + Math.floor(random() * 7);
    const nodes = Array.from({ length: nodeCount }, (_, i) => String.fromCharCode(65 + i));
    const edges: [string, string, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (random() < 0.35) edges.push([nodes[i], nodes[j], random() < 0.15 ? 0 : 1 + Math.floor(random() * 9)]);
      }
    }
    cases.push(testCase(mode, `A${index + 1}`, `自動チェック${index + 1}`, "judgement", nodes, edges, nodes[0], nodes[nodeCount - 1]));
  }
  return cases;
};

/** 期待する標準出力の全文（入口と問題タブの「出力の例」用）。 */
export const weightedExpectedOutputText = (test: WeightedProgramTest): string =>
  test.cost === null ? "-1" : `${test.cost}\n${test.path.join(" ")}`;

/** 入力テキストから図の材料を取り出す（A*の推定コスト行は図に使わない）。 */
export const weightedGraphFromInput = (inputText: string): {
  nodes: string[]; edges: [string, string, number][]; start: string; goal: string;
} => {
  const lines = inputText.split("\n").map(line => line.split(/\s+/u).filter(Boolean)).filter(parts => parts.length > 0);
  const [start = "A", goal = ""] = lines[0] ?? [];
  const edges = lines.slice(1).filter(parts => parts.length === 3).map(parts => [parts[0], parts[1], Number(parts[2])] as [string, string, number]);
  const nodeSet = new Set<string>([start, goal]);
  for (const [a, b] of edges) { nodeSet.add(a); nodeSet.add(b); }
  return { nodes: [...nodeSet].sort(), edges, start, goal };
};

const canonicalLine = (mode: WeightedSearchMode, id: string): string => {
  const line = weightedMaterials[mode].code.lines.find(line => line.id === id);
  if (!line) throw new Error(`Missing canonical line: ${mode}/${id}`);
  return line.text;
};
/** 正解コードは関数の中の行（インデント4つ分）なので、プログラムのトップレベル用に4つ外す。 */
const dedent = (text: string): string => text.replace(/^ {4}/u, "");
const bodyLine = (mode: WeightedSearchMode, id: string): string => dedent(canonicalLine(mode, id));
const placeholderLine = (mode: WeightedSearchMode, id: string, description: string): string => {
  const indent = /^ */u.exec(bodyLine(mode, id))?.[0] ?? "";
  return `${indent}raise NotImplementedError  # ここを書く：${description}`;
};
const placeholderGuide = "# 「ここを書く」の行が、まだ書けていない場所です。その行を消して、自分のコードを書いてください。";

/** 入力の受け取り（用意する行）。出発点・ゴール・通路を辞書にする。A*は推定コストも辞書にする。 */
const inputLines = (mode: WeightedSearchMode): string[] => mode === "astar" ? [
  "import sys",
  "",
  "lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]",
  "start, goal = lines[0]",
  "graph = {}",
  "h = {}",
  "for parts in lines[1:]:",
  "    if len(parts) == 3:",
  "        a, b, w = parts",
  "        graph.setdefault(a, []).append((b, int(w)))",
  "        graph.setdefault(b, []).append((a, int(w)))",
  "    else:",
  "        h[parts[0]] = int(parts[1])",
  "        graph.setdefault(parts[0], [])",
  "graph.setdefault(start, [])",
  "graph.setdefault(goal, [])",
] : [
  "import sys",
  "",
  "lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]",
  "start, goal = lines[0]",
  "graph = {}",
  "for a, b, w in lines[1:]:",
  "    graph.setdefault(a, []).append((b, int(w)))",
  "    graph.setdefault(b, []).append((a, int(w)))",
  "graph.setdefault(start, [])",
  "graph.setdefault(goal, [])",
];
/** 結果の入れ物の用意（用意する行）。ゴールに着いたら cost と path に入る。 */
const answerInitLines = ["cost = None", "path = []"];
/** ゴールに着いたときの締め（用意する行）。関数の return の代わりに、結果を入れてループを抜ける。 */
const goalCloseLines = ["        cost = distances[node]", "        break"];
/** 出力（用意する行）。到達できない場合は -1 だけを出す。 */
const outputLines = [
  "if cost is None:",
  "    print(-1)",
  "else:",
  "    print(cost)",
  "    print(*path)",
];

/** 本体の並び（フェーズ5の正解コードの行が正本）。return の2箇所だけプログラムの形に読み替える。 */
const bodyIds = [
  "init-distance", "init-parent", "init-frontier",
  "while-frontier", "select-min", "remove", "goal-check",
  "path-start", "path-loop", "reconstruct", "return-path",
  "for-neighbor", "candidate", "relax-condition",
  "update-distance", "update-parent", "add-frontier",
] as const;

/** 制御構造の目印（骨格用）。式そのものは渡さず、「ここに○○が入る」までで
 * 止める（2026-12-03 所有者レビュー E3 の横断適用：BFS・DFS・二分探索と
 * 同じ基準。条件式まで書くと答えを渡しすぎる）。対象は骨格だけで、
 * 穴埋めとお手本では制御構造も実コードのまま渡す。 */
const constructMarker = (indent: string, construct: string, description: string): string =>
  `${indent}# ここに ${construct} が入る：${description}`;

/** 骨格で目印に置き換える制御構造の行（行 ID → 構造と説明）。
 * while candidates のようなコンテナ名だけの条件や、for のような条件式を
 * 持たない行も、BFS・DFS の骨格と同じく目印にする。 */
const skeletonConstructs: ReadonlyMap<string, readonly [construct: string, description: string]> = new Map([
  ["while-frontier", ["while", "候補に場所が残っている間くり返す"]],
  ["goal-check", ["if", "選んだ場所がゴールだったときだけ、中の処理をする"]],
  ["path-loop", ["while", "経路の先頭が出発点になるまでくり返す"]],
  ["for-neighbor", ["for", "隣の場所とそのコストを1つずつ取り出す"]],
  ["relax-condition", ["if", "候補の距離が、記録されている距離より小さいときだけ、中の処理をする"]],
]);
const constructMarkerLine = (mode: WeightedSearchMode, id: string): string => {
  const indent = /^ */u.exec(bodyLine(mode, id))?.[0] ?? "";
  const [construct, description] = skeletonConstructs.get(id)!;
  return constructMarker(indent, construct, description);
};

const bodyLines = (mode: WeightedSearchMode, placeholders: ReadonlyMap<string, string>, useConstructMarkers = false): string[] => {
  const lines: string[] = [];
  for (const id of bodyIds) {
    if (id === "return-path") { lines.push(...goalCloseLines); continue; }
    if (placeholders.has(id)) { lines.push(placeholderLine(mode, id, placeholders.get(id)!)); continue; }
    if (useConstructMarkers && skeletonConstructs.has(id)) { lines.push(constructMarkerLine(mode, id)); continue; }
    lines.push(bodyLine(mode, id));
    if (id === "init-frontier") lines.push(...answerInitLines);
  }
  return lines;
};

const skeletonPlaceholders = (mode: WeightedSearchMode): ReadonlyMap<string, string> => new Map([
  ["select-min", mode === "astar" ? "移動コストと推定コストの合計が最小の候補を選ぶ" : "移動コストが最小の候補を選ぶ"],
  ["candidate", "今の場所までの距離に、通路のコストを足した候補を計算する"],
  ["update-distance", "移動コストを新しい値で更新する"],
  ["update-parent", "前の場所 parent を今の場所で更新する"],
  ["add-frontier", "隣の場所を候補に加える"],
  ["reconstruct", "先頭の場所の parent を、経路の先頭に足す"],
]);
const fillInPlaceholders = (mode: WeightedSearchMode): ReadonlyMap<string, string> => new Map([
  ["select-min", mode === "astar" ? "移動コストと推定コストの合計が最小の候補を選ぶ" : "移動コストが最小の候補を選ぶ"],
  ["update-distance", "移動コストを新しい値で更新する"],
  ["update-parent", "前の場所 parent を今の場所で更新する"],
]);

/** 自由実装の初期コード。入力の受け取り（graph を組み立てるところまで）は
 * 用意し、探索本体と出力は自分で書く（2026-12-03 所有者レビュー E4 の
 * 横断適用：BFS・DFS・二分探索と同じく、コメントだけではヒントが
 * 無さ過ぎるため土台は渡す）。 */
const fullTemplate = (mode: WeightedSearchMode): string => [
  ...inputLines(mode),
  "",
  mode === "astar"
    ? "# ここを書く：A*探索で出発点から目的地までの最小コストと経路を求める"
    : "# ここを書く：ダイクストラ法で出発点から目的地までの最小コストと経路を求める",
  "# 出力は2行：1行目に最小コスト、2行目に経路（出発点からゴールまで、場所をたどる順に半角スペース区切り）。到達できない場合は、1行目に -1 だけを出力する",
].join("\n") + "\n";

const templates = (mode: WeightedSearchMode): Readonly<Record<ImplementationInputLevel, string>> => ({
  full: fullTemplate(mode),
  skeleton: [...inputLines(mode), "", placeholderGuide, ...bodyLines(mode, skeletonPlaceholders(mode), true), ...outputLines].join("\n"),
  "fill-in": [...inputLines(mode), "", placeholderGuide, ...bodyLines(mode, fillInPlaceholders(mode)), ...outputLines].join("\n"),
});

/** お手本のプログラム（フェーズ5までの正解コードを、プログラムの形に組み直したもの）。 */
export const weightedExampleProgram = (mode: WeightedSearchMode): string =>
  [...inputLines(mode), "", ...bodyLines(mode, new Map()), ...outputLines].join("\n");

export const weightedAutoTests = (mode: WeightedSearchMode): readonly WeightedProgramTest[] => autoTests(mode);

const parsonsQuestion = (mode: WeightedSearchMode) => {
  const question = weightedMaterials[mode].consolidation.questions.find(question => question.kind === "parsons");
  if (!question || question.kind !== "parsons") throw new Error("Phase 6 Parsons question is required");
  return question;
};

const skeletonLineIds = ["while-frontier", "for-neighbor", "relax-condition"] as const;

const modeText = {
  dijkstra: {
    sectionLabel: "ダイクストラ法の自分で実装",
    caption: "目的地までの最小コストと経路を求めるプログラムを完成させて、ミッションを達成しましょう。",
    mission: {
      title: "配送ロボットの省エネルギー経路",
      successCondition: "最小の移動コストで目的地に到達できたとき達成",
    },
    statement: {
      title: "目的地までの最小コストと経路を求めるプログラム",
      lead: "配送ロボットを目的地へ送ります。通路ごとに消費エネルギーが違うため、通る道の本数ではなく、コストの合計が最小になる経路を選ばなければなりません。出発点とゴール、通路とそのコストを受け取って、最小コストとその経路を求めるプログラムを作りましょう。",
      inputFormat: "入力の1行目は出発点とゴールです。2行目以降は、通路の両端の場所とそのコストが「A B 2」のように半角スペース区切りで並びます。通路は両方向にたどれるものとします。",
    },
    selectDescription: "移動コストが最小の候補を選ぶ",
    priorityWords: "距離が最小の候補",
    celebrationText: "目的地までの最小コストと経路を求めるプログラムが完成しました",
    closing: "ダイクストラ法のプログラムを完成させ、基本ケースと境界ケースのすべてのテストを通過しました。この単元の学習は完了です。",
  },
  astar: {
    sectionLabel: "A*探索の自分で実装",
    caption: "推定コストを使って、目的地までの最小コストと経路を求めるプログラムを完成させて、ミッションを達成しましょう。",
    mission: {
      title: "救助ドローンの緊急ルート",
      successCondition: "最小の移動コストで目的地に到達できたとき達成",
    },
    statement: {
      title: "推定コストを使って最小コストの経路を求めるプログラム",
      lead: "救助ドローンを救助地点へ送ります。各場所からは、ゴールまでの移動時間の見積もり（推定コスト）が分かっています。推定コストを使って調べる場所を絞りながら、出発点とゴール、通路とそのコストを受け取って、最小コストとその経路を求めるプログラムを作りましょう。",
      inputFormat: "入力の1行目は出発点とゴールです。2行目以降には、通路の両端の場所とそのコスト（「A B 2」の3つ並び）と、各場所の推定コスト（「A 6」の2つ並び）が混ざって並びます。通路は両方向にたどれるものとします。",
    },
    selectDescription: "距離 g と推定コスト h の合計が最小の候補を選ぶ",
    priorityWords: "距離と推定コストの合計が最小の候補",
    celebrationText: "推定コストを使って、目的地までの最小コストと経路を求めるプログラムが完成しました",
    closing: "A*探索のプログラムを完成させ、基本ケースと境界ケースのすべてのテストを通過しました。この単元の学習は完了です。",
  },
} as const;

export const weightedImplementationContent = (mode: WeightedSearchMode) => {
  const text = modeText[mode];
  return {
    version: 2, id: `${mode}-implementation`, phase: 7, mode,
    caption: text.caption,
    template: templates(mode).full,
    templates: templates(mode),
    mission: text.mission,
    statement: {
      tabLabel: "問題",
      title: text.statement.title,
      lead: text.statement.lead,
      inputLabel: "入力",
      inputFormat: text.statement.inputFormat,
      outputLabel: "出力",
      outputFormat: "1行目に最小コストを出力してください。2行目に、出発点からゴールまでの経路の場所を、たどる順に半角スペース区切りで出力してください。到達できない場合は、1行目に -1 だけを出力してください。",
      constraintsLabel: "条件",
      constraints: [
        "場所はアルファベットの大文字1文字で表されます。",
        "コストは0以上の整数です。",
        "同じ通路が重複して現れることはありません。",
        "最小コストの経路が複数ある場合は、どれを出力してもかまいません。",
        ...(mode === "astar" ? ["推定コストは、その場所からゴールまでの実際の最小コスト以下になるように与えられます。"] : []),
        "書き方は自由です。関数を使っても、使わなくてもかまいません。",
      ],
      exampleInputLabel: "入力の例",
      exampleOutputLabel: "出力の例",
    },
    tests: namedTests(mode),
    freeForm: {
      modeFree: "自由に書く",
      bridgeLabel: "実装の橋渡し",
      bridgeButton: "型を使う（橋渡し）",
      bridgeChangeButton: "型を変える",
      bridgeBackButton: "自由に書くに戻る",
      bridgeDialogTitle: "実装の橋渡し（任意フェーズ 6.5）",
      bridgeDialogLead: "型を使うと、入力の受け取りや出力、コードの骨格が用意された状態から書けます。型のコードは、今のコードとは別の下書きに残ります。",
      bridgeUseButton: "この型で書く",
      bannerText: "詰まってきたら、型（橋渡し）を使って書くこともできます。",
      bannerDismiss: "閉じる",
      exampleButton: "お手本を見る",
      exampleTitle: "お手本（考え方の確認用）",
      exampleNote: "お手本は、フェーズ6までで学んだ考え方をプログラムの形にしたものです。写すためではなく、考え方を確認するために見ましょう。",
      autoLabel: "いろいろなグラフ（自動チェック）",
      autoShortLabel: "自動チェック",
      autoCaptionNone: "場所の数やつながり方、コストの違うグラフで自動的に確認します。内容は非公開です。",
      autoCaptionPassed: "{total} 件すべて、期待どおりのコストと経路になりました。",
      autoCaptionFailed: "{total} 件中 {passed} 件が期待どおりでした。到達できない場合や、コストが0の通路のあるグラフで確かめてみましょう。",
    },
    hints: {
      labels: ["ヒント1：使う部品を見る", "ヒント2：処理の流れを見る", "ヒント3：条件とループの骨格を見る", "ヒント4：並び替えで確認する"],
      descriptions: ["使える変数やコードの部品を確認する", "どのような順序で処理するかを確認する", "コードの構造を確認する", "コードを並べ替えながら復習する"],
      compactLabels: ["ヒント1", "ヒント2", "ヒント3", "ヒント4"],
      variables: [
        { name: "start", description: "出発点の場所" },
        { name: "goal", description: "目的地の場所" },
        { name: "graph", description: "場所のつながり（場所から、（隣の場所, コスト）のリストへの辞書）" },
        ...(mode === "astar" ? [{ name: "h", description: "ゴールまでの推定コスト（場所から推定コストへの辞書）" }] : []),
        { name: "distances", description: "出発点からの最小コスト（場所からコストへの辞書）" },
        { name: "parent", description: "その場所へ来た直前の場所" },
        { name: "candidates", description: "次に調べる候補の場所の集まり" },
      ],
      tokens: mode === "astar" ? [
        "sys.stdin.read()", "int(w)", "distances = {start: 0}", "candidates = {start}",
        "min(candidates, key=lambda n: (distances[n] + h[n], n))", "candidates.remove(node)",
        "new_distance = distances[node] + weight", "new_distance < distances.get(neighbor, float('inf'))",
        "distances[neighbor] = new_distance", "parent[neighbor] = node", "candidates.add(neighbor)",
        "path.insert(0, parent[path[0]])", "print(cost)", "print(*path)",
      ] : [
        "sys.stdin.read()", "int(w)", "distances = {start: 0}", "candidates = {start}",
        "min(candidates, key=lambda n: (distances[n], n))", "candidates.remove(node)",
        "new_distance = distances[node] + weight", "new_distance < distances.get(neighbor, float('inf'))",
        "distances[neighbor] = new_distance", "parent[neighbor] = node", "candidates.add(neighbor)",
        "path.insert(0, parent[path[0]])", "print(cost)", "print(*path)",
      ],
      tokenInstruction: "トークンを選ぶと、カーソル位置に挿入します。",
      tokenGroupLabel: "使う部品のトークン",
      flow: [
        "出発点を候補に入れ、距離を0と記録する",
        `${text.priorityWords}を選び、ゴールに着いたら経路を復元する`,
        "隣の場所について、今の場所経由のコストが今の記録より小さければ、距離と前の場所を更新して候補に加える",
      ],
      loopLabel: "候補が空になるまでくり返し",
      skeletonLineIds,
      skeletonLines: skeletonLineIds.map(id => {
        const line = weightedMaterials[mode].code.lines.find(line => line.id === id);
        if (!line) throw new Error("Missing skeleton line");
        return line;
      }),
      parsonsQuestion: parsonsQuestion(mode),
      closeLabel: "ヒントを閉じる",
      groupLabel: "段階式ヒント",
    },
    display: {
      listLabel: "テスト結果一覧", errorLabel: "直近の実行結果",
      inputLabel: "入力",
      expectedLabel: "期待するコストと経路", actualLabel: "実際のコストと経路", noOutput: "—",
      costLabel: "コスト",
      statuses: { passed: { icon: "✓", label: "通過" }, failed: { icon: "×", label: "不一致" }, unexecuted: { icon: "○", label: "未実行" },
        errorSyntax: { icon: "!", label: "実行不可" }, errorRuntime: { icon: "!", label: "実行エラー" }, errorTimeout: { icon: "!", label: "タイムアウト" } },
      messages: {
        syntax: "文法エラーのため実行できていないテストがあります。",
        runtime: "実行時エラーが起きているテストがあります。",
        timeout: "実行が終わらないテストがあります（無限ループの可能性があります）。",
        mismatch: "実行はできていますが、結果が期待と違うテストがあります。",
      },
      guidance: {
        syntax: "括弧の対応や、式が途中で終わっていないか確認してみましょう。",
        runtime: "エラーの起きた行で、変数の値がどうなっているか確認してみましょう。",
        timeout: "繰り返しが終わる条件を確認してみましょう。",
      },
      exceptionMessages: {
        NameError: { title: "変数『{name}』が定義されていません", titleNoName: "変数が定義されていません", guidance: "使う前に、その変数へ値を代入しているか確認してみましょう。" },
        IndexError: { title: "リストの範囲外の場所を参照しています", guidance: "リストの長さと、参照している位置（番号）を確認してみましょう。" },
        TypeError: { title: "値の種類が合わず、処理できませんでした", guidance: "その行で使っている値が、期待される種類（数やリストなど）になっているか確認してみましょう。" },
        ZeroDivisionError: { title: "0で割り算をしています", guidance: "割る数が0になっていないか確認してみましょう。" },
        ValueError: { title: "値が処理できる形になっていません", guidance: "その行で渡している値を確認してみましょう。" },
      } as Readonly<Record<string, { title: string; titleNoName?: string; guidance: string }>>,
      notExecuted: "テストはまだ実行されていません",
      notJudged: "テスト結果を判定できませんでした",
      lineNote: "（{line}行目付近）",
      format: {
        empty: "出力がありませんでした。1行目に最小コスト、2行目に経路を出力してください。",
        cost: "1行目が数値ではありません。1行目には最小コスト（到達できない場合は -1）を出力してください。",
        path: "経路の形が正しくありません。到達できる場合は2行目に経路を出力し、到達できない場合は1行目の -1 だけを出力してください。",
      },
    },
    status: {
      loading: "Python実行環境を読み込み中です。", ready: "実行できます。", running: "テストを実行中です（{current}/{total}件目）",
      timeoutNotice: "各テストの実行は最大15秒です。タイムアウト後も残りのテストを続けます。",
      unavailable: "Python実行環境を読み込めませんでした。再読込して試してください。",
      editorLoading: "コードエディタを読み込み中です。",
    },
    controls: { run: "テストを実行する", reload: "実行環境を再読込" },
    result: {
      runsLabel: "テスト実行回数：{count}回", hintLabel: "ヒントレベル{level}：{count}回",
      title: "最短経路マスター！",
      celebrationHeading: "ミッション達成！",
      celebrationText: text.celebrationText,
      finalButton: "単元の結果を見る",
      closing: text.closing,
    },
    sectionLabel: text.sectionLabel,
  };
};

export type WeightedImplementationContent = ReturnType<typeof weightedImplementationContent>;
