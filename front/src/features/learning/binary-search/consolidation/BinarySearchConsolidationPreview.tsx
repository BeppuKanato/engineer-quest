"use client";

import { assessmentEvidence } from "../../assessment/assessment";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { BinarySearchCodeMappingCanvas } from "../code-mapping/BinarySearchCodeMappingCanvas";
import { binarySearchCodeMappingContent } from "../code-mapping/codeMapping.content";
import { BinarySearchConsolidationCanvas } from "./BinarySearchConsolidationCanvas";
import { binarySearchConsolidationContent as content } from "./consolidation.content";
import type { BinarySearchConsolidationQuestion, BinarySearchConsolidationSummary } from "./consolidation.types";

type Canvas = Parameters<typeof BinarySearchCodeMappingCanvas>[0]["canvas"];

const config: ConsolidationShellConfig<typeof content, BinarySearchConsolidationQuestion, BinarySearchConsolidationSummary, Canvas> = {
  content,
  sectionLabel: "二分探索の応用問題",
  Figure: ({ question, submit, interactionDisabled }) => question.kind === "parsons" ? null : question.kind === "node"
    ? <BinarySearchConsolidationCanvas canvas={question.scene} label={question.prompt} questionId={question.id} cellIds={question.nodeIds}
        onAnswer={submit} disabled={interactionDisabled} />
    : <BinarySearchConsolidationCanvas canvas={question.scene} label={question.prompt} onAnswer={() => {}} />,
  reviewContent: binarySearchCodeMappingContent,
  renderReviewCanvas: canvas => <BinarySearchCodeMappingCanvas canvas={canvas} />,
  buildSummary: (diagnosis, session) => ({
    assessmentEvidence: assessmentEvidence(content, session),
    firstAttemptCorrect: diagnosis.correct,
    totalQuestions: diagnosis.total,
  }),
};

/** embedded / onComplete / onNext は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。
 * このフェーズのリザルトは診断画面そのものなので、完了通知とは別に、診断画面から次へ進む導線（onNext）を足す。
 * 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function BinarySearchConsolidationPreview({ embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel }: LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: BinarySearchConsolidationSummary) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} />;
}
