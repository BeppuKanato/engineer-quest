"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningPlayer } from "../../player/LearningPlayer";
import { PlayerPhaseShell } from "../../player/PlayerPhaseShell";
import { WallExtensionCodeMappingCanvas } from "./WallExtensionCodeMappingCanvas";
import { wallExtensionCodeMappingContent } from "./codeMapping.content";

/** embedded / onComplete / nextLabel は単元フローからの埋め込み用。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。フェーズ4の図とコードの割り付けは CodeMappingStage が担う。 */
export function WallExtensionCodeMappingPreview({ embedded = false, onLearningEvent, active = true, onComplete, nextLabel }: LearningInstrumentation & { embedded?: boolean; onComplete?: () => void; nextLabel?: string }) {
  return (
    <PlayerPhaseShell embedded={embedded} stageName={wallExtensionCodeMappingContent.stageName}>
      <LearningPlayer onLearningEvent={onLearningEvent} active={active} content={wallExtensionCodeMappingContent}
        renderCanvas={(canvas) => <WallExtensionCodeMappingCanvas canvas={canvas} />}
        endAction={onComplete ? { label: nextLabel ?? "次へ進む", onClick: onComplete } : undefined} />
    </PlayerPhaseShell>
  );
}
