"use client";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Tooltip,
} from "@mui/material";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { auth } from "@/lib/firebase";

type LogoutButtonProps = {
  /** header: ヘッダーの白いアイコン。text: 画面の中に置く文字つきボタン。 */
  variant?: "header" | "text";
};

/**
 * ログアウトのボタン（2026-12-10）。押すと確認を出し、Firebase からサインアウトしてログイン画面へ移る。
 * アプリ側の状態は userSession の onAuthStateChanged が片づける。
 */
export const LogoutButton = ({ variant = "header" }: LogoutButtonProps) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const logout = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await signOut(auth);
      setOpen(false);
      router.replace("/auth/login");
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {variant === "header" ? (
        <Tooltip title="ログアウト">
          <IconButton
            aria-label="ログアウト"
            onClick={() => setOpen(true)}
            sx={{ color: "white", "&:hover": { backgroundColor: "rgba(255,255,255,0.18)" } }}
          >
            <LogoutRoundedIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Button variant="outlined" startIcon={<LogoutRoundedIcon />} onClick={() => setOpen(true)} sx={{ fontWeight: 800 }}>
          ログアウト
        </Button>
      )}
      <Dialog open={open} onClose={() => !busy && setOpen(false)} aria-labelledby="logout-dialog-title">
        <DialogTitle id="logout-dialog-title" sx={{ fontWeight: 900 }}>ログアウトしますか？</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {failed ? "ログアウトできませんでした。もう一度お試しください。" : "ログイン画面に戻ります。"}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} disabled={busy}>キャンセル</Button>
          <Button variant="contained" onClick={logout} disabled={busy}>
            {busy ? "ログアウトしています…" : "ログアウト"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
