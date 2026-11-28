"use client";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { BfsExecutionCanvas } from "../execution/BfsExecutionCanvas";
import { bfsExecutionContent } from "../execution/execution.content";
import type { BfsUnitPhaseSummary } from "../unit/unit.types";
import { BfsCheckCanvas } from "./BfsCheckCanvas";
import { bfsCheckContent } from "./check.content";

/** embedded / onComplete は単元フロー（#77）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BfsCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BfsUnitPhaseSummary) => void }) {
  return <CheckPhaseShell content={bfsCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="BFSの動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : <>図の丸いボタン{ctx.nodeQuestion?.allowNone ? "、または「どれも入らない」" : ""}をタップして答えよう</>}
    renderCanvas={ctx => {
      const step = getLearningStep(bfsExecutionContent, ctx.question?.stepId ?? bfsCheckContent.completion.stepId);
      return <BfsCheckCanvas canvas={step.canvas} questionId={ctx.nodeQuestion?.id} nodeIds={ctx.nodeQuestion?.nodeIds}
        allowNone={ctx.nodeQuestion?.allowNone} onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={bfsExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BfsExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
