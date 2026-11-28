"use client";

import type { ReactNode } from "react";

import type { AssessmentAnswer } from "../../assessment/assessment";
import { ConsolidationGraph } from "../../consolidation/ConsolidationGraph";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import type { UnitPhaseSummary } from "../../unit/unit.types";
import { DfsCodeMappingCanvas } from "../code-mapping/DfsCodeMappingCanvas";
import { dfsCodeMappingContent } from "../code-mapping/codeMapping.content";
import { dfsConsolidationContent as content, type DfsConsolidationQuestion } from "./consolidation.content";

type Canvas = Parameters<typeof DfsCodeMappingCanvas>[0]["canvas"];

const config: ConsolidationShellConfig<typeof content, DfsConsolidationQuestion, UnitPhaseSummary, Canvas> = {
  content,
  sectionLabel: "DFSの応用問題",
  outerLabel: content.stageName,
  Figure: ({ question, submit, interactionDisabled }) => question.kind === "parsons" ? null : (
    <ConsolidationGraph {...question.scene} minHeight={0}
      onSelect={question.kind === "node" && !interactionDisabled ? (id: string) => submit({ kind: "node", nodeId: id } as AssessmentAnswer) : undefined} />
  ),
  reviewContent: dfsCodeMappingContent,
  renderReviewCanvas: canvas => <DfsCodeMappingCanvas canvas={canvas} />,
  // DFS は完了通知が共通フック経由で、操作不可の判定も「正解済み」基準（従来の挙動をそのまま残す）。
  completionViaHook: true,
  interaction: "recordSolved",
  orderFeedbackActive: "attempt",
  diagnosisFooter: "retryAndNext",
  gateReviewOnActive: true,
};

/** 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function DfsConsolidationPreview({ embedded = false, active = true, onLearningEvent, onComplete, onNext, nextLabel, advancePending = false, achievements }: LearningInstrumentation & {
  embedded?: boolean; onComplete?: (summary: UnitPhaseSummary) => void; onNext?: () => void; nextLabel?: string;
  advancePending?: boolean; achievements?: ReactNode;
} = {}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} advancePending={advancePending} diagnosisChildren={achievements} />;
}
