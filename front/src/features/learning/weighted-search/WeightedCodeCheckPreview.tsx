"use client";

import { CodeCheckPhaseShell } from "../assessment/CodeCheckPhaseShell";
import type { LearningInstrumentation } from "../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../review/LearningReviewDialog";
import type { WeightedSearchMode } from "../graphs/weightedSearch";
import type { UnitPhaseSummary } from "../unit/unit.types";
import { weightedMaterials } from "./content";
import { WeightedCode, WeightedMappingCanvas, weightedContents } from "./WeightedExecutionPreview";

/** 組み立ては CodeCheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function WeightedCodeCheckPreview({ mode, embedded = false, active = true, onLearningEvent, onComplete }: LearningInstrumentation & {
  mode: WeightedSearchMode; embedded?: boolean; onComplete?: (summary?: UnitPhaseSummary) => void;
}) {
  const content = weightedMaterials[mode].codeCheck;
  const title = mode === "dijkstra" ? "ダイクストラ法" : "A*探索";
  return (
    <CodeCheckPhaseShell content={content} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
      sectionLabel={`${title}のコード基本確認`} resultSectionLabel="コード基本確認の結果"
      instruction="空欄に入るものを選ぶ" reviewLabel="💡 この処理の動きをもう一度見る"
      renderCode={({ question }) => question
        ? <WeightedCode mode={mode} focused={[question.lineId]} blank={{ lineId: question.lineId, ...question.blank }} />
        : null}
      renderReviewDialog={({ question, onClose }) => (
        <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={weightedContents[mode].mapping}
          stepIds={question.reviewStepIds}
          renderCanvas={canvas => <WeightedMappingCanvas canvas={canvas} />} onClose={onClose} />
      )}
    />
  );
}
