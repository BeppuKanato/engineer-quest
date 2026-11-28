"use client";

import { Typography } from "@mui/material";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { BubbleSortExecutionCanvas } from "../execution/BubbleSortExecutionCanvas";
import { bubbleSortExecutionContent } from "../execution/execution.content";
import { getBubbleSortCheckScene, bubbleSortCheckContent } from "./check.content";
import type { BubbleSortCheckSummary } from "./check.types";
import { BubbleSortCheckCanvas } from "./BubbleSortCheckCanvas";

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function BubbleSortCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BubbleSortCheckSummary) => void }) {
  return <CheckPhaseShell content={bubbleSortCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    buildSummary={(base, session) => ({ ...base, eventuallyCorrect: session.records.filter(entry => entry.solved).length })}
    options={{ showProgress: true }}
    sectionLabel="バブルソートの動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "配列のマスをタップして答えよう"}
    renderCanvas={ctx => {
      const completionStep = getLearningStep(bubbleSortExecutionContent, bubbleSortCheckContent.completion.stepId);
      const scene = ctx.question ? getBubbleSortCheckScene(ctx.question) : completionStep.canvas;
      return <BubbleSortCheckCanvas canvas={scene} questionId={ctx.nodeQuestion?.id} cellIds={ctx.nodeQuestion?.nodeIds}
        onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderAfterCaption={ctx => ctx.question ? <Typography component="p" sx={{ textAlign: "center", fontSize: 15, fontWeight: 700, flexShrink: 0, mb: 1 }}>
          {ctx.question.situation}
        </Typography> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={bubbleSortExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <BubbleSortExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
