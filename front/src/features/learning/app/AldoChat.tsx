"use client";

import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { Box, Button, Chip, CircularProgress, TextField, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { RobotBust } from "@/app/component/robotBust";
import { RobotFigure, type RobotState } from "@/app/component/robotFigure";

/**
 * アルドとのチャットの共通部品。相談パネル（AiConsultationPanel）と、
 * フィードバック前の説明チャット（feedback/ExplanationChat）で同じ見た目を使う。
 * 色・角丸・文字の大きさは相談パネルで確定していたものをそのまま切り出した。
 */
export const ALDO_CHAT_ACTION_BLUE = "#2563eb";
export const ALDO_CHAT_TEXT_BLACK = "#111827";

const aldoBubbleSx = { bgcolor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "16px 16px 16px 4px", px: 1.5, py: 1 } as const;

/** アルドの吹き出し（左、アイコン付き）。 */
export function AldoMessage({ children, state = "normal", maxWidth = "85%" }: { children: ReactNode; state?: RobotState; maxWidth?: string }) {
  return (
    <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
      <Box sx={{ width: 36, height: 36, flexShrink: 0 }} aria-hidden>
        <RobotFigure alt="" state={state} size="S" grounding="shadow" />
      </Box>
      <Box sx={{ ...aldoBubbleSx, maxWidth }}>
        {typeof children === "string"
          ? <Typography sx={{ fontSize: 14, color: ALDO_CHAT_TEXT_BLACK, whiteSpace: "pre-wrap" }}>{children}</Typography>
          : children}
      </Box>
    </Box>
  );
}

/** 学習者の吹き出し（右、青）。 */
export function LearnerMessage({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
      <Box sx={{ bgcolor: ALDO_CHAT_ACTION_BLUE, borderRadius: "16px 16px 4px 16px", px: 1.5, py: 1, maxWidth: "85%" }}>
        <Typography sx={{ fontSize: 14, color: "#ffffff", whiteSpace: "pre-wrap" }}>{children}</Typography>
      </Box>
    </Box>
  );
}

/** アルドが考え中・読み込み中の吹き出し。 */
export function AldoThinking({ label }: { label: string }) {
  return (
    <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }} role="status">
      <Box sx={{ width: 36, height: 36, flexShrink: 0 }} aria-hidden>
        <RobotFigure alt="" state="thinking" size="S" grounding="shadow" />
      </Box>
      <Box sx={{ ...aldoBubbleSx, display: "flex", alignItems: "center", gap: 1 }}>
        <CircularProgress size={16} sx={{ color: ALDO_CHAT_ACTION_BLUE }} />
        <Typography sx={{ fontSize: 14, color: ALDO_CHAT_TEXT_BLACK }}>{label}</Typography>
      </Box>
    </Box>
  );
}

/**
 * 入力欄と送るボタン。Enter で送信（Shift+Enter と変換中は改行・確定）。
 * maxLength を渡すと上限を超える入力を受け付けず、残り文字数を出す。
 */
export function AldoComposer({
  value, onChange, onSend, disabled, placeholder, ariaLabel, maxLength, children,
}: {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  placeholder: string;
  ariaLabel: string;
  maxLength?: number;
  /** 送るボタンの下に並べる補助の操作（「分からない」など）。 */
  children?: ReactNode;
}) {
  const length = [...value].length;
  return (
    <Box>
      <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
        <TextField
          value={value}
          onChange={(event) => {
            const next = event.target.value;
            if (maxLength === undefined || [...next].length <= maxLength) onChange(next);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !(event.nativeEvent as { isComposing?: boolean }).isComposing) {
              event.preventDefault();
              if (!disabled && value.trim()) onSend();
            }
          }}
          placeholder={placeholder}
          multiline
          maxRows={4}
          fullWidth
          inputProps={{ style: { fontSize: 14 }, "aria-label": ariaLabel }}
          helperText={maxLength === undefined ? undefined : `${length} / ${maxLength}文字`}
          FormHelperTextProps={{ sx: { fontSize: 14, color: ALDO_CHAT_TEXT_BLACK, textAlign: "right", mx: 0 } }}
        />
        <Button
          variant="contained"
          onClick={onSend}
          disabled={disabled || !value.trim()}
          endIcon={<SendRoundedIcon />}
          sx={{ bgcolor: ALDO_CHAT_ACTION_BLUE, fontSize: 14, fontWeight: 800, flexShrink: 0, mb: maxLength === undefined ? 0 : 3, "&:hover": { bgcolor: "#1d4ed8" } }}
        >
          送る
        </Button>
      </Box>
      {children}
    </Box>
  );
}

/** チャット面の頭（アルドの胸像・題名・説明・場所の札）。action に閉じるボタン等を置く。 */
export function AldoChatHeader({ title, description, placeLabel, action }: { title: string; description: string; placeLabel?: string | null; action?: ReactNode }) {
  return (
    <Box sx={{ bgcolor: "#eff6ff", px: 2, pt: 1.5, pb: 1, borderBottom: "1px solid #bfdbfe", flexShrink: 0 }}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
        <RobotBust state="cheer" width={104} height={84} />
        <Box sx={{ flex: 1, minWidth: 0, pt: 0.5 }}>
          <Typography sx={{ fontSize: 20, fontWeight: 900, color: ALDO_CHAT_TEXT_BLACK }}>{title}</Typography>
          <Typography sx={{ fontSize: 14, color: ALDO_CHAT_TEXT_BLACK }}>{description}</Typography>
          {placeLabel ? (
            <Chip
              size="small"
              label={placeLabel}
              sx={{ mt: 0.75, fontSize: 14, bgcolor: "#ffffff", color: ALDO_CHAT_TEXT_BLACK, border: `1px solid ${ALDO_CHAT_ACTION_BLUE}` }}
            />
          ) : null}
        </Box>
        {action}
      </Box>
    </Box>
  );
}
