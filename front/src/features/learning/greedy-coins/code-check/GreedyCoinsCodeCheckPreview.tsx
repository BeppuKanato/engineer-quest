"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import { GreedyCoinsCodeMappingCanvas } from "../code-mapping/GreedyCoinsCodeMappingCanvas";
import { greedyCoinsCodeMappingContent } from "../code-mapping/codeMapping.content";
import { greedyCoinsCodeCheckContent } from "./codeCheck.content";
import type { GreedyCoinsCodeCheckSummary } from "./codeCheck.types";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function GreedyCoinsCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: GreedyCoinsCodeCheckSummary) => void }) {
  return <CodeCheckPhaseShell content={greedyCoinsCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="貪欲法のコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={greedyCoinsCodeCheckContent.instruction} reviewLabel={greedyCoinsCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <CodeDisplay code={greedyCoinsCodeCheckContent.code} label="greedy_coinsのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={greedyCoinsCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <GreedyCoinsCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
