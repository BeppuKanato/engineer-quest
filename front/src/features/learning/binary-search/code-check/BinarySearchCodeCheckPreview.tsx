"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import { BinarySearchCodeMappingCanvas } from "../code-mapping/BinarySearchCodeMappingCanvas";
import { binarySearchCodeMappingContent } from "../code-mapping/codeMapping.content";
import { binarySearchCodeCheckContent } from "./codeCheck.content";
import type { BinarySearchCodeCheckSummary } from "./codeCheck.types";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BinarySearchCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BinarySearchCodeCheckSummary) => void }) {
  return <CodeCheckPhaseShell content={binarySearchCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="二分探索のコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={binarySearchCodeCheckContent.instruction} reviewLabel={binarySearchCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <CodeDisplay code={binarySearchCodeCheckContent.code} label="binary_searchのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={binarySearchCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BinarySearchCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
