"use client";

// 撮影用の表示確認ページ（2026-12-04、アルドへの説明チャット）。本体の画面ではない。
// フィードバック画面の「説明の段」と同じ置き方で ExplanationChat を単独表示し、
// 実 API は呼ばない。?scene=consolidation で最後の場面（答えずに進む）を、
// ?panel=1 で相談パネル（共通部品へ置き換えた後の見た目）を確認する。
// 置き場所は feedback-trial と同じく /learning-preview/ 配下（認証リダイレクトの対象外）。

import { Box } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { AiConsultationPanel } from "@/features/learning/app/AiConsultationPanel";
import { ExplanationChat } from "@/features/learning/app/feedback/ExplanationChat";

const BFS = "course-algorithm-breadth-first-search-v1";

const CHECK_PROMPTS = [
  { id: "bfs-check:explain-1", phaseKey: "bfs-check", central: true, deferCount: 0,
    prompt: "キューから取り出す順番って、どうやって決まってたかな？ その順番だと、場所はどんな順で調べられることになる？" },
  { id: "bfs-check:explain-2", phaseKey: "bfs-check", central: false, deferCount: 0,
    prompt: "一度キューに入れた場所を、もう一度は入れなかったよね。どうしてだと思う？" },
  { id: "bfs-check:explain-3", phaseKey: "bfs-check", central: false, deferCount: 0,
    prompt: "新しく見つけた場所の距離は、どうやって決まってたかな？" },
];
const CONSOLIDATION_PROMPTS = [
  { id: "bfs-code-check:explain-2", phaseKey: "bfs-code-check", central: false, deferCount: 1,
    prompt: "`if neighbor not in distances:` は、何を確かめてるんだろう？" },
  { id: "bfs-consolidation:explain-1", phaseKey: "bfs-consolidation", central: true, deferCount: 0,
    prompt: "出発点を別の場所に変えたら、取り出す順番はどう変わるかな？ コードのどこを見るとそう言える？" },
];

function Preview() {
  const params = useSearchParams();
  const last = params.get("scene") === "consolidation";
  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, p: 2, bgcolor: "#fff" }}>
      <ExplanationChat courseId={BFS} phaseKey={last ? "bfs-consolidation" : "bfs-check"} phaseLabel={last ? "応用問題" : "動きの確認問題"}
        prompts={last ? CONSOLIDATION_PROMPTS : CHECK_PROMPTS} maxChars={150} onDone={() => {}}
        submit={() => new Promise(resolve => setTimeout(resolve, 400))} />
      {params.get("panel") === "1" && (
        <AiConsultationPanel courseId={BFS} phaseLabel="自分で実装" getToken={async () => ""} disableFetch defaultOpen
          initialMessages={[{ role: "user", text: "キューが空になる条件が分からない" }, { role: "assistant", text: "いい問いだね。キューに何かが入るのはどの行かな？ そこから考えてみよう。" }]} />
      )}
    </Box>
  );
}

export default function ExplanationChatPreviewPage() {
  return <Suspense><Preview /></Suspense>;
}
