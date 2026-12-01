"use client";

// Local fixture preview only; requires NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1.
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Box, Typography } from "@mui/material";
import { FeedbackScreen } from "@/features/learning/app/feedback/FeedbackScreen";

function Preview() {
  const params = useSearchParams();
  const scenario = params.get("scenario") ?? "unit";
  const phase = scenario === "phase" || scenario === "celebration";
  const eventId = ["loading", "error", "unavailable", "legacy"].includes(scenario)
    ? `trial-${scenario}` : "course-algorithm-breadth-first-search-v1";
  return <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "#fff" }}>
    <FeedbackScreen key={scenario} kind={phase ? "phase" : "unit"} eventId={eventId}
      heading={phase ? "動きの確認のフィードバック" : "単元のフィードバック"}
      header={scenario === "celebration" ? <Typography>今回の学習、おつかれさまでした！</Typography> : undefined}
      summary={<Typography sx={{ fontSize: 18, fontWeight: 700 }}>動きの確認：直近の解答 7 / 7 問正解</Typography>}
      nextPhaseKey={phase ? "bfs-code-mapping" : null}
      onAction={() => true} onProceed={() => {}} proceedLabel={phase ? "そのまま次へ" : "結果に戻る"} onUnavailable={() => {}} />
  </Box>;
}

export default function FeedbackTrialPreviewPage() {
  return <Suspense fallback={null}><Preview /></Suspense>;
}
