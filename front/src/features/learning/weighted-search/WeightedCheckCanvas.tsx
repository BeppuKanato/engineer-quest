"use client";

import { CheckCanvasStage } from "../player/CheckCanvasStage";
import type { WeightedNodeId } from "../graphs/weightedSearch";
import { WeightedCanvas, type WeightedCanvasState } from "./WeightedExecutionPreview";

/**
 * 図の拡縮・操作域の確保は共通土台（CheckCanvasStage）が決める。
 * ここは重み付きグラフの図とノードタップだけを持つ。
 * 論理高さは SVG（640x325）に候補リスト等の下段行を加えた概算で、
 * 拡縮は土台の1式だけで決まる。
 */
export function WeightedCheckCanvas({ canvas, questionId, nodeIds, onAnswer, disabled = false }: {
  canvas: WeightedCanvasState;
  questionId?: string;
  nodeIds?: readonly string[];
  onAnswer: (id: WeightedNodeId) => void;
  /** 正解後は選び直せないよう入力を固定する。 */
  disabled?: boolean;
}) {
  return (
    <CheckCanvasStage logicalWidth={640} logicalHeight={430}
      groupLabel={questionId ? "回答の選択肢" : undefined}>
      {() => (
        <WeightedCanvas canvas={canvas} questionMode
          onNode={disabled ? undefined : onAnswer}
          selectable={nodeIds ?? []} />
      )}
    </CheckCanvasStage>
  );
}
