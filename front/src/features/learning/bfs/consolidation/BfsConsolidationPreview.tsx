"use client";

import { assessmentEvidence, type AssessmentAnswer } from "../../assessment/assessment";
import { ConsolidationGraph } from "../../consolidation/ConsolidationGraph";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { BfsCodeMappingCanvas } from "../code-mapping/BfsCodeMappingCanvas";
import { bfsCodeMappingContent } from "../code-mapping/codeMapping.content";
import type { BfsUnitPhaseSummary } from "../unit/unit.types";
import { bfsConsolidationContent as content, type ConsolidationQuestion } from "./consolidation.content";

type Canvas = Parameters<typeof BfsCodeMappingCanvas>[0]["canvas"];

const config: ConsolidationShellConfig<typeof content, ConsolidationQuestion, BfsUnitPhaseSummary, Canvas> = {
  content,
  sectionLabel: "BFSの応用問題",
  Figure: ({ question, submit, interactionDisabled }) => question.kind === "parsons" ? null : (
    <ConsolidationGraph {...question.scene} minHeight={0}
      onSelect={question.kind === "node" && !interactionDisabled ? (id: string) => submit({ kind: "node", nodeId: id } as AssessmentAnswer) : undefined} />
  ),
  reviewContent: bfsCodeMappingContent,
  renderReviewCanvas: canvas => <BfsCodeMappingCanvas canvas={canvas} />,
  buildSummary: (diagnosis, session) => ({
    assessmentEvidence: assessmentEvidence(content, session),
    firstAttemptCorrect: diagnosis.correct,
    totalQuestions: diagnosis.total,
  }),
  // BFS だけは正解済み設問への再回答ロックが無い（従来の挙動をそのまま残す）。
  guardSolved: false,
};

/** embedded / onComplete / onNext は単元フロー（#77）からの埋め込み用。未指定なら単品ページとして従来どおり動く。
 * このフェーズのリザルトは診断画面そのものなので、完了通知とは別に、診断画面から次へ進む導線（onNext）を足す。
 * 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function BfsConsolidationPreview({ embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel }: LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: BfsUnitPhaseSummary) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} />;
}
