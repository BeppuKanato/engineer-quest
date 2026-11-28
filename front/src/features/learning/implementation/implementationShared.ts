/**
 * フェーズ7（実装フェーズ）で単元をまたいで使う型と小さな純関数。
 * 以前は各単元の implementation.ts に同一内容が複製されていたもの。
 * 単元側の implementation.ts は単元固有の実行・判定のために残し、
 * 画面の器（シェル）はこちらを正とする。
 */

export type HintLevel = 1 | 2 | 3 | 4;
export type HintUsage = readonly [number, number, number, number];

/** ヒントの利用回数を記録する。前の段を使っていないヒントは数えない（段階式）。 */
export const recordHintUsage = (usage: HintUsage, level: HintLevel): HintUsage => {
  if (level > 1 && usage[level - 2] === 0) return usage;
  return [usage[0] + (level === 1 ? 1 : 0), usage[1] + (level === 2 ? 1 : 0), usage[2] + (level === 3 ? 1 : 0), usage[3] + (level === 4 ? 1 : 0)];
};
