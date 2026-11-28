"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import { BubbleSortCodeMappingCanvas } from "../code-mapping/BubbleSortCodeMappingCanvas";
import { bubbleSortCodeMappingContent } from "../code-mapping/codeMapping.content";
import { bubbleSortCodeCheckContent } from "./codeCheck.content";
import type { BubbleSortCodeCheckSummary } from "./codeCheck.types";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BubbleSortCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BubbleSortCodeCheckSummary) => void }) {
  return <CodeCheckPhaseShell content={bubbleSortCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    buildSummary={(base, session) => ({ ...base, eventuallyCorrect: session.records.filter(entry => entry.solved).length })}
    options={{ showProgress: true }}
    sectionLabel="バブルソートのコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={bubbleSortCodeCheckContent.instruction} reviewLabel={bubbleSortCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <CodeDisplay code={bubbleSortCodeCheckContent.code} label="bubble_sortのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={bubbleSortCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BubbleSortCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
