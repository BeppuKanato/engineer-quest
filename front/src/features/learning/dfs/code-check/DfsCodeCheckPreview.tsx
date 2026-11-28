"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import type { UnitPhaseSummary } from "../../unit/unit.types";
import { DfsCodeMappingCanvas } from "../code-mapping/DfsCodeMappingCanvas";
import { dfsCodeMappingContent } from "../code-mapping/codeMapping.content";
import { dfsCodeCheckContent } from "./codeCheck.content";

/** 組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。DFS の意図的な差（単独表示でも「もう一度解く」・完了キャプションは初回正解数の組み立て文・復習は active 時のみ・正解済みの送信ロック）は options で明示する。指示文と復習ラベルは教材に項目が無いため、従来の固定文をそのまま渡す。 */
export function DfsCodeCheckPreview({ embedded = false, active = true, onLearningEvent, onComplete }: LearningInstrumentation & {
  embedded?: boolean; onComplete?: (summary: UnitPhaseSummary) => void;
} = {}) {
  return <CodeCheckPhaseShell content={dfsCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    options={{ retryOnStandalone: true, completionCaption: "score", reviewRequiresActive: true, lockOnSolved: true }}
    sectionLabel="DFSのコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={"空欄に入るものを選ぶ"} reviewLabel={"この処理の動きをもう一度見る"}
    renderCode={({ question }) => question ? <CodeDisplay code={dfsCodeCheckContent.code} label="dfs_orderのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={dfsCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <DfsCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
