"use client";

// 試作用の表示確認ページ（ブランチ feat/feedback-screen-order-trial 専用の足場）。
// 本体の画面ではない。単元フィードバック画面を、LearningScreen の単元利用と
// 同じ props で単独表示する。置き場所が /learning-preview/ 配下なのは、
// HexadRouteGuard の認証リダイレクト exempt に既存のプレビュー経路として
// 含まれているため（ガード側は変更しない）。
// 表示データは環境変数 NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1 のときに
// useFeedbackV1 が返す feedback-result-v2 形式のフィクスチャ
// （BFS 単元・誤答を含むケース）。本採用の際はこのページごと取り除く。

import { Box } from "@mui/material";

import { FeedbackScreen } from "@/features/learning/app/feedback/FeedbackScreen";
import { MissionUnlockNotice } from "@/features/learning/app/MissionUnlockNotice";

const BFS_COURSE_ID = "course-algorithm-breadth-first-search-v1";

export default function FeedbackTrialPreviewPage() {
  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "#fff" }}>
      <FeedbackScreen kind="unit" eventId={BFS_COURSE_ID} heading="単元のフィードバック"
        onProceed={() => {}} proceedLabel="結果に戻る" onUnavailable={() => {}}>
        <MissionUnlockNotice courseId={BFS_COURSE_ID} />
      </FeedbackScreen>
    </Box>
  );
}
