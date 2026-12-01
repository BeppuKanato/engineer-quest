"use client";

import { Box, Stack, Typography } from "@mui/material";
import type { ConceptSnapshot } from "@/api/feedbackV1.api";

/** Recorded answer outcomes only: no generated understanding/causal claims.
 * Prefer revised answers, then show up to three examples from this phase/unit.
 * Unknown/legacy answers stay absent rather than being invented as incorrect.
 */
export function FeedbackEvidence({ snapshot, phaseKey }: { snapshot?: ConceptSnapshot | null; phaseKey?: string }) {
  const examples = (snapshot?.concepts ?? []).flatMap(concept => concept.evidence
    .filter(q => (!phaseKey || q.phaseKey === phaseKey) && typeof q.latest?.correct === "boolean")
    .map(q => ({ ...q, conceptLabel: concept.label })))
    .sort((a, b) => Number(b.retried) - Number(a.retried)).slice(0, 3);
  if (!examples.length) return null;
  return <Box component="section" aria-label="解答の記録の例" sx={{ mt: 1.5 }}>
    <Typography sx={{ fontSize: 14, fontWeight: 700, mb: 1 }}>解答の記録から（一部）</Typography>
    <Stack spacing={1}>
      {examples.map(q => <Box key={`${q.phaseKey}:${q.assessmentId}:${q.questionId}`} sx={{ borderLeft: "3px solid #2563eb", pl: 1.5 }}>
        <Typography sx={{ fontSize: 16, fontWeight: 700 }}>{q.questionLabel ?? q.conceptLabel}</Typography>
        <Typography sx={{ fontSize: 14, lineHeight: 1.7 }}>
          {q.retried && q.first && typeof q.first.correct === "boolean" ? `初回：${q.first.correct ? "正解" : "不正解"} → ` : ""}
          直近の解答：{q.latest!.correct ? "正解" : "不正解"}
        </Typography>
      </Box>)}
    </Stack>
  </Box>;
}
