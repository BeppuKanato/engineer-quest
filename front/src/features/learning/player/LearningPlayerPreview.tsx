"use client";

import { scenePreviewContent, stepPreviewContent } from "./content/previewContent";
import { GraphCanvas } from "./GraphCanvas";
import { LearningPlayer } from "./LearningPlayer";
import { PlayerPhaseShell } from "./PlayerPhaseShell";

/** プレイヤー土台の単品プレビュー。枠は PlayerPhaseShell に共通化済み（単独表示は 84vw / 84dvh の内枠）。 */
export function LearningPlayerPreview({ contentId }: { contentId: "step-demo" | "scene-demo" }) {
  const content = contentId === "scene-demo" ? scenePreviewContent : stepPreviewContent;
  return (
    <PlayerPhaseShell>
      <LearningPlayer content={content} renderCanvas={(canvas) => <GraphCanvas canvas={canvas} />} />
    </PlayerPhaseShell>
  );
}
