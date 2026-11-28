"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningPlayer } from "../../player/LearningPlayer";
import { PlayerPhaseShell } from "../../player/PlayerPhaseShell";
import { WallExtensionMotivationCanvas } from "./WallExtensionMotivationCanvas";
import { wallExtensionMotivationContent } from "./motivation.content";

/** embedded / onComplete は単元フローからの埋め込み用。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。 */
export function WallExtensionMotivationPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: () => void }) {
  return (
    <PlayerPhaseShell embedded={embedded} stageName={wallExtensionMotivationContent.stageName}>
      <LearningPlayer onLearningEvent={onLearningEvent} active={active} content={wallExtensionMotivationContent}
        renderCanvas={(canvas) => <WallExtensionMotivationCanvas canvas={canvas} onExit={onComplete ? () => { onLearningEvent?.({ eventType: "phase_choice", payload: { choice: "continue" } }); onComplete(); } : undefined} />} />
    </PlayerPhaseShell>
  );
}
