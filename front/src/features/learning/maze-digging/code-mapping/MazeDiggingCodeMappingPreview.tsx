"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningPlayer } from "../../player/LearningPlayer";
import { PlayerPhaseShell } from "../../player/PlayerPhaseShell";
import { MazeDiggingCodeMappingCanvas } from "./MazeDiggingCodeMappingCanvas";
import { mazeDiggingCodeMappingContent } from "./codeMapping.content";

/** embedded / onComplete / nextLabel は単元フローからの埋め込み用。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。フェーズ4の図とコードの割り付けは CodeMappingStage が担う。 */
export function MazeDiggingCodeMappingPreview({ embedded = false, onLearningEvent, active = true, onComplete, nextLabel }: LearningInstrumentation & { embedded?: boolean; onComplete?: () => void; nextLabel?: string }) {
  return (
    <PlayerPhaseShell embedded={embedded} stageName={mazeDiggingCodeMappingContent.stageName}>
      <LearningPlayer onLearningEvent={onLearningEvent} active={active} content={mazeDiggingCodeMappingContent}
        renderCanvas={(canvas) => <MazeDiggingCodeMappingCanvas canvas={canvas} />}
        endAction={onComplete ? { label: nextLabel ?? "次へ進む", onClick: onComplete } : undefined} />
    </PlayerPhaseShell>
  );
}
