"use client";

import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps } from "../../unit/LearningUnitPreview";
import { GreedyCoinsCheckPreview } from "../check/GreedyCoinsCheckPreview";
import { GreedyCoinsCodeCheckPreview } from "../code-check/GreedyCoinsCodeCheckPreview";
import { GreedyCoinsCodeMappingPreview } from "../code-mapping/GreedyCoinsCodeMappingPreview";
import { GreedyCoinsConsolidationPreview } from "../consolidation/GreedyCoinsConsolidationPreview";
import { GreedyCoinsExecutionPreview } from "../execution/GreedyCoinsExecutionPreview";
import { GreedyCoinsImplementationPreview } from "../implementation/GreedyCoinsImplementationPreview";
import { greedyCoinsImplementationContent } from "../implementation/implementation.content";
import { GreedyCoinsMotivationPreview } from "../motivation/GreedyCoinsMotivationPreview";
import { GreedyCoinsResultFigure } from "./GreedyCoinsResultFigure";
import { UnitFinalResult, UnitResultScreen } from "./UnitResultScreens";
import { greedyCoinsUnitPhases, greedyCoinsUnitTitle, type GreedyCoinsUnitPhase } from "./unit.content";
import type { GreedyCoinsUnitPhaseSummary } from "./unit.types";

const greedyCoinsUnit = {
  title: greedyCoinsUnitTitle,
  phases: greedyCoinsUnitPhases,
  views: {
    "greedy-coins-motivation": GreedyCoinsMotivationPreview,
    "greedy-coins-execution": GreedyCoinsExecutionPreview,
    "greedy-coins-check": GreedyCoinsCheckPreview,
    "greedy-coins-code-mapping": GreedyCoinsCodeMappingPreview,
    "greedy-coins-code-check": GreedyCoinsCodeCheckPreview,
    "greedy-coins-consolidation": GreedyCoinsConsolidationPreview,
    "greedy-coins-implementation": GreedyCoinsImplementationPreview,
  },
  resultFigure: <GreedyCoinsResultFigure />,
  finalResult: greedyCoinsImplementationContent.result,
  keepHiddenPlayersRunning: true,
  renderResultScreen: ({ phase, summary, onNext, achievements }) => (
    <UnitResultScreen phase={phase as GreedyCoinsUnitPhase} summary={summary as GreedyCoinsUnitPhaseSummary | undefined}
      onNext={onNext} achievements={achievements} />
  ),
  renderFinalResult: ({ summaries, onReviewPhase, rewards, renderRewards, onShowFeedback, newAchievements }) => (
    <UnitFinalResult summaries={summaries as Readonly<Record<number, GreedyCoinsUnitPhaseSummary>>} onReviewPhase={onReviewPhase}
      rewards={rewards} renderRewards={renderRewards} onShowFeedback={onShowFeedback} newAchievements={newAchievements} />
  ),
} satisfies LearningUnitDefinition;

export type GreedyCoinsUnitPreviewProps = LearningUnitPreviewProps;

export function GreedyCoinsUnitPreview(props: GreedyCoinsUnitPreviewProps = {}) {
  return <LearningUnitPreview {...props} unit={greedyCoinsUnit} />;
}
