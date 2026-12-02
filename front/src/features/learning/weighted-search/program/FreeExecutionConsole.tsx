import { Box, Typography } from "@mui/material";

import type { WeightedSearchMode } from "../../graphs/weightedSearch";
import { editorTokens as colors } from "../../implementation/editor.tokens";
import { PathValues } from "./PathOutput";
import { weightedEditorText as text } from "./editor.content";
import { exceptionText } from "./ProgramResults";
import { freeDisplayCase, freeOutputLimit, type FreeExecutionResult } from "./freeExecution";

export function WeightedFreeExecutionConsole({ mode, result, busy }: {
  mode: WeightedSearchMode; result: FreeExecutionResult | null; busy: boolean;
}) {
  const displayCase = freeDisplayCase(mode);
  const errorLine = result && !result.returned ? result.errorLine : undefined;
  return <Box aria-label={text.freeTitle} sx={{ p: 1.5, bgcolor: colors.panel, color: colors.text, fontSize: 16 }}>
    <Typography component="p" sx={{ mb: 1 }}>{text.input}</Typography>
    {displayCase && <Box component="pre" sx={{ m: 0, mb: 2, p: 1.5, bgcolor: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: 1.5, fontFamily: "monospace", fontSize: 15 }}>{displayCase.inputText}</Box>}
    <Typography component="p" sx={{ mb: 2 }}>{text.nonGrading}</Typography>
    {!result ? <Typography component="p">{busy ? text.running : text.empty}</Typography> : <>
      <Typography component="p" role="status" data-free-error-kind={result.error ?? undefined} data-free-error-line={errorLine} sx={{ fontWeight: 700, mb: 2 }}>{result.error ? ((result.error === "runtime" ? exceptionText(mode, result)?.title : undefined) ?? text.errors[result.error]) + (errorLine ? text.errorLineSuffix.replace("{line}", String(errorLine)) : "") : text.success}</Typography>
      {result.error === "runtime" && exceptionText(mode, result) && <Typography component="p" sx={{ mb: 2 }}>{exceptionText(mode, result)!.guidance}</Typography>}
      {result.error === "syntax" && <Typography component="p" sx={{ mb: 2 }}>{text.syntaxNote}</Typography>}
      {result.returned && result.actual && displayCase && <>
        <Typography component="h3" sx={{ fontSize: 16, fontWeight: 700 }}>{text.returned}</Typography>
        <Box data-free-return sx={{ mt: 1, mb: 2 }}>
          <PathValues answer={result.actual} expected={{ cost: displayCase.cost, path: displayCase.path }} />
        </Box>
      </>}
      <Typography component="h3" sx={{ fontSize: 16, fontWeight: 700 }}>{text.stdout}</Typography>
      <Box component="pre" data-free-stdout sx={{ fontFamily: "monospace", fontSize: 16, whiteSpace: "pre-wrap", overflowWrap: "anywhere", my: 1 }}>{result.stdout || text.noOutput}</Box>
      {result.outputTruncated && <Typography component="p">{text.truncated.replace("{limit}", String(freeOutputLimit))}</Typography>}
    </>}
  </Box>;
}
