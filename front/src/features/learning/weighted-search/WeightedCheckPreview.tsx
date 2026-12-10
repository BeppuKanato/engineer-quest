"use client";

import { CheckPhaseShell } from "../assessment/CheckPhaseShell";
import type { AssessmentContent } from "../assessment/assessment";
import type { LearningInstrumentation } from "../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../review/LearningReviewDialog";
import { getLearningStep } from "../review/reviewContent";
import type { WeightedSearchMode } from "../graphs/weightedSearch";
import type { UnitPhaseSummary } from "../unit/unit.types";
import { weightedMaterials } from "./content";
import { WeightedCanvas, weightedContents } from "./WeightedExecutionPreview";
import { WeightedCheckCanvas } from "./WeightedCheckCanvas";

type WeightedCheckContent = AssessmentContent & {
  readonly completion: { readonly stepId: string; readonly caption?: string };
};

/** 組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function WeightedCheckPreview({ mode, embedded = false, active = true, onLearningEvent, onComplete }: LearningInstrumentation & {
  mode: WeightedSearchMode; embedded?: boolean; onComplete?: (summary?: UnitPhaseSummary) => void;
}) {
  const content = weightedMaterials[mode].check as unknown as WeightedCheckContent;
  const execution = weightedContents[mode].execution;
  return (
    <CheckPhaseShell content={content} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
      sectionLabel={mode === "dijkstra" ? "ダイクストラ法の動きの確認問題" : "A*探索の動きの確認問題"}
      instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "図の丸いボタンをタップして答えよう"}
      renderCanvas={ctx => {
        const step = getLearningStep(execution, ctx.question?.stepId ?? content.completion.stepId);
        return <WeightedCheckCanvas canvas={step.canvas} questionId={ctx.nodeQuestion?.id}
          nodeIds={ctx.nodeQuestion?.nodeIds}
          onAnswer={id => ctx.submit({ kind: "node", nodeId: id })} disabled={ctx.disabled} />;
      }}
      renderReviewDialog={({ question, onClose }) => (
        <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={execution}
          stepIds={question.reviewStepIds}
          renderCanvas={canvas => <WeightedCanvas canvas={canvas} />} onClose={onClose} />
      )}
    />
  );
}
