"use client";

import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps } from "../../unit/LearningUnitPreview";
import { MazeDiggingCheckPreview } from "../check/MazeDiggingCheckPreview";
import { MazeDiggingCodeCheckPreview } from "../code-check/MazeDiggingCodeCheckPreview";
import { MazeDiggingCodeMappingPreview } from "../code-mapping/MazeDiggingCodeMappingPreview";
import { MazeDiggingConsolidationPreview } from "../consolidation/MazeDiggingConsolidationPreview";
import { MazeDiggingExecutionPreview } from "../execution/MazeDiggingExecutionPreview";
import { MazeDiggingImplementationPreview } from "../implementation/MazeDiggingImplementationPreview";
import { mazeDiggingImplementationContent } from "../implementation/implementation.content";
import { MazeDiggingMotivationPreview } from "../motivation/MazeDiggingMotivationPreview";
import { MazeDiggingResultFigure } from "./MazeDiggingResultFigure";
import { UnitFinalResult, UnitResultScreen } from "./UnitResultScreens";
import { mazeDiggingUnitPhases, mazeDiggingUnitTitle, type MazeDiggingUnitPhase } from "./unit.content";
import type { MazeDiggingUnitPhaseSummary } from "./unit.types";

const mazeDiggingUnit = {
  title: mazeDiggingUnitTitle,
  phases: mazeDiggingUnitPhases,
  views: {
    "maze-digging-motivation": MazeDiggingMotivationPreview,
    "maze-digging-execution": MazeDiggingExecutionPreview,
    "maze-digging-check": MazeDiggingCheckPreview,
    "maze-digging-code-mapping": MazeDiggingCodeMappingPreview,
    "maze-digging-code-check": MazeDiggingCodeCheckPreview,
    "maze-digging-consolidation": MazeDiggingConsolidationPreview,
    "maze-digging-implementation": MazeDiggingImplementationPreview,
  },
  resultFigure: <MazeDiggingResultFigure />,
  finalResult: mazeDiggingImplementationContent.result,
  keepHiddenPlayersRunning: true,
  renderResultScreen: ({ phase, summary, onNext, achievements, goalAchievement }) => (
    <UnitResultScreen phase={phase as MazeDiggingUnitPhase} summary={summary as MazeDiggingUnitPhaseSummary | undefined}
      onNext={onNext} achievements={achievements} goalAchievement={goalAchievement} />
  ),
  renderFinalResult: ({ summaries, onReviewPhase, rewards, renderRewards, onShowFeedback, newAchievements, goalAchievement }) => (
    <UnitFinalResult summaries={summaries as Readonly<Record<number, MazeDiggingUnitPhaseSummary>>} onReviewPhase={onReviewPhase}
      rewards={rewards} renderRewards={renderRewards} onShowFeedback={onShowFeedback} newAchievements={newAchievements} goalAchievement={goalAchievement} />
  ),
} satisfies LearningUnitDefinition;

export type MazeDiggingUnitPreviewProps = LearningUnitPreviewProps;

export function MazeDiggingUnitPreview(props: MazeDiggingUnitPreviewProps = {}) {
  return <LearningUnitPreview {...props} unit={mazeDiggingUnit} />;
}
