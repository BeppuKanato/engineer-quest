"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningPlayer } from "../../player/LearningPlayer";
import { PlayerPhaseShell } from "../../player/PlayerPhaseShell";
import { BinarySearchMotivationCanvas } from "./BinarySearchMotivationCanvas";
import { binarySearchMotivationContent } from "./motivation.content";

/** embedded / onComplete は単元フローからの埋め込み用。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。 */
export function BinarySearchMotivationPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: () => void }) {
  return (
    <PlayerPhaseShell embedded={embedded} stageName={binarySearchMotivationContent.stageName}>
      <LearningPlayer onLearningEvent={onLearningEvent} active={active} content={binarySearchMotivationContent}
        renderCanvas={(canvas) => <BinarySearchMotivationCanvas canvas={canvas} onExit={onComplete ? () => { onLearningEvent?.({ eventType: "phase_choice", payload: { choice: "continue" } }); onComplete(); } : undefined} />} />
    </PlayerPhaseShell>
  );
}
