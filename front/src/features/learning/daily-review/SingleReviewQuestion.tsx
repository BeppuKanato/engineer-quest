"use client";
import { Box, Button, Stack, Typography } from "@mui/material";
import { useRef, useState, type ReactNode } from "react";
import { answerQuestion, createAssessmentState, type AssessmentAnswer } from "../assessment/assessment";
import { AnswerFeedbackNotice, useAssessmentFeedback } from "../assessment/AnswerFeedback";
import { singleReviewContent, type ReviewMaterial } from "./reviewMaterials";

/**
 * 学習済みの1問を、元の図のまま1回だけ解く表示（今日の復習と問題集で共用）。
 * 判定は既存の answerQuestion、正誤表示と音は useAssessmentFeedback。
 * 初回の回答で入力を固め、結果を onAnswered で渡す。保存と結果の文言は呼び出し側が children で出す。
 */
export function SingleReviewQuestion({ material, contentId, scope, onAnswered, children }: {
  material: ReviewMaterial;
  /** 1問セッションの識別子（今日の復習の行 ID、問題集の項目 ID）。 */
  contentId: string;
  /** セッション ID の接頭辞。既定は今日の復習。 */
  scope?: string;
  onAnswered: (correct: boolean) => void;
  children?: ReactNode;
}) {
  const [content] = useState(() => singleReviewContent(material, contentId, scope));
  const [session, setSession] = useState(() => createAssessmentState(content));
  const locked = useRef(false);
  const attempt = session.records[0]?.attempts[0];
  useAssessmentFeedback(content, session);
  const submit = (answer: AssessmentAnswer) => {
    if (locked.current) return;
    const next = answerQuestion(content, session, material.questionId, answer);
    const result = next.records[0]?.attempts[0];
    if (!result) return;
    locked.current = true; setSession(next); onAnswered(result.correct);
  };
  const question = material.question;
  return <Stack spacing={2}>
    <Typography variant="h5" component="h2" sx={{ fontSize: "clamp(20px, 2vw, 30px)", textAlign: "center" }}>{question.prompt}</Typography>
    <AnswerFeedbackNotice assessmentId={content.id} />
    <Box sx={{ width: "100%", minWidth: 0, height: "kind" in question && question.kind === "parsons" ? "auto" : "clamp(320px, 54dvh, 740px)", display: "flex", justifyContent: "center", overflow: "auto", pointerEvents: attempt ? "none" : undefined }}>
      {material.render({ onAnswer: submit, disabled: !!attempt })}
    </Box>
    {"choices" in question && <Stack direction="row" flexWrap="wrap" justifyContent="center" useFlexGap gap={1} role="group" aria-label="解答の選択肢">
      {question.choices.map(choice => <Button key={choice.id} variant="outlined" disabled={!!attempt} sx={{ minHeight: 48, textTransform: "none", fontSize: 18 }} onClick={() => submit({ kind: "choice", choiceId: choice.id })}>{choice.text}</Button>)}
    </Stack>}
    {children}
  </Stack>;
}
