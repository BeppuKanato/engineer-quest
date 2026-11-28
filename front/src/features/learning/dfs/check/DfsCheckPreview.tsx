"use client";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import type { UnitPhaseSummary } from "../../unit/unit.types";
import { DfsExecutionCanvas } from "../execution/DfsExecutionCanvas";
import { dfsExecutionContent } from "../execution/execution.content";
import { DfsCheckCanvas } from "./DfsCheckCanvas";
import { dfsCheckContent } from "./check.content";

/** 組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。DFS の意図的な差（単独表示でも「もう一度解く」・完了キャプションは初回正解数の組み立て文・復習は active 時のみ）は options で明示する。 */
export function DfsCheckPreview({ embedded = false, active = true, onLearningEvent, onComplete }: LearningInstrumentation & {
  embedded?: boolean; onComplete?: (summary: UnitPhaseSummary) => void;
} = {}) {
  return <CheckPhaseShell content={dfsCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    options={{ retryOnStandalone: true, completionCaption: "score", reviewRequiresActive: true }}
    sectionLabel="DFSの動きの確認問題"
    outerLabel={dfsCheckContent.stageName}
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : <>図の丸いボタン{ctx.nodeQuestion?.allowNone ? "、または「どれも入らない」" : ""}をタップして答えよう</>}
    renderCanvas={ctx => {
      const step = getLearningStep(dfsExecutionContent, ctx.question?.stepId ?? dfsCheckContent.completion.stepId);
      return <DfsCheckCanvas canvas={step.canvas} questionId={ctx.nodeQuestion?.id} nodeIds={ctx.nodeQuestion?.nodeIds}
        allowNone={ctx.nodeQuestion?.allowNone} onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={dfsExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <DfsExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
