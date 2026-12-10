"use client";

import { Typography } from "@mui/material";

import { CheckPhaseShell } from "../../assessment/CheckPhaseShell";
import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { LearningReviewDialog } from "../../review/LearningReviewDialog";
import { getLearningStep } from "../../review/reviewContent";
import { WallExtensionExecutionCanvas } from "../execution/WallExtensionExecutionCanvas";
import { wallExtensionExecutionContent } from "../execution/execution.content";
import { getWallExtensionCheckScene, wallExtensionCheckContent } from "./check.content";
import type { WallExtensionCheckSummary } from "./check.types";
import { WallExtensionCheckCanvas } from "./WallExtensionCheckCanvas";
import type { WallExtensionDirection } from "../wallExtensionMaze";

const directionLabels: Record<WallExtensionDirection, string> = { up: "上", down: "下", left: "左", right: "右" };

/** embedded / onComplete は単元フロー接続（後続Issue）からの埋め込み用。未指定なら単品ページとして従来どおり動く。組み立ては CheckPhaseShell（assessment/）に共通化し、ここは単元の差し込みだけを持つ。 */
export function WallExtensionCheckPreview({ embedded = false, onLearningEvent, active = true, onComplete }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: WallExtensionCheckSummary) => void }) {
  return <CheckPhaseShell content={wallExtensionCheckContent} embedded={embedded} active={active} onLearningEvent={onLearningEvent} onComplete={onComplete}
    sectionLabel="棒倒し法の動きの確認問題"
    instruction={ctx => ctx.choiceQuestion ? "当てはまるボタンをタップして答えよう" : "盤面のマスをタップして答えよう"}
    renderCanvas={ctx => {
      const completionStep = getLearningStep(wallExtensionExecutionContent, wallExtensionCheckContent.completion.stepId);
      const scene = ctx.question ? getWallExtensionCheckScene(ctx.question) : completionStep.canvas;
      return <WallExtensionCheckCanvas canvas={scene} questionId={ctx.nodeQuestion?.id} cellIds={ctx.nodeQuestion?.nodeIds}
        onAnswer={ctx.submit} disabled={ctx.disabled} />;
    }}
    renderAfterCaption={ctx => ctx.question ? <Typography component="p" sx={{ textAlign: "center", fontSize: 15, flexShrink: 0, mb: 1 }}>
          {ctx.question.situation}
        </Typography> : null}
    renderAfterInstruction={ctx => ctx.nodeQuestion?.direction ? <Typography component="p" sx={{ textAlign: "center", fontSize: 17, fontWeight: 700, flexShrink: 0, mb: 1 }}>
          方向の指示：{directionLabels[ctx.nodeQuestion.direction]}
        </Typography> : null}
    renderReviewDialog={({ question, onClose }) => <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={wallExtensionExecutionContent} stepIds={question.reviewStepIds}
      renderCanvas={canvas => <WallExtensionExecutionCanvas canvas={canvas} />} onClose={onClose} />}
  />;
}
