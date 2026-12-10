import type { GraphCanvasState } from "../player/graphCanvas.types";
import { searchGraph, searchGraphEdges, searchGraphNodes, searchMaze } from "./searchGraph";

/**
 * 深さ優先探索（DFS）専用のグラフ（2026-12-08）。
 * 場所・座標・迷路の格子は BFS と共通の正本（searchGraph.ts）をそのまま使い、E–F の辺だけを除く。
 * これで F の隣は D だけになり、A→B→D→F で行き止まりになって、F→D→B と戻ってから E→C へ進む。
 * 訪問順（A, B, D, F, E, C）は共通グラフと同じ。BFS 側は共通グラフのまま変えない。
 */
export const dfsRemovedEdgeIds: readonly string[] = ["ef"];
export const dfsGraphNodes = searchGraphNodes;
export const dfsGraphEdges: readonly { id: string; from: string; to: string }[] = searchGraphEdges.filter(edge => !dfsRemovedEdgeIds.includes(edge.id));
export const dfsGraph: GraphCanvasState["data"] = { ...searchGraph, edges: [...dfsGraphEdges] };
/** 隣接順は辺の並び順から導出する（共通グラフと同じ規則）。 */
export const dfsGraphAdjacency: Readonly<Record<string, readonly string[]>> = Object.fromEntries(dfsGraphNodes.map(node => [node.id,
  dfsGraphEdges.flatMap(edge => edge.from === node.id ? [edge.to] : edge.to === node.id ? [edge.from] : []),
]));
/** 迷路の格子も共通。隣り合うマスのうち、辺のない組（E と F）の間には壁を描く。 */
export const dfsMaze = searchMaze;
export const dfsMazeWalls: readonly (readonly [string, string])[] = dfsMaze.places.flatMap((a, index) => dfsMaze.places.slice(index + 1).flatMap(b =>
  Math.abs(a.row - b.row) + Math.abs(a.column - b.column) === 1
    && !dfsGraphEdges.some(edge => (edge.from === a.id && edge.to === b.id) || (edge.from === b.id && edge.to === a.id))
    ? [[a.id, b.id] as const] : []));
