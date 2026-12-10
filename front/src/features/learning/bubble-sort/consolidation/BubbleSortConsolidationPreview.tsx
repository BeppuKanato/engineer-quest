"use client";

import { assessmentEvidence } from "../../assessment/assessment";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { BubbleSortCodeMappingCanvas } from "../code-mapping/BubbleSortCodeMappingCanvas";
import { bubbleSortCodeMappingContent } from "../code-mapping/codeMapping.content";
import { BubbleSortCheckCanvas } from "../check/BubbleSortCheckCanvas";
import { bubbleSortConsolidationContent as content } from "./consolidation.content";
import type { BubbleSortConsolidationQuestion, BubbleSortConsolidationSummary } from "./consolidation.types";

type Canvas = Parameters<typeof BubbleSortCodeMappingCanvas>[0]["canvas"];

const config: ConsolidationShellConfig<typeof content, BubbleSortConsolidationQuestion, BubbleSortConsolidationSummary, Canvas> = {
  content,
  sectionLabel: "バブルソートの応用問題",
  Figure: ({ question, submit, interactionDisabled }) => question.kind === "parsons" ? null : question.kind === "node"
    ? <BubbleSortCheckCanvas canvas={question.scene} questionId={question.id} cellIds={question.nodeIds}
        onAnswer={submit} disabled={interactionDisabled} />
    : <BubbleSortCheckCanvas canvas={question.scene} onAnswer={() => {}} />,
  reviewContent: bubbleSortCodeMappingContent,
  renderReviewCanvas: canvas => <BubbleSortCodeMappingCanvas canvas={canvas} />,
  buildSummary: (diagnosis, session) => ({
    assessmentEvidence: assessmentEvidence(content, session),
    firstAttemptCorrect: diagnosis.correct,
    eventuallyCorrect: session.records.filter(entry => entry.solved).length,
    totalQuestions: diagnosis.total,
  }),
  // バブルソートだけ進捗表示を持つ（従来の挙動をそのまま残す）。
  showProgress: true,
};

/** embedded / onComplete / onNext は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。
 * このフェーズのリザルトは診断画面そのものなので、完了通知とは別に、診断画面から次へ進む導線（onNext）を足す。
 * 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function BubbleSortConsolidationPreview({ embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel }: LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: BubbleSortConsolidationSummary) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} />;
}
