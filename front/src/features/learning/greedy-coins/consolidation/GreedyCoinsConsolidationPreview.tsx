"use client";

import { assessmentEvidence } from "../../assessment/assessment";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { GreedyCoinsCheckCanvas } from "../check/GreedyCoinsCheckCanvas";
import { GreedyCoinsCodeMappingCanvas } from "../code-mapping/GreedyCoinsCodeMappingCanvas";
import { greedyCoinsCodeMappingContent } from "../code-mapping/codeMapping.content";
import { greedyCoinsConsolidationContent as content } from "./consolidation.content";
import type { GreedyCoinsConsolidationQuestion, GreedyCoinsConsolidationSummary } from "./consolidation.types";

type Canvas = Parameters<typeof GreedyCoinsCodeMappingCanvas>[0]["canvas"];

const isChoice = (question: GreedyCoinsConsolidationQuestion): question is Extract<GreedyCoinsConsolidationQuestion, { kind: "choice" }> => "kind" in question && question.kind === "choice";

const config: ConsolidationShellConfig<typeof content, GreedyCoinsConsolidationQuestion, GreedyCoinsConsolidationSummary, Canvas> = {
  content,
  sectionLabel: "貪欲法の応用問題",
  // 貪欲法は scene を持つ設問だけ図がある。
  hasFigure: question => "scene" in question,
  Figure: ({ question, submit, interactionDisabled }) => !("scene" in question) ? null : !isChoice(question)
    ? <GreedyCoinsCheckCanvas canvas={question.scene} questionId={question.id} cellIds={question.nodeIds}
        onAnswer={submit} disabled={interactionDisabled} />
    : <GreedyCoinsCheckCanvas canvas={question.scene} onAnswer={() => {}} />,
  reviewContent: greedyCoinsCodeMappingContent,
  renderReviewCanvas: canvas => <GreedyCoinsCodeMappingCanvas canvas={canvas} />,
  buildSummary: (diagnosis, session) => ({
    assessmentEvidence: assessmentEvidence(content, session),
    firstAttemptCorrect: diagnosis.correct,
    totalQuestions: diagnosis.total,
  }),
};

/** embedded / onComplete / onNext は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。
 * 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function GreedyCoinsConsolidationPreview({ embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel }: LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: GreedyCoinsConsolidationSummary) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} />;
}
