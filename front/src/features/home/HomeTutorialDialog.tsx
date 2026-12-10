"use client";
import { Box, Button, Dialog, DialogActions, DialogContent, LinearProgress, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { RobotBust } from "@/app/component/robotBust";

/**
 * 初回のホームで一度だけ出すチュートリアル（2026-12-10）。
 * アルドが進行役になり、1枚の画像と1文でアプリの流れと各ステップの画面を見せる。操作はさせない。
 * 画像はダイクストラ法（実験の単元ではない）で撮った。06 は正解が分かる部分をぼかしてある。
 * フィードバックの画像は、条件と関係ないダミーの文面で撮った（本物の適応した文を見せないため）。
 * image が null のスライドは入口で、アルドだけを大きく出す。
 */
export const TUTORIAL_SLIDES: { image: string | null; text: string; alt: string }[] = [
  { image: null, alt: "アルド", text: "はじめまして、ぼくはアルド。これから、このアプリの使い方を説明するね。" },
  { image: "01-unit-lists", alt: "単元の一覧", text: "単元一覧の画面では、学ぶ単元を選べるよ。" },
  { image: "02-unit-overview", alt: "単元の全体", text: "1つの単元は、7つのステップで進んでいくよ。" },
  { image: "03-phase1", alt: "導入", text: "「導入」では、これから学ぶ方法がなぜ必要かを体験してみよう。" },
  { image: "04-phase2", alt: "動きの説明", text: "「動きの説明」では、ボタンを押して動きを1手ずつ確かめよう。" },
  { image: "05-phase3", alt: "動きの確認", text: "「動きの確認」では、動きについての問題に答えてね。" },
  { image: "06-phase-result", alt: "結果画面", text: "問題に答え終わると、結果が表示されるよ。" },
  { image: "07-phase4", alt: "動きとコード", text: "「動きとコード」では、動きとコードがどう対応しているかを確かめよう。" },
  { image: "08-phase5", alt: "コードの確認", text: "「コードの確認」では、コードについての問題に答えてね。" },
  { image: "09-phase6", alt: "応用問題", text: "「応用問題」では、条件を変えた問題に取り組もう。" },
  { image: "10-phase7", alt: "最終チャレンジ", text: "「最終チャレンジ」では、コードを書いて、テストを実行して確かめよう。困ったらヒントを開いてね。" },
  { image: "ext-alde-button", alt: "アルドに相談のボタン", text: "分からないときは、右下の「アルドに相談」からぼくに相談できるよ。" },
  { image: "11-ask-to-alde", alt: "相談パネル", text: "答えは教えられないけど、考え方を一緒に整理するよ。" },
  { image: "ext-explaint-to-alde", alt: "アルドに説明してみよう", text: "ステップによっては、終わったあとにキミの考えをぼくに説明してもらうよ。" },
  { image: "12a-feedback-result", alt: "フィードバックの画面（結果）", text: "そのあと、ぼくからフィードバックを届けるよ。フィードバックは4つのパートに分かれているんだ。" },
  { image: "12b-feedback-goal", alt: "フィードバックの画面（ゴールと現在地）", text: "マウスのホイールを動かすか、「次のパートへ」ボタンを押すと、次のパートに進めるよ。" },
  { image: "12c-feedback-strength-fix", alt: "フィードバックの画面（できたことと見直すこと）", text: "内容をよく読んで、次の学習に活かしてね。" },
  { image: "12d-feedback-next", alt: "フィードバックの画面（次に進む）", text: "最後まで読んだら、下のボタンで次へ進もう。説明はここまで。さっそく始めよう！" },
];

type Props = { open: boolean; saving: boolean; onComplete: () => void };

export function HomeTutorialDialog({ open, saving, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const slide = TUTORIAL_SLIDES[index];
  const isLast = index === TUTORIAL_SLIDES.length - 1;
  return (
    <Dialog
      open={open}
      // 最後まで見るまで閉じない（背景のクリックや Esc では閉じない）。
      onClose={() => undefined}
      disableEscapeKeyDown
      maxWidth={false}
      PaperProps={{ sx: { width: "min(1600px, 94vw)", maxHeight: "94vh", borderRadius: 3 } }}
      aria-labelledby="home-tutorial-text"
    >
      <LinearProgress variant="determinate" value={((index + 1) / TUTORIAL_SLIDES.length) * 100} />
      <DialogContent sx={{ px: { xs: 2, md: 3 }, pt: 1.5, pb: 0, display: "flex", flexDirection: "column", gap: 1.5, overflow: "hidden" }}>
        <Typography variant="overline" color="text.secondary">
          使い方（{index + 1} / {TUTORIAL_SLIDES.length}）
        </Typography>
        <Box
          sx={{
            flex: "1 1 auto",
            minHeight: 0,
            // 小さいノート PC でも画像をできるだけ大きく見せる（見出し・文・ボタンの分だけ引く）。
            height: "min(calc(94vh - 200px), 940px)",
            bgcolor: "#f3f6fb",
            border: "1px solid #e3e9f4",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {slide.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- 静的な説明画像を縦横比のまま収めるため
            <img
              key={slide.image}
              src={`/tutorial/${slide.image}.webp`}
              alt={slide.alt}
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }}
            />
          ) : (
            <Box sx={{ transform: { xs: "scale(1.2)", md: "scale(1.8)" } }}>
              <RobotBust state="happy" width={200} height={160} />
            </Box>
          )}
        </Box>
        {/* アルドが話しかける形（顔のアイコン＋吹き出し）。文は中央にそろえる。 */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", justifyContent: "center", minHeight: 64 }}>
          {slide.image && <RobotBust state="happy" width={64} height={52} />}
          <Box sx={{ position: "relative", px: 2.5, py: 1.25, bgcolor: "#eef4ff", border: "1px solid #c7d8f7", borderRadius: 3, maxWidth: 900 }}>
            <Typography id="home-tutorial-text" sx={{ fontSize: { xs: 16, md: 18 }, fontWeight: 700, lineHeight: 1.6, textAlign: "center" }}>
              {slide.text}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pt: 1, pb: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ width: "100%", justifyContent: "space-between" }}>
          <Button variant="outlined" disabled={index === 0 || saving} onClick={() => setIndex(i => Math.max(0, i - 1))}>
            戻る
          </Button>
          {isLast ? (
            <Button variant="contained" disabled={saving} onClick={onComplete}>
              {saving ? "保存しています…" : "はじめる"}
            </Button>
          ) : (
            <Button variant="contained" onClick={() => setIndex(i => Math.min(TUTORIAL_SLIDES.length - 1, i + 1))}>
              次へ
            </Button>
          )}
        </Stack>
      </DialogActions>
    </Dialog>
  );
}
