"use client";
import { Alert, Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { answerPracticeItem, getPracticeSet, type PracticeSet, type PracticeSetItem } from "@/api/practiceSet.api";
import { AppHeader } from "@/app/component/appHeader";
import { FeedbackDestination, recordFeedbackActionStarted } from "@/app/component/feedbackV1";
import { useUserSession } from "@/app/component/userSession";
import { ApiError } from "@/lib/fetcher";
import { resolveReviewMaterial, reviewUnitName } from "../daily-review/reviewMaterials";
import { SingleReviewQuestion } from "../daily-review/SingleReviewQuestion";

/**
 * 解き直しの問題集（2026-12-04、所有者指示）。フィードバックの推薦
 * 「間違えた問題で練習する」の行き先。問題はサーバーがコードで選んで固定した
 * もの（初回で間違えた問題、アルドに「分からない」と答えた考え方の問題）。
 * 1問ずつ、今日の復習と同じ表示（SingleReviewQuestion）で1回だけ答える。
 * 結果は問題集専用の記録に入り、単元の理解度の記録には入らない。
 * 途中で離れても、答えた問題は保存済みの状態から続きを出す。
 */
const REASON_LABEL: Record<string, string> = {
  FIRST_MISS: "初回で間違えた問題",
  DONT_KNOW_CONCEPT: "「分からない」と答えた考え方の問題",
};

type Submit = (itemId: string, correct: boolean) => Promise<PracticeSet>;

function PracticeQuestion({ set, item, index, token, onSet, onNext, submit }: {
  set: PracticeSet; item: PracticeSetItem; index: number; token: string;
  onSet: (set: PracticeSet) => void; onNext: () => void; submit?: Submit;
}) {
  const material = resolveReviewMaterial({ courseId: set.courseId, ...item });
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const pending = useRef<boolean | null>(null);
  const last = index === set.items.length - 1;
  async function save(correct: boolean) {
    setSaving(true); setSaveError(false);
    try {
      onSet(submit ? await submit(item.id, correct) : (await answerPracticeItem(token, set.id, item.id, correct)).set);
      if (!submit) recordFeedbackActionStarted("practice-answer-saved", { actionIds: [24], targetId: set.id, evidenceId: item.id });
    }
    catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        try { onSet((await getPracticeSet(token, set.id)).set); return; } catch { /* 同じ結果だけ再送できる状態を残す */ }
      }
      setSaveError(true);
    } finally { setSaving(false); }
  }
  const saved = set.items[index]?.answeredAt ? set.items[index] : null;
  return <Stack spacing={2}>
    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
      <Typography sx={{ fontWeight: 800 }}>{index + 1} / {set.items.length} 問目</Typography>
      <Chip size="small" label={REASON_LABEL[item.reason] ?? "解き直す問題"} sx={{ fontSize: 14, bgcolor: "#ffffff", border: "1px solid #2563eb", color: "#111827" }} />
    </Stack>
    {!material
      ? <Alert severity="info" action={<Button onClick={onNext}>{last ? "結果を見る" : "次の問題へ"}</Button>}>この問題はここでは表示できません。次へ進んでください。</Alert>
      : <SingleReviewQuestion key={item.id} material={material} contentId={item.id} scope="practice"
          onAnswered={correct => { pending.current = correct; setAnswered(correct); void save(correct); }}>
          {answered !== null && <Alert severity={(saved?.correct ?? answered) ? "success" : "info"} role="status">
            {(saved?.correct ?? answered) ? "正解です。" : "不正解です。"}{saving ? "回答を保存しています。" : saved ? "回答を保存しました。" : ""}
          </Alert>}
          {saveError && <Alert severity="error" action={<Button disabled={saving} onClick={() => { if (pending.current !== null) void save(pending.current); }}>保存を再試行</Button>}>回答を保存できませんでした。入力した結果を再送できます。</Alert>}
          {saved && <Stack direction="row" justifyContent="center">
            <Button variant="contained" onClick={onNext} sx={{ minHeight: 48, px: 3, fontSize: 16, fontWeight: 700 }}>{last ? "結果を見る" : "次の問題へ"}</Button>
          </Stack>}
        </SingleReviewQuestion>}
  </Stack>;
}

export function PracticeSetPage({ setId, preview }: {
  setId: string;
  /** 撮影用ページだけが渡す。実 API を呼ばず、この問題集と回答の処理を使う。 */
  preview?: { set: PracticeSet; submit: Submit };
}) {
  const session = useUserSession();
  const status = preview ? "authenticated" : session.status;
  const token = preview ? "preview" : session.token;
  const [set, setSet] = useState<PracticeSet | null>(preview?.set ?? null);
  const [loading, setLoading] = useState(!preview);
  const [error, setError] = useState<"not-found" | "failed" | null>(null);
  // 表示中の問題。読み込み時は最初の未回答の問題から始める。
  const [index, setIndex] = useState<number | null>(null);
  const load = useCallback(() => {
    if (preview) { setIndex(current => current ?? 0); return; }
    if (status === "loading") return;
    if (status !== "authenticated" || !token) { setLoading(false); return; }
    setLoading(true); setError(null);
    void getPracticeSet(token, setId).then(data => {
      setSet(data.set);
      setIndex(current => current ?? (() => { const i = data.set.items.findIndex(item => !item.answeredAt); return i < 0 ? data.set.items.length : i; })());
    }, (e: unknown) => setError(e instanceof ApiError && e.status === 404 ? "not-found" : "failed"))
      .finally(() => setLoading(false));
  }, [setId, status, token, preview]);
  useEffect(load, [load]);
  const finished = !!set && index !== null && index >= set.items.length;
  const correctCount = set?.items.filter(item => item.correct).length ?? 0;
  const learnHref = set ? `/courses/roadmap/${encodeURIComponent(set.courseId)}/learn` : "/home";
  return <Box sx={{ minHeight: "100dvh", bgcolor: "#f3f6fb" }}><AppHeader />
    {!preview && <FeedbackDestination ready={!!set} failed={!!error} targetId={`practice-set:${setId}`} />}
    <Container maxWidth={false} sx={{ width: { xs: "100%", md: "88%" }, py: 2 }}>
      <Typography variant="h4" component="h1" fontWeight={900}>解き直しの問題集</Typography>
      {set && <Typography sx={{ my: 1 }}>{reviewUnitName(set.courseId)}・{set.items.length}問</Typography>}
      {loading && !set ? <Typography role="status">問題集を読み込んでいます。</Typography>
        : status !== "authenticated" ? <Alert severity="info">ログインして取り組みましょう。<Button component={Link} href="/auth/login">ログインする</Button></Alert>
        : error === "not-found" ? <Alert severity="info">この問題集は見つかりません。<Button component={Link} href="/home">ホームへ戻る</Button></Alert>
        : error ? <Alert severity="error" action={<Button onClick={load}>再試行</Button>}>問題集を取得できませんでした。</Alert>
        : !set || index === null ? null
        : finished ? <Stack spacing={2} sx={{ mt: 3 }}>
            <Alert severity="success" role="status">解き直しが終わりました。{set.items.length}問中{correctCount}問正解でした。</Alert>
            <Typography>結果は単元の理解度の記録には入りません。学習に戻って続きを進めましょう。</Typography>
            <Stack direction="row" gap={2}>
              <Button component={Link} href={learnHref} variant="contained">学習に戻る</Button>
              <Button component={Link} href="/home">ホームへ戻る</Button>
            </Stack>
          </Stack>
        : token && <PracticeQuestion key={set.items[index].id} set={set} item={set.items[index]} index={index} token={token}
            onSet={setSet} onNext={() => setIndex(index + 1)} submit={preview?.submit} />}
    </Container>
  </Box>;
}
