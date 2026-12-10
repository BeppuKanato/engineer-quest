"use client";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { MazeDiggingExecutionCanvas } from "../execution/MazeDiggingExecutionCanvas";
import { mazeDiggingExecutionContent } from "../execution/execution.content";
import { getMazeDiggingCheckScene, mazeDiggingCheckContent } from "./check.content";
import type { MazeDiggingCheckSummary } from "./check.types";
import { MazeDiggingCheckCanvas } from "./MazeDiggingCheckCanvas";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function MazeDiggingCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: MazeDiggingCheckSummary) => void }) {
  return <CheckPhaseShell content={mazeDiggingCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="穴掘り法の動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "盤面のマスをタップして答えよう"}
    renderCanvas={ctx => {
      const completionStep = getLearningStep(mazeDiggingExecutionContent, mazeDiggingCheckContent.completion.stepId);
      const scene = ctx.question ? getMazeDiggingCheckScene(ctx.question) : completionStep.canvas;
      return <MazeDiggingCheckCanvas canvas={scene} questionId={ctx.nodeQuestion?.id} cellIds={ctx.nodeQuestion?.nodeIds}
        onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={mazeDiggingExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <MazeDiggingExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
