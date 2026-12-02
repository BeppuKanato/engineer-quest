"use client";

// 試作用の表示確認ページ（ブランチ feat/feedback-screen-order-trial 専用の足場）。
// 本体の画面ではない。単元フィードバック画面を、LearningScreen の単元利用と
// 同じ props で単独表示する。置き場所が /learning-preview/ 配下なのは、
// HexadRouteGuard の認証リダイレクト exempt に既存のプレビュー経路として
// 含まれているため（ガード側は変更しない）。
// 表示データは環境変数 NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE のときに
// useFeedbackV1 が返すフィクスチャ（基本は feedback-result-v2 形式、
// =v3 モードだけ feedback-result-v3 形式で 2スロット付き）。
// モードは4つ（2026-12-01 の seg5 試作で追加、fix4 で拡張）：
//   =1      改善点あり（BFS 単元・誤答を含むケース）
//   =no-gap 改善点なし（全問初回正解ケース。ギャップなしの締め帯と
//           「差はなかったので、次は到達点へ進みます」の bridge を確認する）
//   =generating 生成中（待ち時間中の表示を確認する。待ち時間の小ネタから
//           相談パネルへの接続も確認するため、AiConsultationPanel
//           （実 API を呼ばない harness 形）も置く）
//   =explain 主役候補が「自分の言葉で説明・整理する」種のケース。
//           相談パネルへの接続を確認するため、このモードのときだけ
//           AiConsultationPanel（実 API を呼ばない harness 形）も置く
//   =v3     feedback-result-v3 のケース（2スロット：意味づけ・誘い付き）。
//           区切り1の意味づけ段落と区切り4の誘い見出しを確認する。
//           それ以外のモードは v2 形式のままで、従来表示の確認に使う
//   =v3d    feedback-result-v3 のフェーズフィードバック（ダイクストラ法・
//           コードの確認）。このモードのときだけ、下の単元形ではなく
//           LearningScreen のフェーズ利用と同じ props で表示する。
//           意味づけ段落の強調試作（feat/meaning-emphasis-trial）の
//           比較撮影用
// 本採用の際はこのページごと取り除く。

import { Box } from "@mui/material";

import { FeedbackScreen } from "@/features/learning/app/feedback/FeedbackScreen";
import { MissionUnlockNotice } from "@/features/learning/app/MissionUnlockNotice";
import { AiConsultationPanel } from "@/features/learning/app/AiConsultationPanel";

const FIXTURE_MODE = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE : undefined;

const BFS_COURSE_ID = "course-algorithm-breadth-first-search-v1";
const BFS_PHASE_NAMES = ["導入", "動きの説明", "動きの確認", "動きとコード", "コードの確認", "応用問題", "自分で実装"] as const;

const DIJKSTRA_COURSE_ID = "course-algorithm-dijkstra-v1";
const DIJKSTRA_PHASE_NAMES = ["導入", "動きの説明", "動きの確認", "動きとコード", "コードの確認", "応用問題", "自分で実装"] as const;

export default function FeedbackTrialPreviewPage() {
  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "#fff" }}>
      {FIXTURE_MODE === "v3d" ? (
        <FeedbackScreen kind="phase" eventId={`${DIJKSTRA_COURSE_ID}:dijkstra-code-check:dijkstra-consolidation`} heading="コードの確認問題のフィードバック"
          courseId={DIJKSTRA_COURSE_ID} phaseNames={DIJKSTRA_PHASE_NAMES} phaseIndex={4} nextPhaseKey="dijkstra-consolidation"
          closingContentAvailable={false}
          onProceed={() => {}} proceedLabel="この一歩はやらずに『応用問題』へ進む" onUnavailable={() => {}} />
      ) : (<>
      <FeedbackScreen kind="unit" eventId={BFS_COURSE_ID} heading="単元のフィードバック"
        courseId={BFS_COURSE_ID} phaseNames={BFS_PHASE_NAMES} closingContentAvailable
        onProceed={() => {}} proceedLabel="結果に戻る" onUnavailable={() => {}}>
        <MissionUnlockNotice courseId={BFS_COURSE_ID} />
      </FeedbackScreen>
      </>)}
      {(FIXTURE_MODE === "explain" || FIXTURE_MODE?.startsWith("generating")) && (
        <AiConsultationPanel courseId={BFS_COURSE_ID} getToken={async () => ""} disableFetch />
      )}
    </Box>
  );
}
