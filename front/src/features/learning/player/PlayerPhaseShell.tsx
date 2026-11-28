"use client";

import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { playerTokens } from "./player.tokens";

/**
 * フェーズ1・2・4（LearningPlayer を使う画面）の単独表示・埋め込み共通の器。
 *
 * 単独表示の枠は UI 定義（docs/concept/learning-player-ui.md §1）に従う:
 * 教材領域はビューポートの 70〜85% 程度を占め、フルブリードにしない。
 * 多数派だった中央寄せ内枠（84vw / 84dvh、外側 minHeight 440・内側 minHeight 360）に統一する。
 * 埋め込み形（単元フロー内）は従来どおり height 100% の flex で、学習者の見た目は変わらない。
 * 単元側 Preview は content / renderCanvas / stageName のバインディングだけを持つ。
 */
export function PlayerPhaseShell({ embedded = false, stageName, children }: {
  embedded?: boolean;
  /** 単独表示時の main の名前（content.stageName）。重み付き教材のように名前を持たない場合は省略できる。 */
  stageName?: string;
  children: ReactNode;
}) {
  if (embedded) {
    return (
      <Box component="div" sx={{ height: "100%", minHeight: 0, display: "flex", bgcolor: playerTokens.background }}>
        {children}
      </Box>
    );
  }
  return (
    <Box component="main" aria-label={stageName}
      sx={{ height: "100dvh", minHeight: 440, display: "grid", placeItems: "center", bgcolor: playerTokens.background }}>
      <Box sx={{ width: embedded ? "100%" : "84vw", height: embedded ? "100%" : "84dvh", minHeight: 360, display: "flex" }}>
        {children}
      </Box>
    </Box>
  );
}
