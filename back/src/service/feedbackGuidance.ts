/**
 * Phase objectives, feedback-level policy and explanation prompts
 * (2026-12-04, owner instruction; draft: docs/feedback-phase-objectives-draft-2026-12-04.md).
 *
 * Feedback-only definitions: never shown as learning content. The prompts are
 * asked by Aldo before the feedback of phases 3 / 5 / 6 is generated; every
 * prompt of the scene is asked (no selection by correctness) and each can be
 * answered, marked "分からない", or deferred any number of times. The unit-end
 * feedback asks nothing and reads the implementation record instead
 * (code, tests, hints, start mode, Aldo consultations).
 *
 * Common to every experiment condition: nothing here depends on HEXAD.
 */
export const FEEDBACK_GUIDANCE_VERSION = "feedback-guidance-2026-12-04-v1";
export const EXPLANATION_MAX_CHARS = 150;

export type FeedbackLevel = "FT" | "FP" | "FR";
export type SceneKind = "check" | "code-check" | "consolidation" | "unit";

/** Level policy per scene (same for every unit). */
export const SCENE_LEVEL_POLICY: Readonly<Record<SceneKind, { primary: FeedbackLevel; secondary: FeedbackLevel; rationale: string }>> = {
  check: {
    primary: "FT", secondary: "FP",
    rationale: "手順を初めて自分でたどる段階。どの一手を取り違えたかを特定し（FT）、それを規則に結びつける（FP）。学び方の調整（FR）には、まだ規則が身についていない。",
  },
  "code-check": {
    primary: "FP", secondary: "FT",
    rationale: "誤りの中心は、動きとコードの行の対応という考え方にある（FP）。どの空欄かの指摘（FT）はその補助。",
  },
  consolidation: {
    primary: "FP", secondary: "FR",
    rationale: "新しい場面へ同じ手順を当てはめる段階（FP）。次の自力実装に向けて、小さな例で自分の考えを確かめる方法を促す（FR）。",
  },
  unit: {
    primary: "FR", secondary: "FP",
    rationale: "書き始め方の選び方、ヒント・実行・テスト・アルドへの相談の使い方など、取り組み方を振り返る段階（FR）。つまずいた処理の考え方（FP）を補う。",
  },
};

type UnitGuidance = { prefix: string; objectives: Readonly<Record<SceneKind, string>> };

export const UNIT_GUIDANCE: Readonly<Record<string, UnitGuidance>> = {
  "course-algorithm-breadth-first-search-v1": {
    prefix: "bfs",
    objectives: {
      check: "図の上で、キューから取り出す順、キューへの入れ方、すでに見つけた場所を入れ直さないこと、距離の決まり方を、1手ずつたどれる。",
      "code-check": "キューへの追加・取り出し、繰り返しの条件、見つけ済みの確認、距離の記録が、コードのどの行に当たるかを説明できる。",
      consolidation: "出発点が変わる、つながっていない場所がある、隣がない、などの場面でも同じ手順を当てはめ、コード全体を実行の順に組み立てられる。",
      unit: "幅優先探索を自分で書き、テストで確かめて直せる。",
    },
  },
  "course-algorithm-depth-first-search-v1": {
    prefix: "dfs",
    objectives: {
      check: "図の上で、スタックから取り出す順、スタックへの入れ方、見つけ済みの場所を入れ直さないこと、行き止まりの後にどこへ戻るかを、1手ずつたどれる。",
      "code-check": "スタックへの追加・取り出し、隣を逆順に入れる理由、見つけ済みの記録、訪問順の記録が、コードのどの行に当たるかを説明できる。",
      consolidation: "出発点が変わる、つながっていない場所がある、隣がない、などの場面でも同じ手順を当てはめ、コード全体を実行の順に組み立てられる。",
      unit: "深さ優先探索を自分で書き、テストで確かめて直せる。",
    },
  },
  "course-algorithm-dijkstra-v1": {
    prefix: "dijkstra",
    objectives: {
      check: "図の上で、候補の中から次に選ぶ場所（コストが最小の場所）と、隣のコストを記録・更新する値を、1手ずつ求められる。",
      "code-check": "最小の候補を選ぶ行、コストを更新する条件と記録、直前の場所の記録、ゴールでの終了が、コードのどの行に当たるかを説明できる。",
      consolidation: "別のグラフでも最小コストを求められ、辺のコストに必要な条件と、ゴールに届かないときの判断を説明でき、コード全体を実行の順に組み立てられる。",
      unit: "ダイクストラ法を自分で書き、テストで確かめて直せる。",
    },
  },
  "course-algorithm-astar-v1": {
    prefix: "astar",
    objectives: {
      check: "図の上で、合計f（移動コスト＋推定コストh）が最小の候補を次に選び、隣の移動コストを記録・更新する値を、1手ずつ求められる。",
      "code-check": "合計fで候補を選ぶ行、移動コストの更新条件と記録、直前の場所の記録、ゴールでの終了が、コードのどの行に当たるかを説明できる。",
      consolidation: "hがすべて0の場合など条件の違う場面でも選び方を説明でき、別のグラフで最小コストを求め、ゴールに届かないときを判断し、コード全体を実行の順に組み立てられる。",
      unit: "A*探索を自分で書き、テストで確かめて直せる。",
    },
  },
};

export type ExplanationPrompt = {
  id: string;
  courseId: string;
  phaseKey: string;
  conceptId: string;
  central: boolean;
  /** Aldo's question, in Aldo's voice (shown to the learner). */
  prompt: string;
  /** What a complete explanation contains (never shown; for the analyst). */
  keyPoints: readonly string[];
};

const BFS = "course-algorithm-breadth-first-search-v1";
const DFS = "course-algorithm-depth-first-search-v1";
const DIJKSTRA = "course-algorithm-dijkstra-v1";
const ASTAR = "course-algorithm-astar-v1";

const p = (courseId: string, phaseKey: string, n: number, conceptId: string, central: boolean, prompt: string, keyPoints: string[]): ExplanationPrompt =>
  ({ id: `${phaseKey}:explain-${n}`, courseId, phaseKey, conceptId, central, prompt, keyPoints });

export const EXPLANATION_PROMPTS: readonly ExplanationPrompt[] = [
  // ---- BFS ----
  p(BFS, "bfs-check", 1, "bfs:order", true,
    "キューから取り出す順番って、どうやって決まってたかな？ その順番だと、場所はどんな順で調べられることになる？",
    ["先に入れた場所から先に取り出す", "出発点から近い場所から順に調べることになる"]),
  p(BFS, "bfs-check", 2, "bfs:discovered", false,
    "一度キューに入れた場所を、もう一度は入れなかったよね。どうしてだと思う？",
    ["同じ場所を何度も調べないため", "最初に見つけたときの距離が最も近い距離だから"]),
  p(BFS, "bfs-check", 3, "bfs:distance", false,
    "新しく見つけた場所の距離は、どうやって決まってたかな？",
    ["今調べている場所の距離に1を足す"]),
  p(BFS, "bfs-code-check", 1, "bfs:queue", true,
    "`queue.popleft()` と `queue.append(neighbor)` は、図のどの動きに当たるかな？",
    ["popleft は先頭（先に入れた場所）を取り出す動き", "append は見つけた場所を末尾に加える動き"]),
  p(BFS, "bfs-code-check", 2, "bfs:discovered", false,
    "`if neighbor not in distances:` は、何を確かめてるんだろう？",
    ["その場所がまだ見つかっていない（距離が決まっていない）こと", "見つけ済みなら入れ直さない"]),
  p(BFS, "bfs-code-check", 3, "bfs:distance", false,
    "`distances[neighbor] = distances[node] + 1` は、図のどの動きに当たるかな？",
    ["今の場所の距離＋1を、見つけた隣の距離として記録する"]),
  p(BFS, "bfs-consolidation", 1, "bfs:order", true,
    "出発点を別の場所に変えたら、取り出す順番はどう変わるかな？ コードのどこを見るとそう言える？",
    ["新しい出発点から近い順に変わる", "最初にキューと distances に入るのが start だから"]),
  p(BFS, "bfs-consolidation", 2, "bfs:unreachable", false,
    "出発点からつながっていない場所は、結果の distances にどう表れるかな？ それはどうして？",
    ["distances に入らない（距離が記録されない）", "どの場所の隣としても見つからず、キューに入らないから"]),
  p(BFS, "bfs-consolidation", 3, "bfs:discovered", false,
    "調べている途中で、出発点が隣として見つかったら、何が起きるかな？",
    ["何も変わらない（距離0のまま）", "出発点はすでに distances にあるので、if の条件が成り立たない"]),
  p(BFS, "bfs-consolidation", 4, "bfs:flow", false,
    "出発点をキューと distances に入れる行が、`while queue:` より前にあるのはどうしてかな？",
    ["繰り返しの前に、最初に調べる場所を用意しておく必要がある", "キューが空のままだと、繰り返しが一度も始まらない"]),
  // ---- DFS ----
  p(DFS, "dfs-check", 1, "dfs:order", true,
    "スタックから取り出す順番って、どうやって決まってたかな？ その順番だと、場所はどんな順で調べられることになる？",
    ["最後に入れた場所から先に取り出す", "1つの道をできるだけ奥まで進んでから、別の道に移る"]),
  p(DFS, "dfs-check", 2, "dfs:dead-end", false,
    "行き止まりの場所を調べ終えたら、次はどこを調べてたかな？ それはどうして？",
    ["スタックに残っている場所のうち、最後に入れた場所", "その場所が、直前に分かれた道の続きに当たるから"]),
  p(DFS, "dfs-check", 3, "dfs:discovered", false,
    "一度スタックに入れた場所を、もう一度は入れなかったよね。どうしてだと思う？",
    ["同じ場所を何度も調べないため", "入れた時点で見つけ済みとして記録しているから"]),
  p(DFS, "dfs-code-check", 1, "dfs:stack", true,
    "`stack.pop()` と `stack.append(neighbor)` は、図のどの動きに当たるかな？",
    ["pop は最後に入れた場所を取り出す動き", "append は見つけた場所を上に積む動き"]),
  p(DFS, "dfs-code-check", 2, "dfs:stack", false,
    "隣を `reversed(...)` で逆の順に入れてるのは、どうしてだと思う？",
    ["最後に入れたものが先に出るので、逆順に入れると、もとの並びの先頭の隣から先に調べられる"]),
  p(DFS, "dfs-code-check", 3, "dfs:discovered", false,
    "`visited.add(neighbor)` を、取り出すときじゃなくてスタックに入れるときにやってるのは、どうしてかな？",
    ["同じ場所を重ねてスタックに入れないため"]),
  p(DFS, "dfs-consolidation", 1, "dfs:order", true,
    "出発点を別の場所に変えたら、訪れる順番はどう変わるかな？ コードのどこを見るとそう言える？",
    ["新しい出発点から、奥へ進む順に変わる", "最初にスタックと visited に入るのが start だから"]),
  p(DFS, "dfs-consolidation", 2, "dfs:unreachable", false,
    "出発点からつながっていない場所は、結果の訪問順にどう表れるかな？ それはどうして？",
    ["訪問順に入らない", "どの場所の隣としても見つからず、スタックに入らないから"]),
  p(DFS, "dfs-consolidation", 3, "dfs:discovered", false,
    "調べている途中で、出発点が隣として見つかったら、何が起きるかな？",
    ["何も変わらない（もう一度は入れない）", "出発点は最初から visited にあるので、if の条件が成り立たない"]),
  p(DFS, "dfs-consolidation", 4, "dfs:flow", false,
    "`order.append(node)` が `stack.pop()` のすぐ後にあるのは、どうしてかな？",
    ["訪問順は、取り出して調べた順に記録するため", "入れた順ではなく、取り出した順が訪問の順になる"]),
  // ---- Dijkstra ----
  p(DIJKSTRA, "dijkstra-check", 1, "dijkstra:priority", true,
    "候補の中から次に調べる場所って、どうやって選んでたかな？ それはどうしてだと思う？",
    ["出発点からのコストが最も小さい候補を選ぶ", "その場所のコストは、それ以上小さくならないと確定できるから"]),
  p(DIJKSTRA, "dijkstra-check", 2, "dijkstra:relaxation", false,
    "隣の場所のコストを書き換えるのは、どんなときだったかな？",
    ["今の場所のコスト＋辺のコストが、記録済みのコストより小さいとき", "まだ記録がなければ、そのまま記録する"]),
  p(DIJKSTRA, "dijkstra-code-check", 1, "dijkstra:relaxation", true,
    "`if new_distance < distances.get(neighbor, float('inf')):` は、何を確かめてるんだろう？",
    ["新しい道のコストが、今までの記録より小さいか", "記録がない場所は無限大として扱い、必ず記録される"]),
  p(DIJKSTRA, "dijkstra-code-check", 2, "dijkstra:priority", false,
    "`min(candidates, key=lambda n: (distances[n], n))` は、図のどの動きに当たるかな？",
    ["候補の中から、コストが最小の場所を選ぶ動き"]),
  p(DIJKSTRA, "dijkstra-code-check", 3, "dijkstra:path", false,
    "`parent[neighbor] = node` は、何のために記録してるのかな？",
    ["どこから来たか（直前の場所）を残し、ゴールからたどって経路を復元するため"]),
  p(DIJKSTRA, "dijkstra-consolidation", 1, "dijkstra:priority", true,
    "ダイクストラ法で最短を保証するには、辺のコストにどんな条件が必要かな？ それはどうして？",
    ["コストが負でないこと", "負の辺があると、選んで確定した場所に、あとからより小さいコストで着けてしまうから"]),
  p(DIJKSTRA, "dijkstra-consolidation", 2, "dijkstra:path", false,
    "ゴールを選べないまま候補が空になったら、どう判断するかな？ コードのどこで分かる？",
    ["ゴールには到達できない", "while を抜けて return (None, []) に進む"]),
  p(DIJKSTRA, "dijkstra-consolidation", 3, "dijkstra:relaxation", false,
    "別の場所を経由したら、記録済みのコストより安く着けるとき、何が起きるかな？",
    ["コストを安い方に更新する", "直前の場所（parent）も経由した場所に書き換える"]),
  p(DIJKSTRA, "dijkstra-consolidation", 4, "dijkstra:flow", false,
    "候補を選ぶ行のすぐ後で、その場所を候補から取り除いてるのは、どうしてかな？",
    ["選んだ場所のコストは確定したので、もう一度選ぶ必要がない", "取り除かないと、同じ場所を何度も選んでしまう"]),
  // ---- A* (never refers to Dijkstra: the unit order is free) ----
  p(ASTAR, "astar-check", 1, "astar:priority", true,
    "候補の中から次に調べる場所って、どうやって選んでたかな？ hは何を表してるんだっけ？",
    ["移動コストとhを足した合計fが最小の候補を選ぶ", "hはその場所からゴールまでの推定コスト"]),
  p(ASTAR, "astar-check", 2, "astar:relaxation", false,
    "隣の場所に記録する移動コストは、どうやって決まってたかな？ hは足してた？",
    ["今の場所の移動コスト＋辺のコスト", "記録する移動コストにhは足さない（hは選ぶときだけ使う）"]),
  p(ASTAR, "astar-code-check", 1, "astar:priority", true,
    "`key=lambda n: (distances[n] + h[n], n)` は、何を基準に候補を選んでるかな？ hを足すと、どんな場所が先に選ばれやすくなる？",
    ["移動コストと推定コストhを足した合計fが最小の候補を選ぶ", "ゴールに近そうな場所が先に選ばれやすくなる"]),
  p(ASTAR, "astar-code-check", 2, "astar:relaxation", false,
    "`distances[neighbor] = new_distance` で記録する値に、hが入ってないのはどうしてかな？",
    ["distances は出発点からの実際の移動コストを記録するため", "hは推定で、選ぶ順番を決めるだけ"]),
  p(ASTAR, "astar-code-check", 3, "astar:path", false,
    "ゴールかどうかを、見つけたときじゃなくて選んだときに確かめてるのは、どうしてかな？",
    ["選んだ時点で、その場所への移動コストが確定しているから"]),
  p(ASTAR, "astar-consolidation", 1, "astar:priority", true,
    "もし全部の場所でhが0だったら、候補はどんな順番で選ばれるかな？ それはどうして？",
    ["移動コスト（distances）の小さい順", "合計fが移動コストと等しくなるから"]),
  p(ASTAR, "astar-consolidation", 2, "astar:path", false,
    "ゴールを選べないまま候補が空になったら、どう判断するかな？ コードのどこで分かる？",
    ["ゴールには到達できない", "while を抜けて return (None, []) に進む"]),
  p(ASTAR, "astar-consolidation", 3, "astar:relaxation", false,
    "別の場所を経由したら、記録済みの移動コストより安く着けるとき、何が起きるかな？",
    ["移動コストを安い方に更新する", "直前の場所（parent）も書き換える"]),
  p(ASTAR, "astar-consolidation", 4, "astar:flow", false,
    "候補を選ぶ行のすぐ後で、その場所を候補から取り除いてるのは、どうしてかな？",
    ["選んだ場所は調べ終えるので、もう一度選ぶ必要がない", "取り除かないと、同じ場所を何度も選んでしまう"]),
];

const EXPLANATION_SCENES: readonly SceneKind[] = ["check", "code-check", "consolidation"];

/** "bfs-code-check" -> "code-check"; null for phases without feedback guidance. */
export function sceneKindOf(courseId: string, phaseKey: string | null): SceneKind | null {
  const unit = UNIT_GUIDANCE[courseId];
  if (!unit) return null;
  if (phaseKey === null) return "unit";
  const suffix = phaseKey.startsWith(unit.prefix + "-") ? phaseKey.slice(unit.prefix.length + 1) : null;
  return suffix === "check" || suffix === "code-check" || suffix === "consolidation" ? suffix : null;
}

/** Objective and level policy for one feedback scene (phaseKey null = unit end). */
export function sceneGuidance(courseId: string, phaseKey: string | null) {
  const scene = sceneKindOf(courseId, phaseKey);
  if (!scene) return null;
  const policy = SCENE_LEVEL_POLICY[scene];
  return {
    version: FEEDBACK_GUIDANCE_VERSION,
    objective: UNIT_GUIDANCE[courseId].objectives[scene],
    allowedLevels: { primary: policy.primary, secondary: policy.secondary },
    levelRationale: policy.rationale,
  };
}

/** Feedback scenes of a unit, in learning order (the unit end last). */
const ROUTE_SCENES: readonly SceneKind[] = ["check", "code-check", "consolidation", "unit"];

/**
 * The unit's final objective and the feedback scenes still ahead of the
 * current one (2026-12-04, owner instruction: show how far the unit goal is).
 * Only for phase scenes: the unit end is itself the unit objective, so it
 * gets null. phaseKey null in remainingScenes means the unit end.
 */
export function unitRoute(courseId: string, phaseKey: string | null) {
  const scene = sceneKindOf(courseId, phaseKey);
  if (!scene || scene === "unit") return null;
  const unit = UNIT_GUIDANCE[courseId];
  return {
    objective: unit.objectives.unit,
    remainingScenes: ROUTE_SCENES.slice(ROUTE_SCENES.indexOf(scene) + 1).map(next => ({
      phaseKey: next === "unit" ? null : `${unit.prefix}-${next}`,
      objective: unit.objectives[next],
    })),
  };
}

export const explanationPromptsFor = (courseId: string, phaseKey: string) =>
  EXPLANATION_PROMPTS.filter(prompt => prompt.courseId === courseId && prompt.phaseKey === phaseKey);

/** Phase keys with explanation prompts, in learning order. */
export function explanationPhaseOrder(courseId: string): string[] {
  const unit = UNIT_GUIDANCE[courseId];
  return unit ? EXPLANATION_SCENES.map(scene => `${unit.prefix}-${scene}`) : [];
}

export const explanationPromptById = (id: string) => EXPLANATION_PROMPTS.find(prompt => prompt.id === id) ?? null;
