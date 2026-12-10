"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import { WallExtensionCodeMappingCanvas } from "../code-mapping/WallExtensionCodeMappingCanvas";
import { wallExtensionCodeMappingContent } from "../code-mapping/codeMapping.content";
import { wallExtensionCodeCheckContent } from "./codeCheck.content";
import type { WallExtensionCodeCheckSummary } from "./codeCheck.types";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function WallExtensionCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: WallExtensionCodeCheckSummary) => void }) {
  return <CodeCheckPhaseShell content={wallExtensionCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="棒倒し法のコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={wallExtensionCodeCheckContent.instruction} reviewLabel={wallExtensionCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <CodeDisplay code={wallExtensionCodeCheckContent.code} label="generate_mazeのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={wallExtensionCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <WallExtensionCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
