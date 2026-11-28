"use client";

import { useEffect, useRef, useState } from "react";

import { useAssessmentObservation } from "../instrumentation/useAssessmentObservation";
import type { LearningInstrumentation } from "../instrumentation/useLearningVisit";
import type { UnitPhaseSummary } from "../unit/unit.types";
import { useAssessmentFeedback } from "./AnswerFeedback";
import {
  activeQuestion, advanceAssessment, answerQuestion, assessmentComplete, assessmentEvidence,
  createAssessmentState, type AssessmentAnswer, type AssessmentContent, type AssessmentState,
} from "./assessment";
import { useAssessmentCompletion } from "./useAssessmentCompletion";

/** フェーズ3（動きの確認）・フェーズ5（コードの確認）の組み立てで、単元ごとに意図的に残す挙動差。 */
export type AssessmentPhaseOptions = {
  /**
   * 完了時の解き直しボタンを、埋め込み時だけでなく単独表示でも出す。
   * DFS の確認系だけが単独表示でも出す記録済みの挙動（verifyDfsCheck / verifyDfsCodeCheck が担保）。
   * 他単元は埋め込み時のみ。
   */
  retryOnStandalone?: boolean;
  /** 問題の進み具合（AssessmentProgress）を出す。バブルソートだけが持つ。 */
  showProgress?: boolean;
  /**
   * 完了時のキャプション。content = 教材の completion.caption を使う（既定）。
   * score = 「初回の正解はN問中M問でした。」を組み立てる。DFS の教材は caption を
   * 持たないため、従来どおり組み立て文を使う。
   */
  completionCaption?: "content" | "score";
  /** 復習ダイアログを active なときだけ描画する。DFS の確認系だけの記録済みの挙動。 */
  reviewRequiresActive?: boolean;
  /**
   * コード確認（フェーズ5）で、正解済みの設問への再回答をロックする（送信ガード＋
   * 選択肢の無効化を solved 基準にする）。DFS のコード確認だけの記録済みの挙動。
   * 他単元は従来どおり、最後の試行が正解のときだけ選択肢を無効化し、送信ガードは持たない。
   */
  lockOnSolved?: boolean;
};

/** 完了通知の共通部。単元固有の追加項目（例: バブルソートの eventuallyCorrect）は buildSummary で足す。 */
export type AssessmentPhaseSummaryBase = {
  assessmentEvidence: ReturnType<typeof assessmentEvidence>;
  firstAttemptCorrect: number;
  totalQuestions: number;
};

export type AssessmentPhaseBinding<S> = LearningInstrumentation & {
  embedded?: boolean;
  onComplete?: (summary: S) => void;
  /** 共通の集計に単元固有の項目を足して、単元側の要約型へ変換する。未指定なら共通部だけを渡す。 */
  buildSummary?: (base: AssessmentPhaseSummaryBase, session: AssessmentState) => S;
};

/**
 * フェーズ3・5の組み立ての共通部: セッション状態、観察・フィードバックの配線、
 * 完了通知、回答の送信（正解済みガード付き／なし）、進行、解き直し、復習の開閉。
 * 完了通知は useAssessmentCompletion に統一した（従来は単元ごとに completedRef の
 * 手書き effect と DFS のフック利用が混在していたが、通知条件は同一だった）。
 * 初回正解数は attempts[0] から数える（従来 DFS だけ record.firstCorrect を使っていたが、
 * firstCorrect は初回試行で確定する値なので等価）。
 */
export function useAssessmentPhase<C extends AssessmentContent, S>(content: C, binding: AssessmentPhaseBinding<S>) {
  const { embedded = false, active = true, onLearningEvent, onComplete, buildSummary } = binding;
  const [session, setSession] = useState(() => createAssessmentState(content));
  const [reviewOpen, setReviewOpen] = useState(false);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const question = activeQuestion(content, session);
  const complete = assessmentComplete(content, session);
  useAssessmentObservation(content, session, onLearningEvent, active, reviewOpen ? question?.id : undefined);
  useAssessmentFeedback(content, session, active && !reviewOpen);
  const record = session.records.find(entry => entry.questionId === question?.id);
  const attempt = record?.attempts.at(-1);
  const retry = attempt?.correct === false;
  const firstAttemptCorrect = session.records.filter(entry => entry.attempts[0]?.correct).length;
  const reportComplete = onComplete
    ? (summary: UnitPhaseSummary) => {
        const base: AssessmentPhaseSummaryBase = {
          assessmentEvidence: summary.assessmentEvidence as AssessmentPhaseSummaryBase["assessmentEvidence"],
          firstAttemptCorrect: summary.firstAttemptCorrect ?? firstAttemptCorrect,
          totalQuestions: summary.totalQuestions ?? content.questions.length,
        };
        onComplete(buildSummary ? buildSummary(base, session) : (base as unknown as S));
      }
    : undefined;
  useAssessmentCompletion(complete, firstAttemptCorrect, content.questions.length, reportComplete, assessmentEvidence(content, session));
  useEffect(() => { captionRef.current?.focus(); }, [question?.id, complete, record?.attemptCount]);
  /** 正解済みの設問には、古い画面の連打でも試行を足さない（入力ロックと対にする）。フェーズ3全単元と、lockOnSolved のフェーズ5で使う。 */
  const submit = (answer: AssessmentAnswer) => {
    if (!question) return;
    setSession(current => current.records.find(entry => entry.questionId === question.id)?.solved
      ? current : answerQuestion(content, current, question.id, answer));
  };
  /** 従来のフェーズ5（DFS 以外）の送信: ガードなしでそのまま記録する。 */
  const submitDirect = (answer: AssessmentAnswer) => {
    if (!question) return;
    setSession(current => answerQuestion(content, current, question.id, answer));
  };
  const advance = () => {
    if (!question) return;
    setSession(current => advanceAssessment(content, current, question.id));
  };
  const reset = () => setSession(createAssessmentState(content));
  const caption = complete
    ? null
    : `${retry ? "もう一度、" : ""}${question?.prompt ?? ""}`;
  return {
    embedded, active, session, reviewOpen, setReviewOpen, captionRef,
    question, complete, record, attempt, retry, firstAttemptCorrect,
    submit, submitDirect, advance, reset, caption,
  };
}
