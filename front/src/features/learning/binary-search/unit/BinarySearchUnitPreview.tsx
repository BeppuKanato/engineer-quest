"use client";

import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps } from "../../unit/LearningUnitPreview";
import { bridgeOptionalPhaseId } from "../../unit/optionalPhases";
import { BinarySearchCheckPreview } from "../check/BinarySearchCheckPreview";
import { BinarySearchCodeCheckPreview } from "../code-check/BinarySearchCodeCheckPreview";
import { BinarySearchCodeMappingPreview } from "../code-mapping/BinarySearchCodeMappingPreview";
import { BinarySearchConsolidationPreview } from "../consolidation/BinarySearchConsolidationPreview";
import { BinarySearchExecutionPreview } from "../execution/BinarySearchExecutionPreview";
import { BinarySearchImplementationPreview } from "../implementation/BinarySearchImplementationPreview";
import { binarySearchImplementationContent } from "../implementation/implementation.content";
import { BinarySearchMotivationPreview } from "../motivation/BinarySearchMotivationPreview";
import { BinarySearchResultFigure } from "./BinarySearchResultFigure";
import { UnitFinalResult, UnitResultScreen } from "./UnitResultScreens";
import { binarySearchUnitPhases, binarySearchUnitTitle } from "./unit.content";
import type { BinarySearchUnitPhase } from "./unit.content";
import type { BinarySearchUnitPhaseSummary } from "./unit.types";

const binarySearchUnit = {
  title: binarySearchUnitTitle,
  phases: binarySearchUnitPhases,
  views: {
    "binary-search-motivation": BinarySearchMotivationPreview,
    "binary-search-execution": BinarySearchExecutionPreview,
    "binary-search-check": BinarySearchCheckPreview,
    "binary-search-code-mapping": BinarySearchCodeMappingPreview,
    "binary-search-code-check": BinarySearchCodeCheckPreview,
    "binary-search-consolidation": BinarySearchConsolidationPreview,
    "binary-search-implementation": BinarySearchImplementationPreview,
  },
  resultFigure: <BinarySearchResultFigure />,
  finalResult: binarySearchImplementationContent.result,
  optionalPhaseIds: [bridgeOptionalPhaseId],
  keepHiddenPlayersRunning: true,
  // 結果画面は単元専用の UnitResultScreens（到達図を内包する確定形）を差し込む。
  renderResultScreen: ({ phase, summary, onNext, achievements, goalAchievement }) => (
    <UnitResultScreen phase={phase as BinarySearchUnitPhase} summary={summary as BinarySearchUnitPhaseSummary | undefined}
      onNext={onNext} achievements={achievements} goalAchievement={goalAchievement} />
  ),
  renderFinalResult: ({ summaries, onReviewPhase, rewards, renderRewards, onShowFeedback, newAchievements, goalAchievement }) => (
    <UnitFinalResult summaries={summaries as Readonly<Record<number, BinarySearchUnitPhaseSummary>>} onReviewPhase={onReviewPhase}
      rewards={rewards} renderRewards={renderRewards} onShowFeedback={onShowFeedback} newAchievements={newAchievements} goalAchievement={goalAchievement} />
  ),
} satisfies LearningUnitDefinition;

export type BinarySearchUnitPreviewProps = LearningUnitPreviewProps;

export function BinarySearchUnitPreview(props: BinarySearchUnitPreviewProps = {}) {
  return <LearningUnitPreview {...props} unit={binarySearchUnit} />;
}

