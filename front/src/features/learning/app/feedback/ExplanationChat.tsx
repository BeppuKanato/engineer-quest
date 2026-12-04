"use client";

import { Alert, Box, Button, Typography } from "@mui/material";
import { onAuthStateChanged, type User } from "firebase/auth";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  listPendingExplanations,
  recordExplanation,
  type ExplanationAnswerStatus,
  type PendingExplanationPrompt,
} from "@/api/explanation.api";
import { ApiError } from "@/lib/fetcher";
import { auth } from "@/lib/firebase";

import { renderCodeHighlights } from "./codeHighlights";

import {
  ALDO_CHAT_TEXT_BLACK,
  AldoChatHeader,
  AldoComposer,
  AldoMessage,
  AldoThinking,
  LearnerMessage,
} from "../AldoChat";

/**
 * フィードバック前のアルドへの説明（2026-12-04、所有者指示）。
 *
 * フェーズ3・5・6のフィードバックを生成する前に、アルドが固定の問い
 * （back/src/service/feedbackGuidance.ts）を1つずつたずねる。問いは全員・
 * 全条件で同じで、正誤による出し分けはしない。各問いに 150 字までの説明、
 * 「分からない」、「あとで答える」のどれかで応じる。「あとで答える」は
 * 何度でも選べ、次の場面の問いと一緒にもう一度たずねる。最後の場面
 * （まとめ、フェーズ6）の後には問いの場面が無いため、そこでは
 * 「答えずに進む」と表示する（記録上は同じ DEFERRED）。
 * アルドの台詞は表示側の定型文で、説明の正誤や出来を評価しない
 * （フィードバック画面のアルドの役割と同じ）。
 * 見た目は相談パネルと同じ部品（AldoChat）を使う。
 */

/** 問いの読み込み状態。ready で prompts が空なら、説明の段を飛ばす。 */
export type PendingExplanations =
  | { status: "loading" }
  | { status: "ready"; prompts: PendingExplanationPrompt[]; maxChars: number };

const EMPTY: PendingExplanations = { status: "ready", prompts: [], maxChars: 150 };

/** courseId/phaseKey が無い（単元末など）ときは問い無しで即 ready。取得に失敗したら問い無しとして扱い、フィードバックを止めない。 */
export function usePendingExplanations(courseId: string | undefined, phaseKey: string | undefined): PendingExplanations {
  const [state, setState] = useState<PendingExplanations>(courseId && phaseKey ? { status: "loading" } : EMPTY);
  useEffect(() => {
    if (!courseId || !phaseKey) { setState(EMPTY); return; }
    let stopped = false;
    setState({ status: "loading" });
    let timer: ReturnType<typeof setTimeout>;
    // フェーズ完了の保存より先に画面が開いた場合（409 PHASE_NOT_COMPLETED）は、
    // 少し待って読み直す。それでも取れなければ問い無しとして進める。
    const load = async (user: User, attempt: number) => {
      try {
        const data = await listPendingExplanations(await user.getIdToken(), courseId, phaseKey);
        if (!stopped) setState({ status: "ready", prompts: data.prompts, maxChars: data.maxChars });
      } catch (e) {
        if (stopped) return;
        if (e instanceof ApiError && e.status === 409 && attempt < 4) { timer = setTimeout(() => void load(user, attempt + 1), 1000); return; }
        setState(EMPTY);
      }
    };
    const unsubscribe = onAuthStateChanged(auth, (user) => { if (user) void load(user, 0); });
    return () => { stopped = true; clearTimeout(timer); unsubscribe(); };
  }, [courseId, phaseKey]);
  return state;
}

type ChatLine =
  | { id: string; role: "aldo"; text: string }
  | { id: string; role: "learner"; text: string };

const introLines = (maxChars: number, lastScene: boolean) => [
  "フィードバックを作ってもらう前に、少し聞かせて。今回やったところを、キミの言葉で説明してみて。",
  `書くのは${maxChars}字まで。分からなければ「分からない」、今は答えたくなければ「${lastScene ? "答えずに進む" : "あとで答える"}」でいいよ。書いた説明は、このあとのフィードバックづくりに使うよ。点数にはならないよ。`,
];

const LEARNER_LABEL: Record<Exclude<ExplanationAnswerStatus, "ANSWERED">, string> = {
  DONT_KNOW: "分からない",
  DEFERRED: "あとで答える",
};

const ACK: Record<ExplanationAnswerStatus, string> = {
  ANSWERED: "書いてくれてありがとう。",
  DONT_KNOW: "教えてくれてありがとう。分からないところがあるって分かるのも、大事な手がかりだよ。",
  DEFERRED: "OK、あとでまた聞くね。",
};
const ACK_SKIP_LAST = "OK、今回はここまでにしよう。";
const CLOSING = "ありがとう！じゃあ、今の話もふまえてフィードバックを作ってもらうね。";

const promptLine = (prompt: PendingExplanationPrompt, phaseKey: string) =>
  prompt.phaseKey === phaseKey ? prompt.prompt : `この前「あとで答える」にした問いだよ。\n${prompt.prompt}`;

export function ExplanationChat({ courseId, phaseKey, phaseLabel, prompts, maxChars, onDone, submit }: {
  courseId: string;
  phaseKey: string;
  phaseLabel?: string | null;
  prompts: readonly PendingExplanationPrompt[];
  maxChars: number;
  onDone: () => void;
  /** 撮影用ハーネスで実 API を呼ばない場合だけ渡す。 */
  submit?: (promptId: string, status: ExplanationAnswerStatus, text?: string) => Promise<void>;
}) {
  const reduce = useReducedMotion();
  // 最後の問いの場面（まとめ）では、あとで聞き直す場面が無い。
  const lastScene = phaseKey.endsWith("-consolidation");
  const [index, setIndex] = useState(0);
  const [lines, setLines] = useState<ChatLine[]>(() => [
    ...introLines(maxChars, lastScene).map((text, i) => ({ id: `intro-${i}`, role: "aldo" as const, text })),
    ...(prompts[0] ? [{ id: `prompt-${prompts[0].id}`, role: "aldo" as const, text: promptLine(prompts[0], phaseKey) }] : []),
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const finished = index >= prompts.length;
  const listRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [lines, sending, reduce]);

  useEffect(() => {
    if (!finished || doneRef.current) return;
    doneRef.current = true;
    // 締めの台詞を読む間を置いてから生成へ進む。
    const timer = setTimeout(onDone, reduce ? 0 : 1600);
    return () => clearTimeout(timer);
  }, [finished, onDone, reduce]);

  const respond = useCallback(async (status: ExplanationAnswerStatus) => {
    const prompt = prompts[index];
    const text = input.trim();
    if (!prompt || sending || (status === "ANSWERED" && !text)) return;
    setSending(true);
    setError(null);
    try {
      if (submit) await submit(prompt.id, status, status === "ANSWERED" ? text : undefined);
      else {
        const user = auth.currentUser;
        if (!user) throw new Error("NOT_SIGNED_IN");
        await recordExplanation(await user.getIdToken(), {
          courseId, phaseKey, promptId: prompt.id, status, ...(status === "ANSWERED" ? { text } : {}),
        });
      }
      const next = prompts[index + 1];
      const learnerText = status === "ANSWERED" ? text : status === "DEFERRED" && lastScene ? "答えずに進む" : LEARNER_LABEL[status];
      const ack = status === "DEFERRED" && lastScene ? ACK_SKIP_LAST : ACK[status];
      setLines((current) => [
        ...current,
        { id: `answer-${prompt.id}`, role: "learner", text: learnerText },
        { id: `ack-${prompt.id}`, role: "aldo", text: ack },
        next
          ? { id: `prompt-${next.id}`, role: "aldo", text: promptLine(next, phaseKey) }
          : { id: "closing", role: "aldo", text: CLOSING },
      ]);
      setInput("");
      setIndex((current) => current + 1);
    } catch {
      setError("送れませんでした。通信の状態を確認して、もう一度試してね。");
    } finally {
      setSending(false);
    }
  }, [courseId, index, input, lastScene, phaseKey, prompts, sending, submit]);

  return (
    <Box sx={{ width: "100%", maxWidth: 760, flex: 1, minHeight: 0, display: "flex", flexDirection: "column", bgcolor: "#ffffff", border: "1px solid #dbe3ef", borderRadius: "16px", overflow: "hidden" }}>
      <AldoChatHeader
        title="アルドに説明してみよう"
        description="フィードバックの前に、キミの考えを聞かせてね。"
        placeLabel={prompts.length ? `${Math.min(index + 1, prompts.length)} / ${prompts.length} 問${phaseLabel ? `（${phaseLabel}）` : ""}` : null}
      />
      <Box ref={listRef} role="log" aria-live="polite" sx={{ flex: 1, minHeight: 0, overflowY: "auto", px: 2, py: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
        {lines.map((line) => line.role === "aldo"
          ? <AldoMessage key={line.id}>
              <Typography sx={{ fontSize: 14, color: ALDO_CHAT_TEXT_BLACK, whiteSpace: "pre-wrap" }}>{renderCodeHighlights(line.text)}</Typography>
            </AldoMessage>
          : <LearnerMessage key={line.id}>{line.text}</LearnerMessage>)}
        {sending ? <AldoThinking label="受け取っているよ。" /> : null}
      </Box>
      {!finished ? (
        <Box sx={{ flexShrink: 0, borderTop: "1px solid #e5e7eb", px: 2, py: 1.5 }}>
          {error ? <Alert severity="error" sx={{ mb: 1, fontSize: 14 }}>{error}</Alert> : null}
          <AldoComposer
            value={input}
            onChange={setInput}
            onSend={() => void respond("ANSWERED")}
            disabled={sending}
            placeholder="キミの言葉で書いてみて"
            ariaLabel="アルドへの説明"
            maxLength={maxChars}
          >
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 0.5 }}>
              <Button variant="outlined" onClick={() => void respond("DONT_KNOW")} disabled={sending}
                sx={{ fontSize: 14, fontWeight: 700, color: ALDO_CHAT_TEXT_BLACK, borderColor: "#cbd5e1" }}>
                分からない
              </Button>
              <Button variant="text" onClick={() => void respond("DEFERRED")} disabled={sending}
                sx={{ fontSize: 14, fontWeight: 700, color: ALDO_CHAT_TEXT_BLACK }}>
                {lastScene ? "答えずに進む" : "あとで答える"}
              </Button>
            </Box>
          </AldoComposer>
          <Typography sx={{ fontSize: 14, color: ALDO_CHAT_TEXT_BLACK, mt: 1 }}>
            正しさを競う場ではなく、今の考えを残す場所です。うまく書けなくても大丈夫です。
          </Typography>
        </Box>
      ) : null}
    </Box>
  );
}
