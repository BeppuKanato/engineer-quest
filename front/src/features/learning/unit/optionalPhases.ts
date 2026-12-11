import type { UnitOptionalPhase } from "./unit.types";

/**
 * 任意フェーズのカタログ（2026-11-28、汎用化）。
 * 以前は単元画面の波マップ部品の中に 1.5 / 6.5 の名前・位置・文言が
 * 直書きされていた。任意フェーズは単元ごとに変わらない種類の定義なので、
 * 定義側のカタログとしてここに置き、表示側（単元画面の波マップ／
 * プレイヤー上部／フィードバックの推薦）はすべてここを読む。
 * 新しい任意フェーズはここに1エントリ足すだけで全表示面に載る。
 * 1.5 / 6.5 専用の分岐を表示側に書かない。
 *
 * 中身の用意状況（2026-11-28 時点）:
 * - 実装の橋渡し（6.5）: フェーズ7の画面内ダイアログとして BFS・DFS・
 *   二分探索・ダイクストラ・A* にある。他単元（バブルソート・穴掘り法・
 *   棒倒し法・貪欲法）のフェーズ7にはまだ無い。
 *
 * 1.5「予測・実験」は 2026-11-28 の Kanato の決定で、任意フェーズとしての
 * 概念自体を廃止した。予測は独立フェーズに切り出さず、フェーズ2内の
 * 予測パートとして全9単元に実装する方針に変わったため、カタログにも
 * 載せない（波マップ・流れ・推薦のどこにも 1.5 は出ない）。予測の設問は
 * 非採点で、評価・完了・毎日の復習に数えない（G1-a の仕組み）。
 */
export const unitOptionalPhases: readonly UnitOptionalPhase[] = [
  { id: "optional-bridge", name: "実装の橋渡し", anchorPhase: 6, side: "below", timing: "段階6のあと", icon: "bridge", availability: "mission" },
];

/**
 * 実装の橋渡し（6.5）を出さない単元（2026-12-10 所有者指示、実験2の BFS・DFS）。
 * 単元画面の地図に 6.5 を置かず、フェーズ7でも橋渡しを出さない。
 */
const bridgeDisabledCourseIds: ReadonlySet<string> = new Set([
  "course-algorithm-breadth-first-search-v1",
  "course-algorithm-depth-first-search-v1",
]);

/** その単元の地図に載せる任意フェーズ。 */
export const optionalPhasesForCourse = (courseId: string): readonly UnitOptionalPhase[] =>
  unitOptionalPhases.filter(phase => !(phase.id === "optional-bridge" && bridgeDisabledCourseIds.has(courseId)));

/** 実装の橋渡し（6.5）のカタログ ID。フェーズ7の橋渡しダイアログが、自分の所在を汎用仕組みへ名乗るために使う。 */
export const bridgeOptionalPhaseId = "optional-bridge";

/** 推薦リンク等の対象キーから任意フェーズを引く。必須フェーズのキーでは undefined。 */
export const findOptionalPhase = (id: string | null | undefined): UnitOptionalPhase | undefined =>
  id ? unitOptionalPhases.find(phase => phase.id === id) : undefined;
