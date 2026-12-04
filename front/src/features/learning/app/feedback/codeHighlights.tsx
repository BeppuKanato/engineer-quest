import { Box } from "@mui/material";
import type { ReactNode } from "react";

/**
 * 本文中のコード断片に控えめなハイライトを付ける。対象は、バッククォートで
 * 囲まれた断片と、「」で囲まれて中身が英数字・記号だけの断片（コードの
 * 書き方そのもの）。「Cを取り出したあと」のような日本語混じりの引用
 * （問題の名前）は対象にしない。
 */
export function renderCodeHighlights(sentence: string): ReactNode {
  const parts = sentence.split(/(「[^」]*」|`[^`]*`)/g);
  return parts.map((part, i) => {
    const ticked = part.match(/^`([^`]*)`$/);
    const quoted = part.match(/^「([^」]*)」$/);
    const inner = ticked ? ticked[1] : quoted && /^[\x20-\x7E]+$/.test(quoted[1]) ? quoted[1] : null;
    if (inner === null) return <span key={i}>{part}</span>;
    return (
      <Box key={i} component="span" sx={{ bgcolor: "#e7edf9", borderRadius: "5px", px: 0.625, py: 0.125, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: "0.92em" }}>
        {inner}
      </Box>
    );
  });
}
