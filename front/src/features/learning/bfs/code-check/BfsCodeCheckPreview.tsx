"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { BfsCodeDisplay } from "../code-mapping/BfsCodeDisplay";
import { BfsCodeMappingCanvas } from "../code-mapping/BfsCodeMappingCanvas";
import { bfsCodeMappingContent } from "../code-mapping/codeMapping.content";
import type { BfsUnitPhaseSummary } from "../unit/unit.types";
import { bfsCodeCheckContent } from "./codeCheck.content";

/** embedded / onComplete は単元フロー（#77）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BfsCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BfsUnitPhaseSummary) => void }) {
  return <CodeCheckPhaseShell content={bfsCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="BFSのコード基本確認" resultSectionLabel="コード基本確認の結果"
    instruction={bfsCodeCheckContent.instruction} reviewLabel={bfsCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <BfsCodeDisplay code={bfsCodeCheckContent.code} blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={bfsCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BfsCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
