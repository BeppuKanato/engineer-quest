import { Box, Typography } from "@mui/material";

import type { ProgramAnswer } from "./implementation";

/**
 * 「コスト＋経路」の結果をチップで見せる。expected を渡すと、
 * コストが違う場合は太枠＋×印で示す（色だけに頼らない）。
 * 経路は最小コストのものが複数ありうるため、並びの違い自体は
 * 誤りとして示さない（合否は outcome 側の照合が正）。
 */
export function PathValues({ answer, expected }: {
  answer: ProgramAnswer;
  expected?: ProgramAnswer;
}) {
  const costDifferent = expected !== undefined && expected.cost !== answer.cost;
  return <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, alignItems: "center" }}>
    <Box sx={{
      display: "inline-flex", alignItems: "center", gap: 0.5, px: 1, py: 0.5,
      border: costDifferent ? "2px solid #111827" : "1px solid #cbd5e1", borderRadius: 1.5, bgcolor: "#fff",
    }}>
      <Typography component="span" sx={{ fontSize: 14, fontWeight: 800 }}>コスト</Typography>
      <Typography component="span" sx={{ fontSize: 15, fontWeight: 700 }}>{answer.cost ?? "到達できない"}</Typography>
      {costDifferent && <Typography component="span" aria-label="期待と違います" sx={{ fontSize: 13, fontWeight: 900 }}>×</Typography>}
    </Box>
    {answer.path.map((node, index) => <Box key={`${node}-${index}`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
      {index > 0 && <Typography component="span" aria-hidden sx={{ fontSize: 14, fontWeight: 900 }}>→</Typography>}
      <Box sx={{
        display: "inline-flex", alignItems: "center", px: 1, py: 0.5,
        border: "1px solid #cbd5e1", borderRadius: 1.5, bgcolor: "#fff",
      }}>
        <Typography component="span" sx={{ fontSize: 15, fontWeight: 700 }}>{node}</Typography>
      </Box>
    </Box>)}
    {answer.cost !== null && answer.path.length === 0 && <Typography component="span" sx={{ fontSize: 14 }}>経路なし</Typography>}
  </Box>;
}
