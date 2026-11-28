"use client";

import { Box, Button, Typography } from "@mui/material";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";

import {
  activeQuestion, advanceAssessment, answerQuestion, assessmentComplete, assessmentEvidence,
  createAssessmentState, diagnoseAssessment, type AssessmentAnswer, type AssessmentState,
  type DiagnosticAssessment, type ParsonsQuestion,
} from "../assessment/assessment";
import { AnswerFeedbackNotice, useAssessmentFeedback } from "../assessment/AnswerFeedback";
import { AssessmentProgress } from "../assessment/AssessmentProgress";
import { useAssessmentCompletion } from "../assessment/useAssessmentCompletion";
import { DiagnosisResult } from "../app/DiagnosisResult";
import { PhaseNextButton } from "../app/PhaseNextButton";
import { useAssessmentObservation } from "../instrumentation/useAssessmentObservation";
import type { LearningInstrumentation } from "../instrumentation/useLearningVisit";
import type { CanvasSnapshot, LearningContent } from "../player/content.types";
import { playerTokens } from "../player/player.tokens";
import { AssessmentReviewButton } from "../review/AssessmentReviewButton";
import { LearningReviewDialog } from "../review/LearningReviewDialog";
import type { UnitPhaseSummary } from "../unit/unit.types";
import { ParsonsBoard, parsonsQuestionBodySx, type ParsonsCode } from "./ParsonsBoard";

/**
 * フェーズ6（応用問題）の共通の器。
 * 2026-11-28 の共通化で、単元ごとに複製されていた画面（7本）をここへ寄せた。
 * 診断セッション・問題文・選択肢・パーソンズ盤面・診断結果・下部固定ゾーン・
 * 復習ダイアログの配線を共通化し、単元側は題材データと設問の図・復習教材を
 * 差し込むだけにする。見た目と挙動は共通化前の各単元画面と同一に保つ。
 *
 * 単元ごとの差は選言オプションとして残してある（統一で消していない）:
 * - guardSolved: 正解済みの設問へ再回答の試行を足さない入力ロック（BFS のみ無し）。
 * - interaction: 操作不可の判定を「最新の試行が正解」にするか「正解済み」にするか（DFS のみ後者）。
 * - orderFeedbackActive: パーソンズの順序フィードバックを有効化する条件（DFS のみ「試行あり」）。
 * - completionViaHook: 完了通知に useAssessmentCompletion を使うか（DFS のみ）。
 * - diagnosisFooter: 診断後の下部ゾーン（DFS のみ「もう一度解く」を併置する）。
 * - showProgress: 進捗表示を出すか（バブルソートのみ）。
 * - gateReviewOnActive: 復習ダイアログを active のときだけ開くか（DFS のみ）。
 */

/** 器が設問から読み取る形。単元ごとの設問型はこれを満たす範囲で拡張してよい。 */
export type ConsolidationQuestionLike = {
  readonly id: string;
  readonly kind: string;
  readonly prompt: string;
  readonly instruction?: string;
  readonly definitions?: string;
  readonly choices?: readonly { readonly id: string; readonly text: string }[];
  readonly correctFeedback?: string;
  readonly incorrectFeedback?: string;
  readonly reviewStepIds: readonly string[];
  readonly tags: readonly string[];
};

export type ConsolidationContentLike = DiagnosticAssessment & {
  readonly code: ParsonsCode;
  readonly reviewLabel: string;
  readonly completion?: string;
};

export type ConsolidationDiagnosis = NonNullable<ReturnType<typeof diagnoseAssessment>>;

export type ConsolidationShellConfig<TContent extends ConsolidationContentLike, TQuestion, TSummary, TCanvas extends CanvasSnapshot> = {
  readonly content: TContent;
  /** 取り組み中の section の aria-label（例: 「BFSの応用問題」）。結果時は共通文言になる。 */
  readonly sectionLabel: string;
  /** 外側の Box に付ける aria-label（DFS のみ content.stageName を使う）。 */
  readonly outerLabel?: string;
  /** 設問の図。器が用意する 54dvh の枠の中に描く。 */
  readonly Figure: ComponentType<{ question: TQuestion; submit: (answer: AssessmentAnswer) => void; interactionDisabled: boolean }>;
  /** 図の枠自体を出すか（貪欲法は scene を持つ設問だけ図がある）。 */
  readonly hasFigure?: (question: TQuestion) => boolean;
  /** 図の上に置く単元固有の行（棒倒し法の方向指示）。 */
  readonly aboveFigure?: (question: TQuestion) => ReactNode;
  readonly reviewContent: LearningContent<TCanvas>;
  readonly renderReviewCanvas: (canvas: TCanvas) => ReactNode;
  /** 完了通知の要約を作る（effect 方式の単元）。completionViaHook の単元では使わない。 */
  readonly buildSummary?: (diagnosis: ConsolidationDiagnosis, session: AssessmentState) => TSummary;
  readonly completionViaHook?: boolean;
  readonly guardSolved?: boolean;
  readonly interaction?: "attemptCorrect" | "recordSolved";
  readonly orderFeedbackActive?: "attemptCount" | "attempt";
  readonly diagnosisFooter?: "next" | "retryAndNext";
  readonly showProgress?: boolean;
  readonly gateReviewOnActive?: boolean;
};

export type ConsolidationShellProps<TContent extends ConsolidationContentLike, TQuestion, TSummary, TCanvas extends CanvasSnapshot> =
  LearningInstrumentation & {
    config: ConsolidationShellConfig<TContent, TQuestion, TSummary, TCanvas>;
    embedded?: boolean;
    onComplete?: (summary: TSummary) => void;
    onNext?: () => void;
    nextLabel?: string;
    advancePending?: boolean;
    /** 診断結果の中に差し込む要素（DFS の実績表示）。 */
    diagnosisChildren?: ReactNode;
  };

export function ConsolidationShell<TContent extends ConsolidationContentLike, TQuestion, TSummary, TCanvas extends CanvasSnapshot>(
  { config, embedded = false, onLearningEvent, active = true, onComplete, onNext, nextLabel, advancePending = false, diagnosisChildren }: ConsolidationShellProps<TContent, TQuestion, TSummary, TCanvas>,
) {
  const { content } = config;
  const [session, setSession] = useState(() => createAssessmentState(content));
  const [review, setReview] = useState<TQuestion | null>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const completedRef = useRef(false);
  const question = activeQuestion(content, session) as TQuestion | null;
  const view = question as ConsolidationQuestionLike | null;
  const complete = assessmentComplete(content, session);
  useAssessmentObservation(content, session, onLearningEvent, active, (review as ConsolidationQuestionLike | null)?.id);
  useAssessmentFeedback(content, session, active && !review);
  const record = session.records.find(entry => entry.questionId === view?.id);
  const attempt = record?.attempts.at(-1);
  const diagnosis = complete ? diagnoseAssessment(content, session) : null;
  const advanceLabel = session.position === content.questions.length - 1 ? "結果を見る" : "次の問題へ";
  const interactionDisabled = config.interaction === "recordSolved" ? record?.solved === true : attempt?.correct === true;

  const submit = (answer: AssessmentAnswer) => {
    if (!question || !view) return;
    if (config.guardSolved === false) {
      setSession(current => answerQuestion(content, current, view.id, answer));
      return;
    }
    // 正解済みの設問には、古い画面の連打でも試行を足さない（入力ロックと対にする）。
    setSession(current => current.records.find(entry => entry.questionId === view.id)?.solved
      ? current : answerQuestion(content, current, view.id, answer));
  };
  useEffect(() => {
    captionRef.current?.focus({ preventScroll: view?.kind === "parsons" && (record?.attemptCount ?? 0) > 0 });
  }, [question, view?.id, view?.kind, complete, record?.attemptCount]);
  // 診断が出た瞬間だけ単元フローへ通知する（effect 方式）。
  useEffect(() => {
    if (!config.buildSummary) return;
    if (diagnosis && !completedRef.current) {
      completedRef.current = true;
      onComplete?.(config.buildSummary(diagnosis, session));
    }
    if (!diagnosis) completedRef.current = false;
  }, [config, diagnosis, onComplete, session]);
  // DFS のみ、完了通知は共通フック経由（要約の形はフック側で作る）。
  useAssessmentCompletion(
    config.completionViaHook === true && complete,
    diagnosis?.correct ?? 0,
    content.questions.length,
    config.completionViaHook === true ? (onComplete as ((summary: UnitPhaseSummary) => void) | undefined) : undefined,
    assessmentEvidence(content, session),
  );

  const parsons = view?.kind === "parsons"
    ? (question as unknown as ParsonsQuestion & { correctFeedback: string; incorrectFeedback: string; instruction?: string })
    : null;
  const reviewOpen = config.gateReviewOnActive === true ? active && review : review;

  return <Box component={embedded ? "div" : "main"} aria-label={config.outerLabel}
    sx={{ minHeight: embedded ? 0 : "100dvh", height: embedded ? "100%" : undefined, display: "grid", placeItems: "center", bgcolor: playerTokens.background, color: playerTokens.text }}>
    {/* 画面は3段組（Issue #298）: 中央のスクロール領域に問題文・図・指示・選択肢を上から流し、
        再回答の注記と進行ボタンは下部の固定ゾーンに置く。図の高さは設問と viewport だけで決まり、
        テキスト量では変わらない。旧来の marginTop: "auto" による中央寄せ（#327）は廃止した。 */}
    <Box component="section" aria-label={complete ? "応用問題の結果" : config.sectionLabel}
      sx={{ width: embedded ? "100%" : "84vw", height: embedded ? "100%" : "84dvh",
        minHeight: embedded ? 0 : 500, p: 1, display: "flex", flexDirection: "column" }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column",
        ...(view?.kind === "parsons" ? parsonsQuestionBodySx : {}) }}>
        {config.showProgress === true && !complete && <AssessmentProgress position={session.position ?? 0} total={content.questions.length} />}
        <Typography ref={captionRef} component="p" tabIndex={-1} aria-live="polite" aria-atomic="true" sx={{
          color: playerTokens.text, fontWeight: 700, textAlign: "center", fontSize: "clamp(18px, 1.5vw, 30px)",
          minHeight: "3em", flexShrink: 0, display: "grid", alignItems: "center", mb: 1, outline: "none",
          ...(view?.kind === "parsons" ? { minHeight: 0 } : {}),
        }}>{diagnosis ? "応用問題の結果" : view?.prompt}</Typography>
        {!embedded && <AnswerFeedbackNotice assessmentId={content.id} />}
        {question && view && <>
          {config.aboveFigure?.(question)}
          {view.kind !== "parsons" && (config.hasFigure === undefined || config.hasFigure(question)) && <Box sx={{ width: "100%", height: "min(54dvh, 600px)", flexShrink: 0, display: "flex" }}>
            <config.Figure question={question} submit={submit} interactionDisabled={interactionDisabled} />
          </Box>}
          {view.kind !== "parsons" && <Typography component="p" sx={{ textAlign: "center", fontSize: 16, fontWeight: 700, flexShrink: 0, mt: 1, mb: 1 }}>{view.instruction}</Typography>}
          {view.definitions && <Typography component="p" sx={{ textAlign: "center", fontSize: 15, fontWeight: 700, flexShrink: 0, mb: 1 }}>{view.definitions}</Typography>}
          {view.kind === "choice" && <Box role="group" aria-label="解答の選択肢" sx={{ display: "flex", flexShrink: 0, flexWrap: "wrap", gap: 1, justifyContent: "center" }}>
            {(view.choices ?? []).map(choice => <Button key={choice.id} type="button" disableRipple variant="outlined" data-choice-id={choice.id}
              disabled={interactionDisabled}
              onClick={() => submit({ kind: "choice", choiceId: choice.id })} sx={{ border: `2px solid ${playerTokens.focus}`, borderRadius: 999,
                color: playerTokens.text, bgcolor: playerTokens.surface, fontSize: 16, fontWeight: 700, minHeight: 48, px: 2, textTransform: "none",
                "&:hover": { bgcolor: playerTokens.layers.layer0, border: `2px solid ${playerTokens.focus}` } }}>{choice.text}</Button>)}
          </Box>}
          {parsons && <ParsonsBoard key={parsons.id} question={parsons} code={content.code} onAnswer={submit} scrollable disabled={interactionDisabled}
            instruction={parsons.instruction} attemptActions={attempt && {
              correct: attempt.correct, message: attempt.correct ? parsons.correctFeedback : parsons.incorrectFeedback,
              advanceLabel,
              onReview: () => setReview(question),
              onAdvance: () => setSession(current => advanceAssessment(content, current, parsons.id)),
            }}
            orderFeedback={{ solutionLineIds: parsons.correctAnswer.lineIds, interchangeableLineGroups: parsons.interchangeableLineGroups,
              active: config.orderFeedbackActive === "attempt" ? !!attempt : (record?.attemptCount ?? 0) > 0,
              submittedLineIds: attempt?.answer.kind === "order" ? attempt.answer.lineIds : undefined }} />}
        </>}
        {diagnosis && <DiagnosisResult diagnosis={diagnosis} reviewLabel={content.reviewLabel} completion={content.completion}
          onReviewTag={tag => setReview(content.questions.find(item => item.tags.includes(tag)) as TQuestion ?? null)}>
          {diagnosisChildren}
        </DiagnosisResult>}
      </Box>
      {question && view && view.kind !== "parsons" && attempt && <Box sx={{ flexShrink: 0, borderTop: `1px solid ${playerTokens.layers.layer1}`, mt: 1 }}>
        {!attempt.correct && <Typography component="p" sx={{ textAlign: "center", mt: 1, flexShrink: 0 }}>再回答するか、正解していなくても次へ進めます。結果には初回の回答を使います。</Typography>}
        <Box sx={{ mt: 1, flexShrink: 0, display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center" }}>
          {!attempt.correct && <AssessmentReviewButton onClick={() => setReview(question)} label={content.reviewLabel} />}
          <Button variant="contained" onClick={() => setSession(current => advanceAssessment(content, current, view.id))}
            sx={{ minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, bgcolor: playerTokens.focus, color: playerTokens.surface,
              "&:hover": { bgcolor: playerTokens.states.processing.stroke } }}>{advanceLabel}</Button>
        </Box>
      </Box>}
      {config.diagnosisFooter === "retryAndNext"
        ? diagnosis && <Box sx={{ flexShrink: 0, borderTop: `1px solid ${playerTokens.layers.layer1}`, mt: 1, pt: 1, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
            <Button variant="outlined" onClick={() => setSession(createAssessmentState(content))}
              sx={{ color: playerTokens.text, borderColor: playerTokens.control, minHeight: 48 }}>もう一度解く</Button>
            {onNext && <PhaseNextButton label={nextLabel ?? "次へ進む"} disabled={advancePending} onClick={onNext} />}
          </Box>
        : diagnosis && onNext && <Box sx={{ flexShrink: 0, borderTop: `1px solid ${playerTokens.layers.layer1}`, mt: 1, pt: 1, display: "flex", justifyContent: "center" }}>
            <PhaseNextButton label={nextLabel ?? "次へ進む"} onClick={onNext} />
          </Box>}
    </Box>
    {reviewOpen && <LearningReviewDialog onLearningEvent={onLearningEvent} active={active} content={config.reviewContent} stepIds={(review as ConsolidationQuestionLike).reviewStepIds as readonly [string, ...string[]]}
      renderCanvas={config.renderReviewCanvas} onClose={() => setReview(null)} />}
  </Box>;
}
