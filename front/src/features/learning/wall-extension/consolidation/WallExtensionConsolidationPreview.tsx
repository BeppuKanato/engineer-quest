"use client";

import { Typography } from "@mui/material";

import { assessmentEvidence } from "../../assessment/assessment";
import { ConsolidationShell, type ConsolidationShellConfig } from "../../consolidation/ConsolidationShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { WallExtensionCheckCanvas } from "../check/WallExtensionCheckCanvas";
import { WallExtensionCodeMappingCanvas } from "../code-mapping/WallExtensionCodeMappingCanvas";
import { wallExtensionCodeMappingContent } from "../code-mapping/codeMapping.content";
import type { WallExtensionDirection } from "../wallExtensionMaze";
import { wallExtensionConsolidationContent as content } from "./consolidation.content";
import type { WallExtensionConsolidationQuestion, WallExtensionConsolidationSummary } from "./consolidation.types";

type Canvas = Parameters<typeof WallExtensionCodeMappingCanvas>[0]["canvas"];

const directionLabels: Record<WallExtensionDirection, string> = { up: "上", down: "下", left: "左", right: "右" };

const config: ConsolidationShellConfig<typeof content, WallExtensionConsolidationQuestion, WallExtensionConsolidationSummary, Canvas> = {
  content,
  sectionLabel: "棒倒し法の応用問題",
  // 棒倒し法はノード設問で図の上に方向の指示を出す。
  aboveFigure: question => question.kind === "node" ? (
    <Typography component="p" sx={{ textAlign: "center", fontSize: 17, fontWeight: 700, flexShrink: 0, mb: 1 }}>
      方向の指示：{directionLabels[question.direction]}
    </Typography>
  ) : null,
  Figure: ({ question, submit, interactionDisabled }) => question.kind === "parsons" ? null : question.kind === "node"
    ? <WallExtensionCheckCanvas canvas={question.scene} questionId={question.id} cellIds={question.nodeIds}
        onAnswer={submit} disabled={interactionDisabled} />
    : <WallExtensionCheckCanvas canvas={question.scene} onAnswer={() => {}} />,
  reviewContent: wallExtensionCodeMappingContent,
  renderReviewCanvas: canvas => <WallExtensionCodeMappingCanvas canvas={canvas} />,
  buildSummary: (diagnosis, session) => ({
    assessmentEvidence: assessmentEvidence(content, session),
    firstAttemptCorrect: diagnosis.correct,
    totalQuestions: diagnosis.total,
  }),
};

/** embedded / onComplete / onNext は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。
 * このフェーズのリザルトは診断画面そのものなので、完了通知とは別に、診断画面から次へ進む導線（onNext）を足す。
 * 画面の器は共通シェル（ConsolidationShell）へ寄せた（2026-11-28 共通化）。 */
export function WallExtensionConsolidationPreview({ embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel }: LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: WallExtensionConsolidationSummary) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return <ConsolidationShell config={config} embedded={embedded} onLearningEvent={onLearningEvent} active={active}
    onComplete={onComplete} onNext={onNext} nextLabel={nextLabel} />;
}
