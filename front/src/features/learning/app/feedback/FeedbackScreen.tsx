"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FlagIcon from "@mui/icons-material/Flag";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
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
import { playerTokens } from "../../player/player.tokens";
import { findUnitMission } from "../missionRegistry";
import { missionThumbnailFor } from "../MissionThumbnail";
import { wavePath, wavePoint } from "../unitPathGeometry";

const GREEN = "#16a34a";

const headingSx = {
  color: playerTokens.text, fontWeight: 700, textAlign: "center",
  fontSize: "clamp(20px, 1.8vw, 32px)", outline: "none",
} as const;

const primaryButtonSx = {
  minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, whiteSpace: "nowrap",
  bgcolor: playerTokens.focus, color: playerTokens.surface,
  "&:hover": { bgcolor: playerTokens.states.processing.stroke },
} as const;

/**
 * フィードバック画面（Issue #369、#299 の実装を 2026-11-23 に再設計）。
 * フェーズのフィードバックは、ページ遷移なしの2段構成にする：
 * 第1段は称賛だけ（呼び出し側が header に渡す。終わりました＋正解数＋
 * マスコットの反応）、アニメーションを挟んで第2段のフィードバックへ進む。
 * 自動で進むのが基本で、ボタンでも進める。動きを減らす設定では自動で
 * 進まず、ボタンで進む。
 * 第2段は 2026-12-01 の seg5 試作（ブランチ feat/feedback-screen-order-trial）で
 * 分節表示（1要素1画面のスナップスクロール）に置き換えた。設計の正本は
 * brushup サンドボックスの unit-feedback-segmented。区切りは Hattie &
 * Timperley の連鎖（目標→現在地→ギャップ→行動）を学習者が辿れる形：
 *   区切り1 結果＋意味づけ（praise をアルドの吹き出しで。適応箇所①）
 *   区切り2 Feed Up「どこへ向かうか」（単元ミッション＋波マップ＋現在地）
 *   区切り3 Feed Back「何が起きたか」（できていること＋改善点＋ギャップの名指し）
 *   区切り4 Feed Forward「次に何をするか」（ギャップの受け直し＋次の一歩。
 *           nextGoal は「到達点」として行動と対でここに置く）
 *   区切り5 解放通知（children）＋締め
 * フィールド対応は docs/feedback-screen-seg5-trial-2026-12-01.md を参照。
 * 区切り3の締め帯と区切り4の冒頭（bridge）の文は、生成文ではなく表示側の
 * テンプレート合成（定型文）である。
 * 推薦する行動が画面の主ボタンで、「そのまま次へ」の副次的な出口は
 * 生成中・失敗時を含め常時置く（着手は学習者の任意のまま）。ただし推薦先が
 * 次のフェーズそのものの場合は出口を二重に出さず、推薦を次の学習として出す。
 * フィードバックが適用されない学習者（割り当てなし等）では、
 * 称賛の段が終わるのを待ってから onUnavailable で本来の導線へ進める。
 */
export function FeedbackScreen({ kind, eventId, heading, header, summary, scene, nextPhaseKey, onAction, onProceed, proceedLabel, onUnavailable, children, courseId, phaseNames, phaseIndex, closingContentAvailable }: {
  kind: Extract<FeedbackV1Kind, "phase" | "unit">;
  eventId: string;
  heading: string;
  /** 称賛ブロック。ある場合は見出しの代わりに画面の頭になる。 */
  header?: ReactNode;
  /** 第1段の結果の要約。第2段の頭に小さく引き継ぐ（連続性）。 */
  summary?: ReactNode;
  /** ログと結び付けた学習場面（呼び出し側が記録から組み立てる）。できていることの証拠として中に入る。 */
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
  /** 単元ミッション（区切り2の目標パネルと波マップ）を引くためのコース ID。 */
  courseId?: string;
  /** 波マップのノードラベル（フェーズ名の並び）。 */
  phaseNames?: readonly string[];
  /** フェーズフィードバックでの現在地（phaseNames と同じ添字）。単元では未指定。 */
  phaseIndex?: number;
  /** 区切り5（children）を出すかどうか。未指定なら children があれば出す。 */
  closingContentAvailable?: boolean;
}) {
  const { result, error, unavailable, retry, retrying } = useFeedbackV1(kind, eventId);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const proceededRef = useRef(false);
  const unavailableRef = useRef(false);
  unavailableRef.current = unavailable;
  const reduce = useReducedMotion();
  // ページ遷移なしの2段構成（header がある場合のみ）：称賛の段 → フィードバックの段。
  const [stage, setStage] = useState<"celebration" | "feedback">(header ? "celebration" : "feedback");
  // 分節表示：画面中央の帯を横切った区切りを「見た」と記録し、現在位置にする。
  const [activeSection, setActiveSection] = useState(0);
  const [seenSections, setSeenSections] = useState<ReadonlySet<number>>(() => new Set([0]));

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
  const praise = f?.praise ?? null;
  // 推薦先が次のフェーズそのものなら、それは「選べる候補」ではなく次の学習
  // そのもの（GPT レビュー §5）。選択の体裁と二重の進むボタンをやめる。
  const actionPhase = f?.actionHref ? new URL(f.actionHref, "http://localhost").searchParams.get("phase") : null;
  const actionIsNext = !!actionPhase && !!nextPhaseKey && actionPhase === nextPhaseKey;
  // 次の一歩の固定バー（2026-11-24）：本文が縦に伸びて行動ボタンが画面下に
  // 埋もれる問題への対処。推薦先が次のフェーズそのもののときだけ、主役候補の
  // ボタンを画面下に常時ある1つだけにする（二重の出口を作らない）。
  const topCandidate = f ? feedbackCandidates(f)[0] : undefined;
  const showActionBar = stage === "feedback" && !unavailable && actionIsNext && !!topCandidate?.actionHref;

  // 区切りの組み立て（seg5）。出る区切りはデータの形で決まる。
  const mission = courseId ? findUnitMission(courseId) : undefined;
  const missionScene = courseId ? missionThumbnailFor(courseId) : null;
  const hasJourney = !!phaseNames && phaseNames.length >= 2;
  const showFeedUp = !!f && (!!mission || !!f.currentState);
  const showClosing = !!children && closingContentAvailable !== false;
  const sections: { key: string; maxWidth: number; render: (active: boolean) => ReactNode }[] = f ? [
    {
      key: "result",
      maxWidth: 760,
      render: (active) => (<>
        {header && !unavailable && <Box sx={{ textAlign: "center", mb: 2 }}>
          <Typography ref={headingRef} component="h2" tabIndex={-1} sx={{ fontSize: 18, fontWeight: 900, outline: "none" }}>あなたへの学習フィードバック</Typography>
          <Typography sx={{ fontSize: 14, mt: 0.5 }}>今回の取り組みをもとに作成されました。</Typography>
        </Box>}
        {summary && !unavailable && <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>{summary}</Box>}
        <Rise active={active} delay={0.05}>
        {praise ? (
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
            <RobotFigure alt="アルド" size="M" state="celebrate" motion="float" grounding="shadow" />
            <Box sx={{ flex: 1, minWidth: 0, bgcolor: "#fff", border: `2px solid ${playerTokens.focus}`, borderRadius: "16px", px: 2.75, py: 2.25 }}>
              <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control, mb: 0.75 }}>アルド</Typography>
              {f.praiseHeadline && <Typography sx={{ fontSize: 22, fontWeight: 900, lineHeight: 1.5, mb: 1 }}>{f.praiseHeadline}</Typography>}
              <Typography sx={{ fontSize: 18, lineHeight: 1.8 }}>{praise}</Typography>
            </Box>
          </Box>
        ) : (
          <FeedbackDelivery />
        )}
        </Rise>
      </>),
    },
    ...(showFeedUp ? [{
      key: "feedup",
      maxWidth: 960,
      render: (active: boolean) => (<>
        <GroupCaption>どこへ向かうか</GroupCaption>
        {mission && <Rise active={active} delay={0.05}><Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", overflow: "hidden", mb: 2 }}>
          {missionScene && (
            <Box sx={{ width: { xs: "100%", sm: 300 }, flexShrink: 0, height: { xs: 150, sm: "auto" }, minHeight: { sm: 176 }, overflow: "hidden", "& svg": { width: "100%", height: "100%", display: "block" } }} aria-hidden>
              {missionScene}
            </Box>
          )}
          <Box sx={{ flex: 1, minWidth: 0, px: 2.75, py: 2.25 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FlagIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
              <Typography sx={{ fontSize: 14, fontWeight: 800 }}>目標｜この単元のミッション</Typography>
            </Box>
            <Typography component="h3" sx={{ fontSize: 20, fontWeight: 900, mt: 0.75 }}>{mission.title}</Typography>
            <Typography sx={{ fontSize: 16, lineHeight: 1.8, mt: 0.5 }}>{mission.description}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1.5, flexWrap: "wrap" }}>
              <Typography sx={{ fontSize: 14, fontWeight: 700 }}>達成の条件：{mission.successCondition}</Typography>
              {kind === "unit" && <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, bgcolor: GREEN, color: "#fff", borderRadius: 999, px: 1.5, py: 0.5 }}>
                <CheckCircleIcon sx={{ fontSize: 18, color: "#fff" }} />
                <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>到達しました</Typography>
              </Box>}
            </Box>
          </Box>
        </Box></Rise>}
        {hasJourney && <Rise active={active} delay={0.25}><JourneyMap active={active} phaseNames={phaseNames} phaseIndex={kind === "unit" ? undefined : phaseIndex} isUnit={kind === "unit"} /></Rise>}
        {f.currentState && <Rise active={active} delay={0.45} sx={{ mt: 2 }}>
          <FeedbackCard label="現在地" body={f.currentState} />
        </Rise>}
      </>),
    }] : []),
    {
      key: "feedback",
      maxWidth: 760,
      render: (active) => (<>
        <GroupCaption>何が起きたか</GroupCaption>
        <Rise active={active} delay={0.05}>
        {f.strength ? (
          <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CheckCircleIcon sx={{ fontSize: 20, color: GREEN }} />
              <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>できていること</Typography>
            </Box>
            {f.strengthHeadline && <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, mt: 0.75 }}>{f.strengthHeadline}</Typography>}
            {scene}
            <Typography sx={{ fontSize: 16, lineHeight: 1.8, mt: scene ? 2 : 1 }}>{f.strength}</Typography>
          </Box>
        ) : f.explanation ? (<>
          {scene}
          <FeedbackCard label="フィードバック" body={f.explanation} />
        </>) : null}
        </Rise>
        {f.improvement && <Rise active={active} delay={0.4} sx={{ mt: 2 }}>
          <FeedbackCard label="改善点" body={f.improvement} headline={f.improvementHeadline} />
        </Rise>}
        {/* 締めのギャップ帯：以下の文は生成文ではなく表示側のテンプレート合成（定型文）。
            ギャップの名指しには生成側の improvementHeadline をそのまま使う。 */}
        {f.improvement && f.improvementHeadline ? (
          <Rise active={active} delay={0.7} sx={{ mt: 2 }}><Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: "#fff", border: `2px solid ${playerTokens.focus}`, borderRadius: "16px", px: 2.75, py: 2 }}>
            <FlagIcon sx={{ fontSize: 24, color: playerTokens.focus, flexShrink: 0 }} />
            <Box>
              <Typography sx={{ fontSize: 14, fontWeight: 800 }}>埋めるべきギャップは、この点です</Typography>
              <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6 }}>{f.improvementHeadline}</Typography>
            </Box>
          </Box></Rise>
        ) : !f.improvement && (praise || f.strength) ? (
          <Rise active={active} delay={0.7} sx={{ mt: 2 }}><Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 700 }}>目標との差は見つかりませんでした</Typography>
          </Box></Rise>
        ) : null}
      </>),
    },
    {
      key: "feedforward",
      maxWidth: 760,
      render: (active) => (<>
        <GroupCaption>次に何をするか</GroupCaption>
        {/* 冒頭の受け直し（bridge）：生成文ではなく表示側のテンプレート合成（定型文）。
            名指しする点は区切り3の締めと同じ improvementHeadline を指す。 */}
        <Rise active={active} delay={0.05}>
        {(praise || f.strength) && (f.improvement
          ? <Typography sx={{ fontSize: 18, lineHeight: 1.7, mb: 2.5 }}>だから、次に埋めるのは、<Typography component="span" sx={{ fontSize: 18, fontWeight: 900, color: playerTokens.focus }}>この点</Typography>です。</Typography>
          : <Typography sx={{ fontSize: 18, fontWeight: 700, lineHeight: 1.7, mb: 2.5 }}>差はなかったので、次は到達点へ進みます。</Typography>)}
        </Rise>
        <Rise active={active} delay={0.25}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
          <ArrowForwardIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>次の一歩</Typography>
        </Box>
        <FeedbackCandidates candidates={feedbackCandidates(f)} onAction={onAction} framing={actionIsNext ? "next" : "choice"} hideFirstAction={showActionBar} presentation="lead" destination={f.nextGoal} />
        </Rise>
      </>),
    },
    ...(showClosing ? [{
      key: "closing",
      maxWidth: 760,
      render: (active: boolean) => <ClosingReveal active={active}>{children}</ClosingReveal>,
    }] : []),
  ] : [];

  const sectionCount = sections.length;
  useEffect(() => {
    // 新しいフィードバックが来たら、見た記録と現在位置を先頭に戻す。
    setActiveSection(0);
    setSeenSections(new Set([0]));
    // sectionRefs はここで消さない：ref コールバックはコミット時に添字ごとに
    // 上書きされ、直後の IntersectionObserver effect がその要素を観測する。
  }, [result?.id]);
  useEffect(() => {
    if (stage !== "feedback" || sectionCount === 0) return;
    const root = scrollRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.index ?? 0);
          setActiveSection(idx);
          setSeenSections((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
        }
      },
      // 区切りがビューポートより長い場合でも検出できるよう、画面中央の細い帯を
      // 横切った区切りを「見た／現在位置」とする（brushup seg5 と同じ方式）。
      { root, threshold: 0, rootMargin: "-45% 0px -45% 0px" },
    );
    sectionRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [stage, sectionCount, result?.id]);

  const goToSection = (idx: number) => {
    sectionRefs.current[idx]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return <Box component="section" data-feedback-scope aria-label={heading}
    sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, p: 2, width: "100%" }}>
    <AnimatePresence mode="popLayout" initial={false}>
    {stage === "celebration" ? (
      <motion.div key="celebration" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
        {header}
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 2.6, duration: 0.4 }} style={{ display: "flex" }}>
          {/* 第1段の出口は画面の主CTAにする（GPT レビュー §1①）。自動遷移の先回り用でもある */}
          <Button variant="contained" onClick={advance} sx={primaryButtonSx}>
            今回の学びを振り返る
          </Button>
        </motion.div>
      </motion.div>
    ) : (
      <motion.div key="feedback" initial={header && !reduce ? { opacity: 0, y: 24 } : false} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, position: "relative" }}>
        {!header && <Typography ref={headingRef} component="h2" tabIndex={-1} sx={headingSx}>{heading}</Typography>}
        <Box sx={{ position: "relative", flex: 1, minHeight: 0, width: "100%" }}>
          <Box ref={scrollRef} sx={{ height: "100%", overflowY: "auto", scrollSnapType: f ? "y mandatory" : undefined, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, width: "100%" }}>
          {unavailable ? <Typography role="status" color="text.secondary">フィードバックはありません。次へ進みます。</Typography>
            : failed && !retrying ? <Stack spacing={1.5} sx={{ width: "100%", maxWidth: 640, mx: "auto" }}>
                <Alert severity="warning">フィードバックを生成できませんでした。学習は続けられます。</Alert>
                <Button variant="outlined" onClick={retry} disabled={retrying} sx={{ alignSelf: "center", minHeight: 44 }}>再生成</Button>
              </Stack>
            : !f ? <Box sx={{ display: "flex", justifyContent: "center" }}><FeedbackGenerating /></Box>
            : <>
                <FeedbackObservation id={result.id} href={f.actionHref} candidates={feedbackCandidates(f)} />
                {sections.map((section, i) => (
                  <Box key={section.key} component="section" data-index={i}
                    ref={(el: HTMLElement | null) => { sectionRefs.current[i] = el; }}
                    sx={{ minHeight: "100%", flexShrink: 0, scrollSnapAlign: "start", scrollSnapStop: "always", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", px: 2, py: 4, position: "relative" }}>
                    <Box sx={{ width: "100%", maxWidth: section.maxWidth }}>
                      {section.render(seenSections.has(i))}
                    </Box>
                    {i < sectionCount - 1 && (
                      <motion.div aria-hidden
                        animate={reduce ? undefined : { y: [0, 6, 0], opacity: [0.45, 0.9, 0.45] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                        style={{ position: "absolute", bottom: 14, left: "50%", marginLeft: -14, display: "flex" }}>
                        <KeyboardArrowDownIcon sx={{ fontSize: 28, color: playerTokens.focus }} />
                      </motion.div>
                    )}
                  </Box>
                ))}
              </>}
          {!f && children}
          </Box>
          {f && sectionCount > 1 && (
            <Box sx={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 1.25 }}>
              {sections.map((section, i) => (
                <Box key={section.key} component="button" aria-label={`${i + 1}つ目の要素へ`} onClick={() => goToSection(i)}
                  sx={{ width: i === activeSection ? 12 : 9, height: i === activeSection ? 12 : 9, borderRadius: "50%", border: "none", cursor: "pointer", p: 0,
                    bgcolor: i === activeSection ? playerTokens.focus : "#c7d3e6", transition: "all 0.25s" }} />
              ))}
            </Box>
          )}
        </Box>
        {showActionBar && <Box sx={{ height: 92, flexShrink: 0 }} />}
      </motion.div>
    )}
    </AnimatePresence>
    {showActionBar && topCandidate && <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : 0.35, duration: 0.35 }}
      style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, backgroundColor: "#fff", borderTop: "1px solid #dbe3ef", boxShadow: "0 -4px 16px rgba(15, 23, 42, 0.06)" }}>
      <Box sx={{ maxWidth: 1060, mx: "auto", px: 2, py: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
          <ArrowForwardIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>次の一歩</Typography>
        </Box>
        <Button variant="contained" sx={{ ...primaryButtonSx, flex: 1, minHeight: 52, maxWidth: 760 }}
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

/**
 * 区切り内の段階表示（brushup seg5 の Rise と同じ方式）。区切りが見えたら
 * 要素ごとに少しずつ遅らせて出す。一度見たら表示したまま。本文の表示に
 * タップや待機は要求しない。動きを減らす設定では最初から静止表示する。
 * 遅延は最大でも約1秒に収める。
 */
function Rise({ active, delay = 0, children, sx }: { active: boolean; delay?: number; children: ReactNode; sx?: object }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={active || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.35, delay: reduce ? 0 : delay, ease: "easeOut" }}
      style={{ width: "100%" }}>
      <Box sx={sx}>{children}</Box>
    </motion.div>
  );
}

/** 区切り5の解放演出：区切りに入ったとき、通知全体がグレースケールから色づく。 */
function ClosingReveal({ active, children }: { active?: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  const seen = active ?? true;
  return (
    <motion.div
      initial={reduce ? false : { filter: "grayscale(1)", opacity: 0.35, y: 16 }}
      animate={seen || reduce ? { filter: "grayscale(0)", opacity: 1, y: 0 } : { filter: "grayscale(1)", opacity: 0.35, y: 16 }}
      transition={{ duration: 0.9, delay: reduce ? 0 : 0.15, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/**
 * 波マップ（区切り2）。単元画面と同じ波形（unitPathGeometry）で、目標
 * （単元ミッションの旗）に対する現在地を描く。到達した道とフェーズは緑、
 * 未到達は下地＋番号、現在地は青い点線リング＋ラベル。
 * 単元フィードバックでは終点まで到達済み、フェーズでは phaseIndex の
 * ノードまで到達済みとして描く。
 */
function JourneyMap({ active, phaseNames, phaseIndex, isUnit }: { active: boolean; phaseNames: readonly string[]; phaseIndex?: number; isUnit: boolean }) {
  const reduce = useReducedMotion();
  const n = phaseNames.length;
  const END_T = 0.82;
  const points = phaseNames.map((_, i) => wavePoint((i / (n - 1)) * END_T));
  const first = points[0];
  const goal = wavePoint(1);
  const reachedThrough = isUnit ? n - 1 : Math.min(phaseIndex ?? -1, n - 1);
  const reachedT = reachedThrough >= 0 ? (reachedThrough / (n - 1)) * END_T : 0;
  const currentPoint = isUnit ? goal : reachedThrough >= 0 ? points[reachedThrough] : null;
  const lit = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, scale: 0.4 },
    animate: active || reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 },
    transition: { duration: reduce ? 0 : 0.32, delay: reduce ? 0 : delay, ease: "easeOut" as const },
  });
  const ariaLabel = isUnit
    ? `単元の道：${n}つのフェーズをすべて終え、終点の単元ミッションの旗に到達。現在地はその旗の位置`
    : `単元の道：${n}つのフェーズのうち${reachedThrough + 1}つ目まで到達。現在地は「${reachedThrough >= 0 ? phaseNames[reachedThrough] : ""}」の位置で、終点は単元ミッションの旗`;
  return (
    <Box sx={{ width: "100%" }}>
      <svg viewBox="0 20 1200 400" width="100%" role="img" aria-label={ariaLabel} style={{ display: "block" }}>
        {/* 下地の道 */}
        <path d={wavePath(1)} fill="none" stroke="#c3d4ec" strokeWidth={9} strokeLinecap="round" />
        {/* 到達した道：緑の線が到達点まで伸びる */}
        {reachedThrough >= 0 && <motion.path d={wavePath(isUnit ? 1 : reachedT)} fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: active || reduce ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.1, ease: "easeInOut" }} />}
        {/* スタートの旗（控えめなグレー。主役の旗と取り違えない） */}
        <g opacity={0.75}>
          <line x1={first.x} y1={first.y} x2={first.x} y2={first.y - 46} stroke="#64748b" strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${first.x},${first.y - 46} ${first.x},${first.y - 22} ${first.x + 28},${first.y - 34}`} fill="#94a3b8" />
          <text x={first.x - 6} y={first.y - 56} fontSize={24} fontWeight={700} fill={playerTokens.text}
            stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>スタート</text>
        </g>
        {points.map((point, i) => {
          const reached = i <= reachedThrough;
          return (
            <g key={i}>
              <circle cx={point.x} cy={point.y} r={40} fill={playerTokens.surface} stroke="#c3d4ec" strokeWidth={5} />
              <text x={point.x} y={point.y} textAnchor="middle" dominantBaseline="central" fontSize={28} fontWeight={800}
                fill="#64748b">{i + 1}</text>
              {reached && <motion.g {...lit(0.25 + i * 0.1)} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <circle cx={point.x} cy={point.y} r={40} fill={GREEN} stroke={playerTokens.surface} strokeWidth={5} />
                <path d={`M ${point.x - 14} ${point.y} l 9 9 l 19 -21`} fill="none" stroke={playerTokens.surface}
                  strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>}
              <motion.text x={point.x} y={point.y + 72} textAnchor="middle" fontSize={21} fontWeight={700}
                fill={playerTokens.text} stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}
                initial={reduce ? false : { opacity: 0 }} animate={{ opacity: active || reduce ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 0.25 + i * 0.1 }}>
                {phaseNames[i]}
              </motion.text>
              {!isUnit && phaseIndex === i && (
                <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: active || reduce ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 1.0 }}>
                  <circle cx={point.x} cy={point.y} r={52} fill="none" stroke={playerTokens.focus} strokeWidth={3} strokeDasharray="6 5" />
                  <text x={point.x} y={point.y - 68} textAnchor="middle" fontSize={24} fontWeight={900} fill={playerTokens.focus}
                    stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>現在地</text>
                </motion.g>
              )}
            </g>
          );
        })}
        {/* 終点：単元ミッションの旗 */}
        <motion.g initial={reduce ? false : { opacity: 0, y: 8 }} animate={active || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 1.0, ease: "easeOut" }}>
          <line x1={goal.x} y1={goal.y} x2={goal.x} y2={goal.y - 56} stroke="#475569" strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${goal.x},${goal.y - 56} ${goal.x},${goal.y - 28} ${goal.x - 32},${goal.y - 42}`} fill={playerTokens.focus} />
          <text x={goal.x + 8} y={goal.y - 68} textAnchor="end" fontSize={24} fontWeight={900} fill={playerTokens.focus}
            stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>単元ミッション</text>
        </motion.g>
        {isUnit && currentPoint && (
          <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: active || reduce ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 1.15 }}>
            <circle cx={currentPoint.x} cy={currentPoint.y} r={30} fill="none" stroke={playerTokens.focus} strokeWidth={3} strokeDasharray="6 5" />
            <text x={currentPoint.x} y={currentPoint.y + 52} textAnchor="middle" fontSize={24} fontWeight={900} fill={playerTokens.focus}
              stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>現在地</text>
          </motion.g>
        )}
      </svg>
    </Box>
  );
}

/**
 * フィードバックの受け渡し（案内役。praise が無い旧形式データ等の受け皿）。
 * 仲介の対象は「次の一歩」の提案だけではなく、機械が出した文章全体。
 * 到着の場面でマスコットが全体を手渡すことで、「システムの文書を読む」から
 * 「相棒が持ってきたものを受け取る」に変える。本文には一切触れない。
 */
function FeedbackDelivery({ state = "point" }: { state?: "point" | "celebrate" | "thinking" }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.35 }}
    style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
    <RobotFigure alt="相棒" size="M" state={state} motion="float" grounding="shadow" />
    <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "14px", px: 2, py: 1.25 }}>
      <Typography sx={{ fontSize: 18, fontWeight: 700 }}>フィードバック、持ってきたよ。</Typography>
    </Box>
  </motion.div>;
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

/** 括りの小見出し。原典の3つの問い（どこへ向かうか／何が起きたか／次に何をするか）を
 *  学習者向けの言葉で示し、文章の区切りが読む前に分かるようにする。 */
function GroupCaption({ children }: { children: ReactNode }) {
  return <Typography sx={{ fontSize: 14, fontWeight: 800, mb: 1 }}>{children}</Typography>;
}

/** フィードバック本文のカード。文章の役割（節）ごとに1枚にし、本文の受け皿を広く取る。
 *  headline（生成側の要点文）は節の入口の1文として置き、本文は畳まずに続けて出す。 */
function FeedbackCard({ label, body, headline }: { label: string; body: string; headline?: string | null }) {
  const icon = SECTION_ICONS[label];
  return <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
      {icon}
      <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>{label}</Typography>
    </Box>
    {headline && <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, mb: 0.5 }}>{headline}</Typography>}
    <Typography sx={{ fontSize: 16, lineHeight: 1.8, overflowWrap: "anywhere" }}>{body}</Typography>
  </Box>;
}
