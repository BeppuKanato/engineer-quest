"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FlagIcon from "@mui/icons-material/Flag";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import SearchIcon from "@mui/icons-material/Search";
import { Alert, Box, Button, Stack, Typography } from "@mui/material";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import {
  FeedbackObservation,
  FeedbackCandidates,
  useFeedbackV1,
  type FeedbackV1Kind,
} from "@/app/component/feedbackV1";
import { feedbackCandidates } from "@/api/feedbackV1.api";
import { RobotFigure } from "@/app/component/robotFigure";
import { FeedbackEvidence } from "./FeedbackEvidence";
import { playerTokens } from "../../player/player.tokens";

const headingSx = {
  color: playerTokens.text, fontWeight: 700, textAlign: "center",
  fontSize: "clamp(20px, 1.8vw, 32px)", outline: "none",
} as const;

const primaryButtonSx = {
  minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, whiteSpace: "nowrap",
  bgcolor: playerTokens.focus, color: playerTokens.surface,
  "&:hover": { bgcolor: playerTokens.states.processing.stroke },
} as const;

/** 結果の祝福を残し、本文は成果の意味づけ→根拠→目標→誘い→行動の順に読む。
 * HEXAD による UI 分岐は持たず、全条件で同じコメント枠と短い装飾を使う。
 * 旧形式の explanation と、任意の scene 差し込みにも対応する。
 */
export function FeedbackScreen({ kind, eventId, heading, header, summary, scene, nextPhaseKey, onAction, onProceed, proceedLabel, onUnavailable, children }: {
  kind: Extract<FeedbackV1Kind, "phase" | "unit">;
  eventId: string;
  heading: string;
  /** 称賛ブロック。ある場合は見出しの代わりに画面の頭になる。 */
  header?: ReactNode;
  /** 第1段の結果の要約。第2段の根拠欄に引き継ぐ（連続性）。 */
  summary?: ReactNode;
  /** ログと結び付けた学習場面（呼び出し側が記録から組み立てる）。結果・根拠欄に表示する。 */
  scene?: ReactNode;
  /** 次のフェーズのキー。推薦先がこれと一致する場合は「選択」ではなく次そのものとして出す。 */
  nextPhaseKey?: string | null;
  // Called when the recommended action is clicked. Return true to handle the
  // navigation in-app (e.g. moving between phases) instead of following the link.
  onAction?: (href: string | null) => boolean;
  onProceed: () => void;
  proceedLabel: string;
  onUnavailable: () => void;
  /** 達成した大目標への次の目標の提案など、画面後段への差し込み。 */
  children?: ReactNode;
}) {
  const { result, error, unavailable, retry, retrying } = useFeedbackV1(kind, eventId);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const proceededRef = useRef(false);
  const unavailableRef = useRef(false);
  unavailableRef.current = unavailable;
  const reduce = useReducedMotion();
  // ページ遷移なしの2段構成（header がある場合のみ）：称賛の段 → フィードバックの段。
  const [stage, setStage] = useState<"celebration" | "feedback">(header ? "celebration" : "feedback");

  const advance = useCallback(() => {
    // フィードバックが無い場合は、称賛の段を終えてから本来の導線へ進める。
    if (unavailableRef.current) {
      if (!proceededRef.current) {
        proceededRef.current = true;
        onUnavailable();
      }
      return;
    }
    setStage("feedback");
  }, [onUnavailable]);
  useEffect(() => {
    if (!header || stage !== "celebration" || reduce) return;
    // 称賛の順序演出（✓描画→成績の点灯→マスコットの反応、約2.2秒）が
    // 済んで、眺める間を置いてから進む。
    const timer = setTimeout(advance, 3400);
    return () => clearTimeout(timer);
  }, [header, stage, reduce, advance]);
  useEffect(() => {
    // header が無い従来形では、従来どおり即時に進める。
    if (unavailable && !header && !proceededRef.current) {
      proceededRef.current = true;
      onUnavailable();
    }
  }, [unavailable, header, onUnavailable]);
  useEffect(() => {
    if (stage === "feedback") {
      // 祝福の紙吹雪は段の切り替わりで収束させる（第2段は振り返りの場で、
      // 紙吹雪を持ち越すと演出の切り替わりが曖昧になる。GPT レビュー §4）。
      // header 無し（単元フィードバック）でも同じ：最終結果画面の紙吹雪が
      // 振り返りの画面に残るため、入った時点で収束させる。
      confetti.reset();
      scrollRef.current?.scrollTo({ top: 0 });
      headingRef.current?.focus();
    }
  }, [stage, header]);
  const f = result?.feedback;
  const failed = error || result?.status === "FAILED";
  // 推薦先が次のフェーズそのものなら、それは「選べる候補」ではなく次の学習
  // そのもの（GPT レビュー §5）。選択の体裁と二重の進むボタンをやめる。
  const actionPhase = f?.actionHref ? new URL(f.actionHref, "http://localhost").searchParams.get("phase") : null;
  const actionIsNext = !!actionPhase && !!nextPhaseKey && actionPhase === nextPhaseKey;
  // 次の一歩の固定バー（2026-11-24）：本文が縦に伸びて行動ボタンが画面下に
  // 埋もれる問題への対処。推薦先が次のフェーズそのもののときだけ、主役候補の
  // ボタンを画面下に常時ある1つだけにする（二重の出口を作らない）。
  const topCandidate = f ? feedbackCandidates(f)[0] : undefined;
  const showActionBar = stage === "feedback" && !unavailable && actionIsNext && !!topCandidate?.actionHref;
  const rows: { key: string; node: ReactNode }[] = f ? [
    ...(f.praise ? [{ key: "praise", node: (
      <FeedbackComment label="今回の学び" headline={f.achievementMeaningHeadline ?? f.praiseHeadline} body={f.achievementMeaning ?? f.praise} />
    ) }] : []),
    ...(summary || scene || f.currentState || f.achievementMeaning || result?.conceptSnapshot ? [{ key: "evidence", node: (
      <Box component="section" aria-label="今回の結果と根拠" sx={{ p: 2, bgcolor: "#f8fafc", borderRadius: 3 }}>
        <Typography component="h3" sx={{ fontSize: 16, fontWeight: 800, mb: 1 }}>今回の結果と根拠</Typography>
        {f.achievementMeaning && <Box sx={{ mb: 1 }}><Typography sx={{ fontSize: 16, fontWeight: 700 }}>{f.praiseHeadline}</Typography><Typography sx={{ fontSize: 16, lineHeight: 1.8 }}>{f.praise}</Typography></Box>}
        {summary && <Box sx={{ mb: 1 }}>{summary}</Box>}
        {f.currentState && <Typography sx={{ fontSize: 16, lineHeight: 1.8 }}>{f.currentState}</Typography>}
        {scene ?? <FeedbackEvidence snapshot={result?.conceptSnapshot} phaseKey={kind === "phase" ? eventId.split(":")[1] : undefined} />}
      </Box>
    ) }] : []),
    ...(f.strength ? [{ key: "strength", node: (
      <FeedbackCard label="できていること" body={f.strength} headline={f.strengthHeadline} />
    ) }] : f.explanation ? [{ key: "legacy", node: (
      <FeedbackCard label="フィードバック" body={f.explanation} />
    ) }] : []),
    ...(f.improvement ? [{ key: "improvement", node: (
      <FeedbackCard label="改善点" body={f.improvement} headline={f.improvementHeadline} />
    ) }] : []),
    { key: "goal", node: <FeedbackCard label="次の目標" body={f.nextGoal} /> },
    { key: "feedforward", node: (
      <Box>
        {f.invitation && <FeedbackComment label="次の学びへ" headline={f.invitationHeadline} body={f.invitation} />}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2, mb: 1 }}>
          <ArrowForwardIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
          <Typography component="h3" sx={{ fontSize: 16, fontWeight: 800 }}>次の一歩</Typography>
        </Box>
        <FeedbackCandidates candidates={feedbackCandidates(f)} onAction={onAction} framing={actionIsNext ? "next" : "choice"} hideFirstAction={showActionBar} presentation="lead" />
      </Box>
    ) },
  ] : [];
  return <Box component="section" data-feedback-scope aria-label={heading}
    sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, p: 2, width: "100%" }}>
    <AnimatePresence mode="popLayout" initial={false}>
    {stage === "celebration" ? (
      <motion.div key="celebration" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
        {header}
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }} style={{ display: "flex" }}>
          {/* 第1段の出口は画面の主CTAにする（GPT レビュー §1①）。自動遷移の先回り用でもある */}
          <Button variant="contained" onClick={advance} sx={primaryButtonSx}>
            今回の学びを振り返る
          </Button>
        </motion.div>
      </motion.div>
    ) : (
      <motion.div key="feedback" initial={header && !reduce ? { opacity: 0, y: 24 } : false} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        {!header && <Typography ref={headingRef} component="h2" tabIndex={-1} sx={headingSx}>{heading}</Typography>}
        <Box ref={scrollRef} sx={{ flex: 1, minHeight: 0, overflowY: "auto", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, pb: 2 }}>
        {header && !unavailable && <Box sx={{ textAlign: "center" }}>
          <Typography ref={headingRef} component="h2" tabIndex={-1} sx={{ fontSize: 18, fontWeight: 900, outline: "none" }}>あなたへの学習フィードバック</Typography>
          <Typography sx={{ fontSize: 14, mt: 0.5 }}>今回の取り組みをもとに作成されました。</Typography>
        </Box>}
        {unavailable ? <Typography role="status" color="text.secondary">フィードバックはありません。次へ進みます。</Typography>
          : failed && !retrying ? <Stack spacing={1.5} sx={{ width: "100%", maxWidth: 640 }}>
              <Alert severity="warning">フィードバックを生成できませんでした。学習は続けられます。</Alert>
              <Button variant="outlined" onClick={retry} disabled={retrying} sx={{ alignSelf: "center", minHeight: 44 }}>再生成</Button>
            </Stack>
          : !f ? <FeedbackGenerating />
          : <Box sx={{ width: "100%", maxWidth: 900 }}>
              <FeedbackObservation id={result.id} href={f.actionHref} candidates={feedbackCandidates(f)} />
              <Box sx={{ mt: 1.5 }}>
                {rows.map((row, i) => (
                  <RevealRow key={row.key} index={i} last={row.key === "feedforward"}>
                    {row.node}
                  </RevealRow>
                ))}
              </Box>
            </Box>}
        {children}
        </Box>
        {showActionBar && <Box sx={{ height: 92, flexShrink: 0 }} />}
      </motion.div>
    )}
    </AnimatePresence>
    {showActionBar && topCandidate && <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, backgroundColor: "#fff", borderTop: "1px solid #dbe3ef", boxShadow: "0 -4px 16px rgba(15, 23, 42, 0.06)" }}>
      <Box sx={{ maxWidth: 1060, mx: "auto", px: 2, py: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
          <ArrowForwardIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>次の一歩</Typography>
        </Box>
        <Button data-feedback-href={topCandidate.actionHref ?? undefined} data-feedback-candidate-id={topCandidate.candidateId} variant="contained" sx={{ ...primaryButtonSx, flex: 1, minHeight: 52, maxWidth: 760, whiteSpace: "normal" }}
          onClick={() => { if (!onAction?.(topCandidate.actionHref) && topCandidate.actionHref) window.location.href = topCandidate.actionHref; }}>
          {topCandidate.actionLabel}
        </Button>
      </Box>
    </motion.div>}
    {!actionIsNext && <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ justifyContent: "center", mt: 1, flexShrink: 0 }}>
      <Button data-feedback-skip variant={f?.actionHref ? "text" : "contained"} onClick={onProceed}
        sx={f?.actionHref ? { minHeight: 48, px: 2, fontSize: 16, fontWeight: 700, color: playerTokens.control } : primaryButtonSx}>
        {proceedLabel}
      </Button>
    </Stack>}
  </Box>;
}

/** アルドが話す2つのコメント。表情・サイズ・演出は実験条件に依存しない。 */
function FeedbackComment({ label, headline, body }: { label: string; headline?: string | null; body: string }) {
  return <Box component="section" aria-label={label} sx={{ display: "flex", alignItems: "flex-start", gap: { xs: 1, sm: 2 } }}>
    <RobotFigure alt="アルド" size="M" state="happy" grounding="shadow" />
    <Box sx={{ flex: 1, minWidth: 0, bgcolor: "#fff", border: `2px solid ${playerTokens.focus}`, borderRadius: 4, p: { xs: 2, sm: 2.75 } }}>
      <Typography sx={{ fontSize: 14, fontWeight: 800, mb: 0.75 }}>アルド · {label}</Typography>
      {headline && <Typography component="h3" sx={{ fontSize: { xs: 20, sm: 24 }, fontWeight: 900, lineHeight: 1.5, mb: 1, overflowWrap: "anywhere" }}>{headline}</Typography>}
      <Typography sx={{ fontSize: 18, lineHeight: 1.8, overflowWrap: "anywhere" }}>{body}</Typography>
    </Box>
  </Box>;
}

/**
 * 生成待ち（案内役。2026-11-20 方針の場面表）。
 * 考え中のマスコットと、段階に沿った一言（記録を確認している→次の一歩を
 * 考えている）で待たせる。中身には先触れしない。
 */
function FeedbackGenerating() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setStep(1), 3500);
    return () => clearTimeout(timer);
  }, []);
  return <Box role="status" sx={{ display: "flex", alignItems: "center", gap: 2, maxWidth: 640, py: 2 }}>
    <RobotFigure alt="相棒" size="M" state="thinking" motion="float" grounding="shadow" />
    <Box>
      <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
        {step === 0 ? "学習の記録を確認しているよ。" : "次の一歩を考えているよ。"}
      </Typography>
      <Typography sx={{ fontSize: 14, mt: 0.5 }}>フィードバックを準備しています。</Typography>
    </Box>
  </Box>;
}

/** 節ごとのアイコン（役割の見分け。色は意味の統一に従う：緑=できている、旗=目標、青=現在地）。 */
const SECTION_ICONS: Record<string, ReactNode> = {
  "現在地": <MyLocationIcon sx={{ fontSize: 20, color: playerTokens.focus }} />,
  "できていること": <CheckCircleIcon sx={{ fontSize: 20, color: "#16a34a" }} />,
  "改善点": <SearchIcon sx={{ fontSize: 20, color: "#64748b" }} />,
  "次の目標": <FlagIcon sx={{ fontSize: 20, color: playerTokens.focus }} />,
};

/** フィードバック本文のカード。文章の役割（節）ごとに1枚にし、本文の受け皿を広く取る。
 *  headline（生成側の要点文）は節の入口の1文として置き、本文は畳まずに続けて出す。
 *  上から一続きの話として一度で読める形にするため、本文を隠す折り畳みはしない
 *  （2026-12-01 試作：見出し先行・折り畳みの方針を撤回）。 */
function FeedbackCard({ label, body, headline }: { label: string; body: string; headline?: string | null }) {
  const icon = SECTION_ICONS[label];
  return <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
      {icon}
      <Typography component="h3" sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>{label}</Typography>
    </Box>
    {headline && <Typography sx={{ fontSize: 16, fontWeight: 700, lineHeight: 1.6, mb: 0.5 }}>{headline}</Typography>}
    <Typography sx={{ fontSize: 16, lineHeight: 1.8, overflowWrap: "anywhere" }}>{body}</Typography>
  </Box>;
}

/** 本文は初めから可視。任意の短い移動装飾だけでクリックや読了を要求しない。 */
function RevealRow({ children, index = 0, last = false }: { children: ReactNode; index?: number; last?: boolean }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { y: 6 }} animate={{ y: 0 }}
    transition={{ duration: 0.25, delay: reduce ? 0 : Math.min(index * 0.04, 0.2) }}
    style={{ paddingBottom: last ? 4 : 20 }}>
    {children}
  </motion.div>;
}
