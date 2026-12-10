"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningPlayer } from "../../player/LearningPlayer";
import { PlayerPhaseShell } from "../../player/PlayerPhaseShell";
import { DfsExecutionCanvas } from "./DfsExecutionCanvas";
import { dfsExecutionContent } from "./execution.content";

/** embedded / onComplete / nextLabel は単元フローからの埋め込み用。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。 */
export function DfsExecutionPreview({ embedded = false, onLearningEvent, active = true, onComplete, nextLabel }: LearningInstrumentation & { embedded?: boolean; onComplete?: () => void; nextLabel?: string } = {}) {
  return (
    <PlayerPhaseShell embedded={embedded} stageName={dfsExecutionContent.stageName}>
      <LearningPlayer onLearningEvent={onLearningEvent} active={active} content={dfsExecutionContent}
        renderCanvas={(canvas) => <DfsExecutionCanvas canvas={canvas} />}
        endAction={onComplete ? { label: nextLabel ?? "次へ進む", onClick: onComplete } : undefined} />
    </PlayerPhaseShell>
  );
}
