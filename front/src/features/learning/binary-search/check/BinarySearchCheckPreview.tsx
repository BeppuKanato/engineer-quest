"use client";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { BinarySearchExecutionCanvas } from "../execution/BinarySearchExecutionCanvas";
import { binarySearchExecutionContent } from "../execution/execution.content";
import { getBinarySearchCheckScene, binarySearchCheckContent } from "./check.content";
import type { BinarySearchCheckSummary } from "./check.types";
import { BinarySearchCheckCanvas } from "./BinarySearchCheckCanvas";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BinarySearchCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BinarySearchCheckSummary) => void }) {
  return <CheckPhaseShell content={binarySearchCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="二分探索の動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "配列のマスをタップして答えよう"}
    renderCanvas={ctx => {
      const completionStep = getLearningStep(binarySearchExecutionContent, binarySearchCheckContent.completion.stepId);
      const scene = ctx.question ? getBinarySearchCheckScene(ctx.question) : completionStep.canvas;
      return <BinarySearchCheckCanvas canvas={scene} questionId={ctx.nodeQuestion?.id} cellIds={ctx.nodeQuestion?.nodeIds}
        onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={binarySearchExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BinarySearchExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
