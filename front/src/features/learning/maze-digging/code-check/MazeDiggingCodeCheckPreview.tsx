"use client";

import { CodeCheckPhaseShell } from "../../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { CodeDisplay } from "../../code/CodeDisplay";
import { MazeDiggingCodeMappingCanvas } from "../code-mapping/MazeDiggingCodeMappingCanvas";
import { mazeDiggingCodeMappingContent } from "../code-mapping/codeMapping.content";
import { mazeDiggingCodeCheckContent } from "./codeCheck.content";
import type { MazeDiggingCodeCheckSummary } from "./codeCheck.types";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function MazeDiggingCodeCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: MazeDiggingCodeCheckSummary) => void }) {
  return <CodeCheckPhaseShell content={mazeDiggingCodeCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="穴掘り法のコードの確認問題" resultSectionLabel="コードの確認問題の結果"
    instruction={mazeDiggingCodeCheckContent.instruction} reviewLabel={mazeDiggingCodeCheckContent.reviewLabel}
    renderCode={({ question }) => question ? <CodeDisplay code={mazeDiggingCodeCheckContent.code} label="dig_mazeのコード" blank={{ lineId: question.lineId, ...question.blank }} /> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={mazeDiggingCodeMappingContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <MazeDiggingCodeMappingCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
