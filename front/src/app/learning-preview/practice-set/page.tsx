"use client";

// 撮影用の表示確認ページ（2026-12-04、解き直しの問題集）。本体の画面ではない。
// 実 API を呼ばずに PracticeSetPage を表示する。置き場所は feedback-trial と
// 同じく /learning-preview/ 配下（認証リダイレクトの対象外）。

import { useRef } from "react";
import type { PracticeSet } from "@/api/practiceSet.api";
import { PracticeSetPage } from "@/features/learning/practice/PracticeSetPage";

const FIXTURE: PracticeSet = {
  id: "preview", courseId: "course-algorithm-breadth-first-search-v1", createdAt: "2026-12-04T00:00:00.000Z",
  items: [
    { id: "p1", phaseKey: "bfs-check", assessmentId: "bfs-check", questionId: "take-next", reason: "FIRST_MISS", answeredAt: null, correct: null },
    { id: "p2", phaseKey: "bfs-code-check", assessmentId: "bfs-code-check", questionId: "undiscovered-condition", reason: "DONT_KNOW_CONCEPT", answeredAt: null, correct: null },
  ],
};

export default function PracticeSetPreviewPage() {
  const state = useRef<PracticeSet>(FIXTURE);
  return <PracticeSetPage setId="preview" preview={{
    set: FIXTURE,
    submit: async (itemId, correct) => {
      state.current = { ...state.current, items: state.current.items.map(item => item.id === itemId ? { ...item, answeredAt: new Date().toISOString(), correct } : item) };
      return state.current;
    },
  }} />;
}
