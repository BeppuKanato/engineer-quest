"use client";

import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps } from "../../unit/LearningUnitPreview";
import { BubbleSortCheckPreview } from "../check/BubbleSortCheckPreview";
import { BubbleSortCodeCheckPreview } from "../code-check/BubbleSortCodeCheckPreview";
import { BubbleSortCodeMappingPreview } from "../code-mapping/BubbleSortCodeMappingPreview";
import { BubbleSortConsolidationPreview } from "../consolidation/BubbleSortConsolidationPreview";
import { BubbleSortExecutionPreview } from "../execution/BubbleSortExecutionPreview";
import { BubbleSortImplementationPreview } from "../implementation/BubbleSortImplementationPreview";
import { bubbleSortImplementationContent } from "../implementation/implementation.content";
import { BubbleSortMotivationPreview } from "../motivation/BubbleSortMotivationPreview";
import { BubbleSortResultFigure } from "./BubbleSortResultFigure";
import { buildCodeBlankScene } from "./CodeBlankScene";
import { buildConsolidationScene } from "./ConsolidationScene";
import { buildCorrectedScene } from "./CorrectedScene";
import { PhaseResultHeader, PhaseResultSummaryLine, UnitFinalResult, UnitResultScreen, UnitResultSummaryLine } from "./UnitResultScreens";
import { bubbleSortUnitPhases, bubbleSortUnitTitle, type BubbleSortUnitPhase } from "./unit.content";
import type { BubbleSortUnitPhaseSummary } from "./unit.types";

const bubbleSortUnit = {
  title: bubbleSortUnitTitle,
  phases: bubbleSortUnitPhases,
  views: {
    "bubble-sort-motivation": BubbleSortMotivationPreview,
    "bubble-sort-execution": BubbleSortExecutionPreview,
    "bubble-sort-check": BubbleSortCheckPreview,
    "bubble-sort-code-mapping": BubbleSortCodeMappingPreview,
    "bubble-sort-code-check": BubbleSortCodeCheckPreview,
    "bubble-sort-consolidation": BubbleSortConsolidationPreview,
    "bubble-sort-implementation": BubbleSortImplementationPreview,
  },
  resultFigure: <BubbleSortResultFigure />,
  finalResult: bubbleSortImplementationContent.result,
  keepHiddenPlayersRunning: true,
  // 結果画面は確定形の原型（単元専用 UnitResultScreens）を差し込む。次ボタン名も渡す。
  renderResultScreen: ({ phase, summary, onNext, nextLabel, achievements, goalAchievement }) => (
    <UnitResultScreen phase={phase as BubbleSortUnitPhase} summary={summary as BubbleSortUnitPhaseSummary | undefined}
      onNext={onNext} nextLabel={nextLabel} achievements={achievements} goalAchievement={goalAchievement} />
  ),
  renderFinalResult: ({ summaries, onReviewPhase, rewards, renderRewards, onShowFeedback, newAchievements, goalAchievement, staged, finalUnlockCount }) => (
    <UnitFinalResult summaries={summaries as Readonly<Record<number, BubbleSortUnitPhaseSummary>>} onReviewPhase={onReviewPhase}
      rewards={rewards} renderRewards={renderRewards} onShowFeedback={onShowFeedback} newAchievements={newAchievements} goalAchievement={goalAchievement}
      staged={staged} newAchievementCount={finalUnlockCount} />
  ),
  // フィードバック画面の頭は結果の祝祭ヘッダーが担う。フェーズ6は診断画面そのものが
  // リザルトなのでヘッダーは付けず、要約行だけを渡す（フォーク時の設計どおり）。
  feedbackHeader: ({ phase, summary, achievements, goalAchievement }) => (
    phase.phase === 3 || phase.phase === 5 ? (
      <PhaseResultHeader phase={phase as BubbleSortUnitPhase} summary={summary as BubbleSortUnitPhaseSummary | undefined}
        achievements={achievements} goalAchievement={goalAchievement} />
    ) : undefined
  ),
  feedbackSummary: ({ phase, summary }) => (
    phase.phase === 3 || phase.phase === 5 || phase.phase === 6 ? (
      <PhaseResultSummaryLine summary={summary as BubbleSortUnitPhaseSummary | undefined} />
    ) : undefined
  ),
  // ログと結び付けた場面は、形が作れるフェーズだけ（3=直した場面、5=コード空欄、6=応用）。
  feedbackScene: ({ index, summary }) => (
    index === 2 ? buildCorrectedScene(summary as BubbleSortUnitPhaseSummary | undefined) ?? undefined
      : index === 4 ? buildCodeBlankScene(summary as BubbleSortUnitPhaseSummary | undefined) ?? undefined
      : index === 5 ? buildConsolidationScene(summary as BubbleSortUnitPhaseSummary | undefined) ?? undefined
      : undefined
  ),
  unitFeedbackSummary: summaries => (
    <UnitResultSummaryLine summaries={summaries as Readonly<Record<number, BubbleSortUnitPhaseSummary>>} />
  ),
  // 保存確定後は結果画面を経由せずフィードバック画面へ直接移る（確定形）。
  directFeedbackOnResultComplete: true,
} satisfies LearningUnitDefinition;

export type BubbleSortUnitPreviewProps = LearningUnitPreviewProps;

export function BubbleSortUnitPreview(props: BubbleSortUnitPreviewProps = {}) {
  return <LearningUnitPreview {...props} unit={bubbleSortUnit} />;
}
