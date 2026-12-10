"use client";

import { Box, Button, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { playerTokens } from "../player/player.tokens";
import { AssessmentReviewButton } from "../review/AssessmentReviewButton";
import { AnswerFeedbackNotice } from "./AnswerFeedback";
import { AssessmentProgress } from "./AssessmentProgress";
import type { AssessmentContent, ChoiceQuestion, NodeTapQuestion } from "./assessment";
import { useAssessmentPhase, type AssessmentPhaseBinding, type AssessmentPhaseOptions } from "./useAssessmentPhase";

/** 単元側が差し込む描画へ渡す、現在の設問まわりの文脈。Q は単元の設問型（状況文などの追加項目を保持する）。 */
export type CheckPhaseContext<Q> = {
  question: Q | null;
  choiceQuestion: Extract<Q, ChoiceQuestion> | null;
  nodeQuestion: Extract<Q, NodeTapQuestion> | null;
  submit: (answer: import("./assessment").AssessmentAnswer) => void;
  /** 正解済みの設問では図・選択肢の入力を止める（従来全単元共通）。 */
  disabled: boolean;
};

type CheckContent = AssessmentContent & {
  readonly completion: { readonly stepId: string; readonly caption?: string };
};

/**
 * フェーズ3（動きの確認）の組み立ての器。3段組（#298）のレイアウト、問題文、
 * 選択肢ボタン、下部の固定ゾーン（再回答の注記・復習・進行・解き直し）を担う。
 * 単元側は教材・図の描画・復習ダイアログ・指示文だけを差し込む。
 * フェーズ5とは中央の内容（図＋タップ／選択肢 vs コード窓）と選択肢の置き場
 * （スクロール領域内 vs 下部固定ゾーン）が構造的に違うため、器は分ける。
 */
export function CheckPhaseShell<C extends CheckContent, S>({
  content, sectionLabel, outerLabel, instruction, renderCanvas, renderReviewDialog,
  renderAfterCaption, renderAfterInstruction, options, ...binding
}: AssessmentPhaseBinding<S> & {
  content: C;
  /** セクションの aria-label（例: 「BFSの動きの確認問題」）。 */
  sectionLabel: string;
  /** 外側の aria-label。DFS だけ stageName を付けていた従来形を残す場合に指定する。 */
  outerLabel?: string;
  /** 図の操作指示（選択肢設問かタップ設問かで単元ごとに文言が違う）。 */
  instruction: ReactNode | ((context: CheckPhaseContext<C["questions"][number]>) => ReactNode);
  /** 図の描画（単元の CheckCanvas）。枠はスクロール領域の残りの高さいっぱいに広がる。 */
  renderCanvas: (context: CheckPhaseContext<C["questions"][number]>) => ReactNode;
  /** 復習ダイアログ（単元の実行教材とキャンバスで組み立てる）。 */
  renderReviewDialog: (context: { question: C["questions"][number]; onClose: () => void }) => ReactNode;
  /** 問題文の直後に置く単元固有の表示（例: バブルソート・棒倒し法の状況文）。 */
  renderAfterCaption?: (context: CheckPhaseContext<C["questions"][number]>) => ReactNode;
  /** 指示文の直後に置く単元固有の表示（例: 棒倒し法の方向の指示）。 */
  renderAfterInstruction?: (context: CheckPhaseContext<C["questions"][number]>) => ReactNode;
  options?: AssessmentPhaseOptions;
}) {
  const phase = useAssessmentPhase(content, binding);
  const { embedded, session, question, complete, attempt, retry } = phase;
  const choiceQuestion = question && "kind" in question && "choices" in question ? (question as ChoiceQuestion) : null;
  const nodeQuestion = question && !("kind" in question) ? question : null;
  const context: CheckPhaseContext<C["questions"][number]> = {
    question,
    choiceQuestion: choiceQuestion as CheckPhaseContext<C["questions"][number]>["choiceQuestion"],
    nodeQuestion: nodeQuestion as CheckPhaseContext<C["questions"][number]>["nodeQuestion"],
    submit: phase.submit,
    disabled: attempt?.correct === true,
  };
  const completionCaption = options?.completionCaption === "score"
    ? `初回の正解は${content.questions.length}問中${phase.firstAttemptCorrect}問でした。`
    : (content.completion.caption ?? "");
  const caption = complete ? completionCaption : (phase.caption ?? "");
  const showReview = phase.reviewOpen && question && (!options?.reviewRequiresActive || phase.active);

  return <Box component={embedded ? "div" : "main"} aria-label={outerLabel}
    sx={{ minHeight: embedded ? 0 : "100dvh", height: embedded ? "100%" : undefined, minWidth: 0, width: "100%", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", placeItems: "center", bgcolor: playerTokens.background, color: playerTokens.text }}>
    <Box component="section" aria-label={sectionLabel}
      sx={{ width: embedded ? "100%" : { xs: "100%", sm: "84vw" }, maxWidth: "100%", minWidth: 0, height: embedded ? "100%" : "84dvh", minHeight: embedded ? 0 : 500, p: 1, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
      {/* 3段組（#298）: 中央はスクロール領域。本文（問題文・図・指示・選択肢）はここに上から流れ、
          図の枠は残りの高さいっぱいに広がる（2026-12-03 所有者レビュー C1：
          フェーズ1と比べて図が小さいという指摘。固定高さ min(54dvh, 600px) は廃止）。 */}
      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {options?.showProgress && !complete && <AssessmentProgress position={session.position ?? 0} total={content.questions.length} />}
        <Typography ref={phase.captionRef} component="p" tabIndex={-1} aria-live="polite" aria-atomic="true" sx={{
          color: playerTokens.text, fontWeight: 700, textAlign: "center", fontSize: "clamp(18px, 1.5vw, 30px)",
          minHeight: "3em", flexShrink: 0, display: "grid", alignItems: "center", mb: 1, outline: "none",
        }}>{caption}</Typography>
        {renderAfterCaption?.(context)}
        {!embedded && <AnswerFeedbackNotice assessmentId={content.id} />}
        {question && <Typography component="p" sx={{ textAlign: "center", fontSize: 15, flexShrink: 0, mb: 1 }}>
          {typeof instruction === "function" ? (instruction as (context: CheckPhaseContext<C["questions"][number]>) => ReactNode)(context) : instruction}
        </Typography>}
        {renderAfterInstruction?.(context)}
        <Box sx={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
          {renderCanvas(context)}
        </Box>
        {choiceQuestion && <Box role="group" aria-label="解答の選択肢" sx={{ display: "flex", flexShrink: 0, flexWrap: "wrap", gap: 1, justifyContent: "center", mt: 1 }}>
          {choiceQuestion.choices.map(choice => <Button key={choice.id} type="button" disableRipple variant="outlined" data-choice-id={choice.id}
            disabled={attempt?.correct === true}
            onClick={() => phase.submit({ kind: "choice", choiceId: choice.id })} sx={{ border: `2px solid ${playerTokens.focus}`, borderRadius: 999,
              color: playerTokens.text, bgcolor: playerTokens.surface, fontSize: 16, fontWeight: 700, minHeight: 48, px: 2, textTransform: "none",
              "&:hover": { bgcolor: playerTokens.layers.layer0, border: `2px solid ${playerTokens.focus}` } }}>{choice.text}</Button>)}
        </Box>}
      </Box>
      {/* 下部の固定ゾーン: 再回答の注記と進行操作は常時表示し、スクロールなしで押せる。 */}
      <Box sx={{ flexShrink: 0, borderTop: `1px solid ${playerTokens.layers.layer1}`, mt: 1, pt: 1 }}>
        {retry && <Typography component="p" sx={{ textAlign: "center", mt: 1, flexShrink: 0 }}>再回答するか、正解していなくても次へ進めます。結果には初回の回答を使います。</Typography>}
        <Box sx={{ minHeight: 44, mt: 1, flexShrink: 0, display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center", alignItems: "center" }}>
          {retry && <AssessmentReviewButton onClick={() => phase.setReviewOpen(true)} label="該当ステップの動きを確認する" />}
          {attempt && question && <Button variant="contained" onClick={phase.advance}
            sx={{ minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, bgcolor: playerTokens.focus, color: playerTokens.surface,
              "&:hover": { bgcolor: playerTokens.states.processing.stroke } }}>{session.position === content.questions.length - 1 ? "結果を見る" : "次の問題へ"}</Button>}
          {(embedded || options?.retryOnStandalone) && complete && <Button variant="outlined" onClick={phase.reset}
            sx={{ color: playerTokens.text, borderColor: playerTokens.control, minHeight: 44 }}>もう一度解く</Button>}
        </Box>
      </Box>
    </Box>
    {showReview && question && renderReviewDialog({ question, onClose: () => phase.setReviewOpen(false) })}
  </Box>;
}
