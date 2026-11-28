import { playerTokens } from "../player/player.tokens";

/**
 * フェーズ7（プログラム形式）のエディタ画面で使う色。
 * 以前は単元ごとに同一内容のコピーが置かれていたため、共通部品へ一元化した。
 * エディタ画面だけに使う（#149 でダーク基調を廃止し、アプリ・教材と同じ明色に統一した）。
 * エディタ領域の分離は暗色ではなく、枠と見出しで表す。教材キャンバスの状態色は playerTokens を保つ。
 */
export const editorTokens = {
  background: playerTokens.background, panel: playerTokens.surface, panelAlt: playerTokens.layers.layer0,
  border: "#9ca3af", text: playerTokens.text, button: playerTokens.layers.layer0,
  focus: playerTokens.focus, onFocus: playerTokens.surface,
} as const;
