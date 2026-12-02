"use client";

import { Box, Button, Chip, Link, Stack, Typography } from "@mui/material";
import { useState } from "react";

import { openConsultationWithTopic } from "@/app/component/feedbackV1";
import { playerTokens } from "../../player/player.tokens";
import { TIPS, type Tip } from "./tipsData";

/**
 * 生成待ち時間の「IT の小ネタ」カード（2026-12-02 所有者判断）。
 *
 * 待ち時間の体感を軽くするための読み物で、フィードバック本文とは別の
 * 提示（処遇には含めない・条件間で同一の仕組み）。データは出典つきの
 * tipsData（各レコードに出典名・出典 URL・ライセンスを持つ）。
 *
 * - 最初の1件はマウント時にランダムに選ぶ。
 * - 「別の小ネタを見る」は、直前と同じ小ネタを続けて出さない。
 * - 「アルドに聞く」は、推薦の「アルドに説明してみる」と同じ窓口
 *   （openConsultationWithTopic）で相談パネルを題材付きで開く。出所は
 *   waiting-tip として記録にだけ残り、質問文は学習者が自分で書く
 *   （下書きが入るだけで、自動送信はしない）。
 * - 読ませる文字は黒（playerTokens.text）に統一し、カテゴリのチップは
 *   色分けしない中立色にする（色の意味の統一ポリシー）。
 */

function pickRandomTip(excludeId?: string): Tip {
  const pool = excludeId && TIPS.length > 1 ? TIPS.filter((tip) => tip.id !== excludeId) : TIPS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function WaitingTipCard() {
  const [tip, setTip] = useState<Tip>(() => pickRandomTip());
  return (
    <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25, textAlign: "left" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.25 }}>
        <Chip label={tip.category} size="small"
          sx={{ bgcolor: "#eef1f5", color: playerTokens.text, border: "1px solid #d5dce6", fontWeight: 700, fontSize: 13 }} />
        <Typography sx={{ fontSize: 14, fontWeight: 800, color: playerTokens.text }}>IT の小ネタ</Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.25, flexWrap: "wrap" }}>
        <Typography component="h3" sx={{ fontSize: 20, fontWeight: 900, lineHeight: 1.5, color: playerTokens.text }}>{tip.term}</Typography>
        {tip.reading && <Typography sx={{ fontSize: 14, color: playerTokens.text }}>{tip.reading}</Typography>}
      </Box>
      <Typography sx={{ fontSize: 16, lineHeight: 1.8, color: playerTokens.text, mt: 0.75, overflowWrap: "anywhere" }}>{tip.text}</Typography>
      <Typography sx={{ fontSize: 14, mt: 1.5 }}>
        出典：
        <Link href={tip.sourceUrl} target="_blank" rel="noreferrer"
          sx={{ color: playerTokens.focus, textDecoration: "underline", textUnderlineOffset: "3px" }}>
          {tip.sourceName}
        </Link>
      </Typography>
      <Stack direction="row" spacing={1.5} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
        <Button variant="outlined" onClick={() => setTip((current) => pickRandomTip(current.id))}
          sx={{ minHeight: 48, px: 2, fontSize: 15, fontWeight: 700, color: playerTokens.control, borderColor: "#c3cede" }}>
          別の小ネタを見る
        </Button>
        <Button variant="contained" onClick={() => openConsultationWithTopic(tip.term, { source: "waiting-tip" })}
          sx={{ minHeight: 48, px: 2, fontSize: 15, fontWeight: 700, bgcolor: playerTokens.focus, color: playerTokens.surface, "&:hover": { bgcolor: playerTokens.states.processing.stroke } }}>
          アルドに聞く
        </Button>
      </Stack>
    </Box>
  );
}
