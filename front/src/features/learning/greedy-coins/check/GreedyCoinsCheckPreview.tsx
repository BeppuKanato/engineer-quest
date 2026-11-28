"use client";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { GreedyCoinsExecutionCanvas } from "../execution/GreedyCoinsExecutionCanvas";
import { greedyCoinsExecutionContent } from "../execution/execution.content";
import { getGreedyCoinsCheckScene, greedyCoinsCheckContent } from "./check.content";
import type { GreedyCoinsCheckSummary } from "./check.types";
import { GreedyCoinsCheckCanvas } from "./GreedyCoinsCheckCanvas";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function GreedyCoinsCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: GreedyCoinsCheckSummary) => void }) {
  return <CheckPhaseShell content={greedyCoinsCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="貪欲法の動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "額面の硬貨をタップして答えよう"}
    renderCanvas={ctx => {
      const completionStep = getLearningStep(greedyCoinsExecutionContent, greedyCoinsCheckContent.completion.stepId);
      const scene = ctx.question ? getGreedyCoinsCheckScene(ctx.question) : completionStep.canvas;
      return <GreedyCoinsCheckCanvas canvas={scene} questionId={ctx.nodeQuestion?.id} cellIds={ctx.nodeQuestion?.nodeIds}
        onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={greedyCoinsExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <GreedyCoinsExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
