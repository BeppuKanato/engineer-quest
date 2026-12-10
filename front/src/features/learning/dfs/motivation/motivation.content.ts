import { defineLearningContent } from "../../player/content.types";
import { dfsGraph, dfsMaze } from "../../graphs/dfsGraph";
import { validateDfsMotivationCanvas, type DfsMotivationCanvasState, type DfsMotivationContent } from "./motivation.types";

/**
 * 基準データ§3。座標・格子はBFSと共通、辺はE–Fを除いたDFS専用グラフ（graphs/dfsGraph.ts、2026-12-08）。
 * 実際に歩く道筋。Fで行き止まりになり、F→D→Bと戻ってから、Bで残っていたEへ進む。
 */
export const dfsMotivationRoute = ["A", "B", "D", "F", "D", "B", "E", "C"] as const;
/** 初めて訪れた順（訪問順）。戻る途中で通る場所は数えない。 */
export const dfsMotivationWalk = ["A", "B", "D", "F", "E", "C"] as const;
const initial: DfsMotivationCanvasState["state"] = {
  current: "A", trail: ["A"], movement: ["A"], visited: ["A"], showNames: false,
  treasureVisible: true, preview: false, returnTrail: false, annotations: false, removedEdges: false, exit: false,
};
/** 宝は2つ。Fは道の奥の行き止まり、Cは最後に訪れる場所（基準データ§3、2026-11-28改訂）。 */
const treasures = ["F", "C"] as const;
function scene(view: DfsMotivationCanvasState["data"]["view"] = "maze", state: Partial<DfsMotivationCanvasState["state"]> = {},
  highlights: DfsMotivationCanvasState["highlights"] = []): DfsMotivationCanvasState {
  return { data: { kind: "dfs-motivation", view, graph: dfsGraph, maze: dfsMaze, treasures }, state: { ...initial, ...state }, highlights };
}
/** 道筋の先頭count個まで歩いた状態。軌跡は戻った区間も含み、訪れた場所は初めて訪れた順に並べる。 */
function walk(count: number, movement: readonly string[]): Partial<DfsMotivationCanvasState["state"]> {
  const trail = dfsMotivationRoute.slice(0, count);
  return { current: trail.at(-1)!, trail, movement, visited: [...new Set(trail)] };
}
const found = walk(8, ["C"]);
const graphEnd = scene("graph", { ...walk(8, ["E", "C"]), showNames: true });
const sequence = defineLearningContent<DfsMotivationCanvasState>({
  version: 1, kind: "step-sequence", id: "dfs-motivation", phase: 1, intervalMs: 3500,
  steps: [
    { id: "maze-question", caption: "どうすれば迷路の宝を、漏れなく探し出せるでしょう？", canvas: scene() },
    { id: "compare-wander", caption: "行き当たりばったりに進むと、同じ場所を行き来して、まだ調べていない場所が残ってしまいます。",
      canvas: scene("maze", { current: "A", trail: ["A", "B", "A"], movement: ["A", "B", "A"], visited: ["A", "B"] }) },
    { id: "compare-dive", caption: "1本の道を奥まで進み、行き止まりでは来た道を戻れば、すべての場所を漏れなく調べられます。",
      canvas: scene("maze", { preview: true }) },
    { id: "dive-one", caption: "まず、1本の道を選んで進みます。", canvas: scene("maze", walk(2, ["A", "B"])) },
    { id: "dive-two", caption: "分かれ道では、片方を選んでさらに奥へ進みます。", canvas: scene("maze", walk(3, ["B", "D"]), [{ kind: "edge", id: "be" }]) },
    { id: "dive-three", caption: "道の奥まで進み、宝にたどり着きました。", canvas: scene("maze", walk(4, ["D", "F"])) },
    { id: "dead-end", caption: "ここから先には進める道がなく、行き止まりです。", canvas: scene("maze", walk(4, ["F"])) },
    { id: "back-to-fork", caption: "来た道を戻り、まだ進んでいない道が残っている分かれ道まで引き返します。",
      canvas: scene("maze", walk(6, ["F", "D", "B"]), [{ kind: "edge", id: "be" }]) },
    { id: "dive-four", caption: "分かれ道から、まだ進んでいない道へ進みます。", canvas: scene("maze", walk(7, ["B", "E"])) },
    { id: "dive-five", caption: "最後に残った場所の宝にもたどり着き、全部の宝を探し終えました。", canvas: scene("maze", walk(8, ["E", "C"])) },
    { id: "return-trail", caption: "進んできた道は、戻るときの道しるべにもなります。", canvas: scene("maze", { ...found, returnTrail: true }) },
    { id: "label-maze", caption: "この迷路の各マスに、AからFの名前を付けます。", canvas: scene("maze", { ...found, showNames: true }) },
    { id: "map-to-graph", caption: "マスの場所とつながりを、点と線の図に置き換えてみます。",
      canvas: scene("maze", { ...found, showNames: true, annotations: true }, [{ kind: "edge", id: "ab" }]) },
    { id: "graph-no-ef", caption: "幅優先探索で使った図からEとFをつなぐ道をなくしたので、Fは行き止まりです。",
      canvas: scene("graph", { ...found, showNames: true, removedEdges: true }, [{ kind: "node", id: "E" }, { kind: "node", id: "F" }]) },
    { id: "graph-restart", caption: "グラフでもAに戻り、迷路と同じ道をたどります。", canvas: scene("graph", { showNames: true }) },
    { id: "graph-walk-one", caption: "グラフでも、1本の道を奥まで進みます。", canvas: scene("graph", { ...walk(3, ["A", "B", "D"]), showNames: true }) },
    { id: "graph-walk-two", caption: "Fまで進むと、隣はDだけなので行き止まりです。", canvas: scene("graph", { ...walk(4, ["D", "F"]), showNames: true }, [{ kind: "node", id: "F" }]) },
    { id: "graph-walk-three", caption: "FからD、Bへと戻り、Bでまだ調べていなかったEへ進みます。",
      canvas: scene("graph", { ...walk(7, ["F", "D", "B", "E"]), showNames: true }, [{ kind: "edge", id: "be" }]) },
    { id: "graph-walk-four", caption: "迷路と同じ順で、すべての場所を訪れました。", canvas: graphEnd },
    { id: "utility-transition", caption: "この「奥まで進んで戻る」調べ方は、ほかの場面でも使われています。", canvas: graphEnd },
    { id: "utility-folder", caption: "パソコンのフォルダは、奥まで開けて戻りながらファイルを探せます。",
      canvas: scene("folders", { current: null, trail: [], movement: [], visited: [], treasureVisible: false }) },
    { id: "name-and-exit", caption: "出発点から1本の道を奥へ進み、行き止まりでは分かれ道まで戻るこの方法を深さ優先探索と呼び、同じ場所を近い順に調べる幅優先探索とは進み方が異なります。",
      canvas: scene("graph", { showNames: true, exit: true }, [{ kind: "node", id: "B" }, { kind: "edge", id: "ab" }]) },
  ],
}, validateDfsMotivationCanvas);

export const dfsMotivationContent: DfsMotivationContent = {
  ...sequence, stageName: "導入",
  vocabulary: [
    { concept: "place", everyday: "場所", technical: "ノード", firstStepId: "map-to-graph", usage: "具体的な迷路を表示したまま場所（ノード）のタグを示す。" },
    { concept: "connection", everyday: "つながり", technical: "辺", firstStepId: "map-to-graph", usage: "初出はつながり（辺）。格子とグラフで同じ接続を使う。" },
    { concept: "algorithm", everyday: "奥へ進み、進めなくなったら戻る調べ方", technical: "深さ優先探索", firstStepId: "name-and-exit", usage: "名称は最終場面で付ける。スタックとコードはこの導入では扱わない。" },
  ],
};
