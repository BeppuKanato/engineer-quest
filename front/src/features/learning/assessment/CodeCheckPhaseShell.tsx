"use client";

import { Box, Button, Typography } from "@mui/material";
import { useEffect, useRef, type ReactNode } from "react";

import { playerTokens } from "../player/player.tokens";
import { AssessmentReviewButton } from "../review/AssessmentReviewButton";
import { AnswerFeedbackNotice } from "./AnswerFeedback";
import { AssessmentProgress } from "./AssessmentProgress";
import type { CodeBlankAssessment, CodeBlankQuestion } from "./assessment";
import { useAssessmentPhase, type AssessmentPhaseBinding, type AssessmentPhaseOptions } from "./useAssessmentPhase";

export type CodeCheckPhaseContext<Q extends CodeBlankQuestion = CodeBlankQuestion> = {
  question: Q | null;
};

type CodeCheckContent = CodeBlankAssessment & {
  /** DFS の教材は completion を持たない（完了キャプションは score モードで組み立てる）。 */
  readonly completion?: { readonly caption?: string };
};

/**
 * フェーズ5（コードの確認）の組み立ての器。3段組（#298）のレイアウト、問題文、
 * コード窓（高さ 320px 固定・空欄への寄せ #317）、下部の固定ゾーン
 * （指示・選択肢・注記・復習・進行・解き直し）を担う。
 * 単元側は教材・コード表示・復習ダイアログ・文言だけを差し込む。
 * フェーズ3とは中央の内容と選択肢の置き場が構造的に違うため、器は分ける
 * （判断の根拠は CheckPhaseShell のコメント参照）。
 */
export function CodeCheckPhaseShell<C extends CodeCheckContent, S>({
  content, sectionLabel, resultSectionLabel, outerLabel, instruction, reviewLabel, renderCode, renderReviewDialog, options, ...binding
}: AssessmentPhaseBinding<S> & {
  content: C;
  /** セクションの aria-label（例: 「BFSのコード基本確認」）。 */
  sectionLabel: string;
  /** 完了時のセクションの aria-label（例: 「コードの確認問題の結果」）。 */
  resultSectionLabel: string;
  /** 外側の aria-label。DFS だけ stageName を付けていた従来形を残す場合に指定する。 */
  outerLabel?: string;
  /** 選択肢の上の指示文。教材の instruction を渡す（DFS は教材に無いため従来の固定文を渡す）。 */
  instruction: string;
  /** 復習ボタンのラベル。教材の reviewLabel を渡す（DFS は従来の固定文を渡す）。 */
  reviewLabel: string;
  /** コード表示（単元の CodeDisplay）。空欄は question の lineId / blank から組み立てる。 */
  renderCode: (context: CodeCheckPhaseContext<C["questions"][number]>) => ReactNode;
  /** 復習ダイアログ（単元のコード対応教材とキャンバスで組み立てる）。 */
  renderReviewDialog: (context: { question: C["questions"][number]; onClose: () => void }) => ReactNode;
  options?: AssessmentPhaseOptions;
}) {
  const phase = useAssessmentPhase(content, binding);
  const { embedded, session, question, complete, record, attempt, retry } = phase;
  const codeRef = useRef<HTMLDivElement>(null);
  // 空欄が視界の外にあるときだけ、縦横それぞれ空欄が中央に来るよう寄せる（#317）。
  useEffect(() => {
    const host = codeRef.current;
    if (!host) return;
    const showBlank = () => {
      const blank = host.querySelector<HTMLElement>('[aria-label="空欄"]');
      if (!blank) return;
      const box = host.getBoundingClientRect(), hole = blank.getBoundingClientRect();
      if (host.scrollWidth > host.clientWidth) {
        host.scrollLeft += hole.left - box.left - (host.clientWidth - hole.width) / 2;
      }
      if (host.scrollHeight > host.clientHeight) {
        host.scrollTop += hole.top - box.top - (host.clientHeight - hole.height) / 2;
      }
    };
    showBlank();
    const observer = new ResizeObserver(showBlank);
    observer.observe(host);
    return () => observer.disconnect();
  }, [question?.id]);

  const completionCaption = options?.completionCaption === "score"
    ? `初回の正解は${content.questions.length}問中${phase.firstAttemptCorrect}問でした。`
    : (content.completion?.caption ?? "");
  const caption = complete ? completionCaption : (phase.caption ?? "");
  const choiceDisabled = options?.lockOnSolved ? record?.solved === true : attempt?.correct === true;
  const answer = options?.lockOnSolved ? phase.submit : phase.submitDirect;
  const showReview = phase.reviewOpen && question && (!options?.reviewRequiresActive || phase.active);

  return <Box component={embedded ? "div" : "main"} aria-label={outerLabel}
    sx={{ minHeight: embedded ? 0 : "100dvh", height: embedded ? "100%" : undefined, display: "grid", placeItems: "center", bgcolor: playerTokens.background, color: playerTokens.text }}>
    <Box component="section" aria-label={complete ? resultSectionLabel : sectionLabel}
      sx={{ width: embedded ? "100%" : "84vw", height: embedded ? "100%" : "84dvh", minHeight: 0, p: 1, display: "flex", flexDirection: "column" }}>
      {/* 3段組（#298）: 中央はスクロール領域。問題文とコード窓はここに置き、
          コード窓の高さは 320px の固定。窓の内側スクロールと空欄への寄せは維持する。 */}
      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {options?.showProgress && !complete && <AssessmentProgress position={session.position ?? 0} total={content.questions.length} />}
        <Typography ref={phase.captionRef} component="p" tabIndex={-1} aria-live="polite" aria-atomic="true" sx={{
          color: playerTokens.text, fontWeight: 700, textAlign: "center", fontSize: "clamp(18px, 1.5vw, 30px)", mb: 2, outline: "none", flexShrink: 0,
        }}>{caption}</Typography>
        {!embedded && <AnswerFeedbackNotice assessmentId={content.id} />}
        {question ? <Box ref={codeRef} sx={{ width: "100%", height: 320, flexShrink: 0, overflow: "auto", py: 1 }}>
            <Box sx={{ width: "max-content", minWidth: "100%", minHeight: "100%", display: "flex" }}>
              <Box sx={{ margin: "auto" }}>
                {renderCode({ question: question as C["questions"][number] })}
              </Box>
            </Box>
          </Box> : <Box sx={{ height: 320, flexShrink: 0 }} />}
      </Box>
      {/* 下部の固定ゾーン（#298）: 指示・選択肢・注記・進行操作は常時表示する。 */}
      <Box sx={{ flexShrink: 0, display: "flex", flexDirection: "column", borderTop: `1px solid ${playerTokens.layers.layer1}`, mt: 1, pt: 1 }}>
        {question && <>
          <Typography component="p" sx={{ textAlign: "center", fontSize: 16, mt: 1, mb: 1 }}>{instruction}</Typography>
          <Box role="group" aria-label="空欄に入るコードの選択肢" sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", justifyContent: "center" }}>
            {question.choices.map(choice => <Button key={choice.id} type="button" variant="outlined" disableRipple disabled={choiceDisabled}
              aria-label={`${choice.text}を選ぶ`} onClick={() => answer({ kind: "choice", choiceId: choice.id })}
              sx={{ border: `2px solid ${playerTokens.focus}`, borderRadius: 999, color: playerTokens.text, bgcolor: playerTokens.surface,
                minWidth: 120, minHeight: 48, px: 2, fontSize: 18, fontFamily: "monospace", textTransform: "none",
                "&:hover": { bgcolor: playerTokens.layers.layer0, border: `2px solid ${playerTokens.focus}` },
                "&:focus-visible": { outline: `3px solid ${playerTokens.control}`, outlineOffset: 2 } }}>{choice.text}</Button>)}
          </Box>
        </>}
        {retry && <Typography component="p" sx={{ textAlign: "center", mt: 1 }}>再回答するか、正解していなくても次へ進めます。結果には初回の回答を使います。</Typography>}
        <Box sx={{ minHeight: 44, display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center", alignItems: "center", mt: 1 }}>
          {retry && <AssessmentReviewButton onClick={() => phase.setReviewOpen(true)} label={reviewLabel} />}
          {attempt && question && <Button variant="contained" onClick={phase.advance}
            sx={{ minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, bgcolor: playerTokens.focus, color: playerTokens.surface,
              "&:hover": { bgcolor: playerTokens.states.processing.stroke } }}>{session.position === content.questions.length - 1 ? "結果を見る" : "次の問題へ"}</Button>}
          {(embedded || options?.retryOnStandalone) && complete && <Button variant="outlined" onClick={phase.reset}
            sx={{ color: playerTokens.text, borderColor: playerTokens.control, minHeight: 44 }}>もう一度解く</Button>}
        </Box>
      </Box>
    </Box>
    {showReview && renderReviewDialog({ question: question as C["questions"][number], onClose: () => phase.setReviewOpen(false) })}
  </Box>;
}
