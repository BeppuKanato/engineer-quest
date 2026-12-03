"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import FlagIcon from "@mui/icons-material/Flag";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { Alert, Box, Button, CircularProgress, Paper, Typography } from "@mui/material";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";

import type { LearningObserver } from "../../../lib/learningEvents";
import { useLearningVisit, type LearningInstrumentation } from "../instrumentation/useLearningVisit";
import type { LearningRewards } from "../app/rewards";
import { AnswerFeedbackNotice } from "../assessment/AnswerFeedback";

import { playerTokens } from "../player/player.tokens";
import { unitText } from "./unit.content";
import { findOptionalPhase } from "./optionalPhases";
import { OptionalPhaseChip, OptionalPhaseFlowButton } from "./OptionalPhaseNote";
import type { UnitOptionalPhase, UnitPhase, UnitPhaseSummary } from "./unit.types";
import { PhaseBridgeScreen } from "../bfs/unit/PhaseBridgeScreen";
import { UnitFinalResult, UnitResultScreen } from "../bfs/unit/UnitResultScreens";
import { FeedbackPositionFigure } from "../app/feedback/FeedbackPositionFigure";

type Screen = { kind: "phase"; index: number } | { kind: "result"; index: number } | { kind: "bridge"; index: number } | { kind: "final" } | { kind: "feedback"; index: number } | { kind: "unitFeedback" };

/** フィードバックの対象になる確認フェーズ（3・5・6）。#202 */
const isCheckPhase = (phase: UnitPhase) => phase.phase === 3 || phase.phase === 5 || phase.phase === 6;

/**
 * 単品で確認済みの教材を、単元のフェーズ定義に沿って接続する。
 * - 遷移は指針の3類型に従い、unit.content.ts の transitionOut で駆動する。
 * - 未指定時は画面内だけのプレビュー。アプリは任意の初期進捗・保存・計装ポートを接続する。
 * - 一度開いたフェーズはマウントしたまま隠し、戻ったときに状態（再生位置、回答、書いたコード）が残るようにする。
 */
export type LearningUnitPreviewProps = {
  embedded?: boolean;
  initialPhaseIndex?: number | null;
  initialFurthestIndex?: number;
  initialUnitComplete?: boolean;
  initialCompletedPhases?: readonly string[];
  initialSummaries?: Readonly<Record<number, UnitPhaseSummary>>;
  codeDraftBaseKey?: string;
  onCodeDraftError?: (failed: boolean) => void;
  onPhaseComplete?: (phaseKey: string, summary?: UnitPhaseSummary) => Promise<void>;
  onFinalResult?: () => void;
  onLearningEvent?: (event: Parameters<LearningObserver>[0] & { phaseKey?: string }) => void;
  rewards?: LearningRewards;
  renderRewards?: (rewards: LearningRewards) => ReactNode;
  /** 最終リザルトの新着実績の件数予告（バブルソートの2ステージ表示が使う）。 */
  finalUnlockCount?: number;
  // 実績の提示（#333）。結果画面のバンドと最終リザルトの新着ゾーンの差し込み口。
  renderPhaseAchievements?: (phaseKey: string) => ReactNode;
  renderNewAchievements?: () => ReactNode;
  // 大目標の達成の提示（#370）。結果画面のバンドと最終リザルトのゾーンの差し込み口。
  renderPhaseGoalAchievement?: (phaseKey: string) => ReactNode;
  renderFinalGoalAchievement?: () => ReactNode;
  // フィードバック接続（#202／#369）。確認フェーズ（3・5・6）の完了保存後に先行生成を
  // 依頼する。表示は結果画面の付属ではなく専用画面が担う：結果画面の前進で
  // フィードバック画面へ入り（renderPhaseFeedbackScreen）、最終結果からは
  // 専用の入口ボタンで単元のフィードバック画面へ進む（renderUnitFeedbackScreen）。
  // 位置の図は学習状態を持つこのコンテナが組み立てて nav.figure で渡す。
  onCheckPhaseCompleted?: (phaseKey: string, nextPhaseKey: string | null) => void;
  /** フィードバックがこの学習者に適用される見込みがあるか。false の間は結果画面の前進が従来のブリッジへ向かう。 */
  feedbackEnabled?: boolean;
  renderPhaseFeedbackScreen?: (phaseKey: string, nextPhaseKey: string | null, nav: { goToPhase: (phaseKey: string) => void; goNext: () => void; goBack: () => void; figure: ReactNode; header?: ReactNode; summary?: ReactNode; scene?: ReactNode }) => ReactNode;
  renderUnitFeedbackScreen?: (nav: { goBack: () => void; goToPhase: (phaseKey: string) => void; figure: ReactNode; summary?: ReactNode }) => ReactNode;
};
type UnitPhaseViewProps = LearningInstrumentation & {
  embedded: true;
  onComplete: (summary?: UnitPhaseSummary) => void;
  onNext: () => void;
  nextLabel: string;
  advancePending: boolean;
  achievements?: ReactNode;
  codeDraftBaseKey?: string;
  onCodeDraftError?: (failed: boolean) => void;
  onShowFinalResult: () => void;
  /**
   * 任意フェーズ（unit/optionalPhases のカタログ）に滞在していることを
   * 上部の区別表示へ知らせる。任意フェーズの中身を持つ画面だけが、
   * 開いている間はその ID を、閉じたら null を渡す。
   */
  onOptionalPhaseActive?: (optionalPhaseId: string | null) => void;
  /**
   * 上部の流れの任意フェーズ要素を押したときの「開く」要求。
   * 任意フェーズの中身を持つ画面だけが、seq の変化を見て自分を開く。
   * 要求は対象フェーズの画面へ遷移した直後に届く（未訪問なら初回マウント時）。
   */
  optionalPhaseOpenRequest?: { phaseId: string; seq: number } | null;
};
export type UnitPhaseView = ComponentType<UnitPhaseViewProps>;
export type LearningUnitDefinition = {
  readonly title: string;
  readonly phases: readonly UnitPhase[];
  readonly views: Readonly<Record<string, UnitPhaseView>>;
  readonly resultFigure: ReactNode;
  /**
   * この単元に中身がある任意フェーズのカタログ ID（unit/optionalPhases）。
   * 宣言した単元だけ、上部の流れにその任意フェーズの要素が出て、
   * 押すと中身へ直接移動できる。中身の無い任意フェーズは宣言しない。
   */
  readonly optionalPhaseIds?: readonly string[];
  readonly firstAttemptResult?: boolean;
  readonly finalResult: { readonly title: string; readonly closing: string };
  /** BFS の単品プレビューは従来のバックグラウンド再生を維持する。 */
  readonly keepHiddenPlayersRunning?: boolean;
  /**
   * 結果画面の差し込み（単元ごとの UnitResultScreens を持つ単元用）。
   * 未指定時は BFS の UnitResultScreen を resultFigure と一緒に使う。
   * nextLabel はフィードバック画面が続く場合にだけ「フィードバックを見る」が入る。
   */
  readonly renderResultScreen?: (args: {
    phase: UnitPhase;
    summary?: UnitPhaseSummary;
    onNext: () => void;
    nextLabel?: string;
    achievements?: ReactNode;
    goalAchievement?: ReactNode;
  }) => ReactNode;
  /**
   * 最終リザルトの差し込み。未指定時は BFS の UnitFinalResult を使う。
   * staged は「修了直後の到達かどうか」（再訪時は false）で、バブルソートの
   * 2ステージ表示が使う。finalUnlockCount はその前進ボタンの件数予告。
   */
  readonly renderFinalResult?: (args: {
    summaries: Readonly<Record<number, UnitPhaseSummary>>;
    onReviewPhase: (index: number) => void;
    rewards?: LearningRewards;
    renderRewards?: (rewards: LearningRewards) => ReactNode;
    onShowFeedback?: () => void;
    newAchievements?: ReactNode;
    goalAchievement?: ReactNode;
    staged: boolean;
    finalUnlockCount?: number;
  }) => ReactNode;
  /** フィードバック画面へ渡す祝祭ヘッダー（バブルソートの確定形）。 */
  readonly feedbackHeader?: (args: { phase: UnitPhase; summary?: UnitPhaseSummary; achievements?: ReactNode; goalAchievement?: ReactNode }) => ReactNode;
  /** フィードバック画面へ渡す要約行。 */
  readonly feedbackSummary?: (args: { phase: UnitPhase; summary?: UnitPhaseSummary }) => ReactNode;
  /** フィードバック画面へ渡す、ログと結び付けた場面。作れないフェーズは undefined。 */
  readonly feedbackScene?: (args: { phase: UnitPhase; index: number; summary?: UnitPhaseSummary }) => ReactNode | undefined;
  /** 単元フィードバック画面へ渡す要約行。 */
  readonly unitFeedbackSummary?: (summaries: Readonly<Record<number, UnitPhaseSummary>>) => ReactNode;
  /**
   * 結果遷移フェーズの保存確定後、結果画面を経由せずフィードバック画面へ
   * 直接移る（バブルソートの確定形。称賛はフィードバック画面の頭が担う）。
   */
  readonly directFeedbackOnResultComplete?: boolean;
};

export function LearningUnitPreview({ unit, finalUnlockCount, embedded = false, initialPhaseIndex = 0, initialFurthestIndex, initialUnitComplete = false, initialCompletedPhases = [], initialSummaries = {}, codeDraftBaseKey, onCodeDraftError, onPhaseComplete, onFinalResult, onLearningEvent, rewards, renderRewards, renderPhaseAchievements, renderNewAchievements, renderPhaseGoalAchievement, renderFinalGoalAchievement, onCheckPhaseCompleted, feedbackEnabled = false, renderPhaseFeedbackScreen, renderUnitFeedbackScreen }: LearningUnitPreviewProps & { unit: LearningUnitDefinition }) {
  const { phases } = unit;
  const first = initialPhaseIndex === null ? null : Math.max(0, Math.min(initialPhaseIndex, phases.length - 1));
  const [screen, setScreen] = useState<Screen>(first === null ? { kind: "final" } : { kind: "phase", index: first });
  const screenRef = useRef(screen);
  const [furthest, setFurthest] = useState(initialFurthestIndex ?? first ?? phases.length - 1);
  const [visited, setVisited] = useState<ReadonlySet<number>>(() => new Set(first === null ? [] : [first]));
  const [summaries, setSummaries] = useState<Readonly<Record<number, UnitPhaseSummary>>>(initialSummaries);
  const [completed, setCompleted] = useState(() => new Set(initialCompletedPhases));
  const [unitComplete, setUnitComplete] = useState(initialUnitComplete || first === null);
  // 任意フェーズに滞在中かどうかは、流れの要素の状態表示と、上部の
  // 区別チップのためにここで持つ（2026-11-28）。
  const [activeOptionalPhaseId, setActiveOptionalPhaseId] = useState<string | null>(null);
  const activeOptionalPhase = findOptionalPhase(activeOptionalPhaseId);
  // 上部の流れに出す任意フェーズ。この単元に中身があるものだけを単元定義が
  // 宣言し、名前・位置はカタログから引く（表示側に直書きしない）。
  const flowOptionalPhases = useMemo(
    () => (unit.optionalPhaseIds ?? []).map(id => findOptionalPhase(id)).filter((o): o is UnitOptionalPhase => !!o),
    [unit.optionalPhaseIds],
  );
  const [optionalOpenRequest, setOptionalOpenRequest] = useState<{ phaseId: string; seq: number } | null>(null);
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const reviewCounts = useRef<Record<string, number>>({});
  const [failed, setFailed] = useState<{ index: number; summary?: UnitPhaseSummary } | null>(null);
  const observer = useRef(onLearningEvent);
  useEffect(() => { screenRef.current = screen; observer.current = onLearningEvent; }, [screen, onLearningEvent]);
  const failedRef = useRef<{ index: number; summary?: UnitPhaseSummary } | null>(null);
  useEffect(() => { failedRef.current = failed; }, [failed]);
  const phaseKey = screen.kind === "final" || screen.kind === "unitFeedback" ? undefined : phases[screen.index].id;
  const onUnitEvent = useCallback<LearningObserver>(event => onLearningEvent?.({ ...event,
    phaseKey: typeof event.payload?.phaseKey === "string" ? event.payload.phaseKey : undefined,
  }), [onLearningEvent]);
  useLearningVisit(onLearningEvent ? onUnitEvent : undefined, screen.kind === "phase", "phase_start", phaseKey, { phaseKey });
  useLearningVisit(onLearningEvent ? onUnitEvent : undefined, screen.kind === "result", "phase_result_view", phaseKey, { phaseKey });
  useLearningVisit(onLearningEvent ? onUnitEvent : undefined, screen.kind === "bridge", "phase_bridge_view", phaseKey, { phaseKey });
  useLearningVisit(onLearningEvent, screen.kind === "final", "unit_result_view");
  useLearningVisit(onLearningEvent ? onUnitEvent : undefined, screen.kind === "feedback", "feedback_view", phaseKey, { phaseKey });
  useLearningVisit(onLearningEvent, screen.kind === "unitFeedback", "unit_feedback_view");
  useEffect(() => { if (screen.kind === "final") onFinalResult?.(); }, [screen.kind, onFinalResult]);
  // 非表示への切替で閉じる滞在区間や、開始済みの非同期実行結果も元のフェーズへ記録する。
  const phaseObservers = useMemo(() => phases.map((phase): LearningObserver => event => {
    observer.current?.({ ...event, phaseKey: phase.id });
  }), [phases]);

  const goToPhase = useCallback((index: number) => {
    if (busy.current) return;
    const previous = screenRef.current;
    const reviewing = previous.kind === "final" || previous.kind === "unitFeedback" || (previous.kind === "bridge" ? index < previous.index : index <= previous.index);
    const target = phases[index].id;
    if (reviewing) reviewCounts.current[target] = (reviewCounts.current[target] ?? 0) + 1;
    observer.current?.({ eventType: "phase_move", phaseKey: phases[index].id, payload: { from: previous.kind === "final" || previous.kind === "unitFeedback" ? "final" : phases[previous.index].id, to: phases[index].id,
      direction: reviewing ? "review" : "forward", reviewCount: reviewCounts.current[target] ?? 0 } });
    setVisited(current => (current.has(index) ? current : new Set(current).add(index)));
    setScreen({ kind: "phase", index });
  }, [phases]);

  // 流れの任意フェーズ要素を押したとき: 中身を持つフェーズ（アンカーの次の
  // フェーズ）へ移動し、その画面へ「開く」要求を渡す。進捗の計算には含めない。
  const openOptionalPhase = useCallback((optional: UnitOptionalPhase) => {
    const target = phases.findIndex(p => p.phase === optional.anchorPhase + 1);
    if (target < 0) return;
    goToPhase(target);
    setOptionalOpenRequest(current => ({ phaseId: optional.id, seq: (current?.seq ?? 0) + 1 }));
  }, [phases, goToPhase]);

  // ブリッジからの前進は phase_move（forward）として記録し、対象フェーズを開く。
  const proceedFromBridge = useCallback((index: number) => {
    observer.current?.({ eventType: "phase_move", phaseKey: phases[index].id, payload: { from: phases[index - 1].id, to: phases[index].id,
      direction: "forward", reviewCount: 0 } });
    setVisited(current => (current.has(index) ? current : new Set(current).add(index)));
    setScreen({ kind: "phase", index });
  }, [phases]);

  const handleComplete = useCallback(async (index: number, summary?: UnitPhaseSummary) => {
    if (busy.current) return;
    const phase = phases[index];
    // リザルト遷移のフェーズ（3・5）は、保存を待たずに結果画面へ移る（#317 案1）。
    // 完了ビューが保存往復の間だけ閃く問題への対処で、保存は並行して行う。
    // 失敗時は結果画面上でも警告と再試行が出る（failed の Alert は画面種別に依らない）。
    // 保存のリトライでは、遷移と phase_complete の記録を繰り返さない。
    // 結果画面のフィードバックは保存の確定後にマウントする（未保存のまま先行リクエストすると
    // 未完了として404になり、その画面では二度と表示されないため。#202）。
    if (phase.transitionOut === "result") {
      const retrying = failedRef.current?.index === index;
      const movedToResult = retrying || (screenRef.current.kind === "phase" && screenRef.current.index === index);
      busy.current = true; setSaving(true);
      if (!retrying) {
        observer.current?.({ eventType: "phase_complete", phaseKey: phase.id, payload: { summary } });
        if (summary) setSummaries(current => ({ ...current, [index]: summary }));
        setCompleted(current => new Set(current).add(phase.id));
        setFurthest(current => Math.max(current, Math.min(index + 1, phases.length - 1)));
        const current = screenRef.current;
        if (current.kind === "phase" && current.index === index) setScreen({ kind: "result", index });
      }
      try {
        if (onPhaseComplete) await onPhaseComplete(phase.id, summary);
        // 確認フェーズの完了が保存できたら、結果画面の表示前に生成を始める（#202）。
        if (onCheckPhaseCompleted && isCheckPhase(phase)) {
          onCheckPhaseCompleted(phase.id, phases[index + 1]?.id ?? null);
        }
        setFailed(null);
        // バブルソートの確定形: 保存が確定したら結果画面を経由せずフィードバックへ直接移る。
        if (unit.directFeedbackOnResultComplete && isCheckPhase(phase) && feedbackEnabled && renderPhaseFeedbackScreen) {
          const now = screenRef.current;
          const stillThere = (now.kind === "result" && now.index === index)
            || (movedToResult && now.kind === "phase" && now.index === index);
          if (stillThere) setScreen({ kind: "feedback", index });
        }
      } catch { setFailed({ index, summary }); }
      finally { busy.current = false; setSaving(false); }
      return;
    }
    busy.current = true; setSaving(true); setFailed(null);
    try {
      if (onPhaseComplete) await onPhaseComplete(phases[index].id, summary);
      // 確認フェーズの完了が保存できたら、結果画面の表示前に生成を始める（#202）。
      if (onCheckPhaseCompleted && isCheckPhase(phases[index])) {
        onCheckPhaseCompleted(phases[index].id, phases[index + 1]?.id ?? null);
      }
      observer.current?.({ eventType: "phase_complete", phaseKey: phases[index].id, payload: { summary } });
      if (summary) setSummaries(current => ({ ...current, [index]: summary }));
      setCompleted(current => new Set(current).add(phases[index].id));
      setFurthest(current => Math.max(current, Math.min(index + 1, phases.length - 1)));
      const transition = phases[index].transitionOut;
      if (transition === "final") setUnitComplete(true);
      const current = screenRef.current;
      if (onPhaseComplete && (current.kind !== "phase" || current.index !== index)) return;
      // フェーズ7（final）は自動遷移しない。学習者がフェーズ7画面の
      // 「単元の結果を見る」を押したときだけ最終結果へ進む（#305 案A'）。
      if (transition === "result") setScreen({ kind: "result", index });
      else if (transition === "bridge") {
        busy.current = false;
        setScreen({ kind: "bridge", index: index + 1 });
      }
    } catch { setFailed({ index, summary }); }
    finally { busy.current = false; setSaving(false); }
  }, [phases, onPhaseComplete, onCheckPhaseCompleted, unit, feedbackEnabled, renderPhaseFeedbackScreen]);

  const completeHandlers = useMemo(
    () => phases.map((_, index) => (summary?: UnitPhaseSummary) => { void handleComplete(index, summary); }),
    [phases, handleComplete],
  );

  const renderPhase = (index: number): ReactNode => {
    const phase = phases[index];
    const View = unit.views[phase.id];
    const visible = screen.kind === "phase" && screen.index === index;
    const next = phases[index + 1];
    // 応用問題（result-in-phase）の前進はフィードバック画面を経由するため、
    // ボタンの文言も行き先に合わせる（「自分で実装へ進む」と書いて
    // フィードバックが始まるのは不整合。2026-12-03 所有者レビュー E2）。
    const nextGoesToFeedback = phase.transitionOut === "result-in-phase" && isCheckPhase(phase) && feedbackEnabled && !!renderPhaseFeedbackScreen;
    return <View embedded active={visible || (!onLearningEvent && !!unit.keepHiddenPlayersRunning)}
      onLearningEvent={onLearningEvent ? phaseObservers[index] : undefined}
      onComplete={completeHandlers[index]}
      nextLabel={nextGoesToFeedback ? "フィードバックを見る" : next ? `${next.formalName}へ進む` : "次へ進む"}
      onNext={() => {
        if (busy.current || !completed.has(phase.id)) return;
        // 応用問題（result-in-phase）の結果からの前進も、確認フェーズの結果画面と
        // 同じくフィードバック専用画面を経由する（#369）。
        if (phase.transitionOut === "result-in-phase" && isCheckPhase(phase) && feedbackEnabled && renderPhaseFeedbackScreen && !saving && !failed) setScreen({ kind: "feedback", index });
        else setScreen({ kind: "bridge", index: index + 1 });
      }}
      advancePending={saving}
      achievements={visible && phase.transitionOut === "result-in-phase" ? renderPhaseAchievements?.(phase.id) : undefined}
      codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError}
      onOptionalPhaseActive={setActiveOptionalPhaseId}
      optionalPhaseOpenRequest={optionalOpenRequest}
      onShowFinalResult={() => { if (!busy.current && unitComplete) setScreen({ kind: "final" }); }} />;
  };

  const isCompleted = (index: number) => completed.has(phases[index].id);
  const isCurrent = (index: number) => (screen.kind === "phase" || screen.kind === "result" || screen.kind === "bridge" || screen.kind === "feedback") && screen.index === index;
  // フィードバック専用画面の現在位置の図（#369）。完了集合と現在位置から組み立てる。
  const buildFeedbackFigure = (currentIndex: number, allDone: boolean): ReactNode => (
    <FeedbackPositionFigure
      states={phases.map((phase, index) => index === currentIndex ? "current" : allDone || completed.has(phase.id) ? "done" : "upcoming")}
      phaseNames={phases.map(phase => phase.formalName)} />
  );

  return <Box component={embedded ? "div" : "main"} sx={{ height: embedded ? "100%" : "100dvh", minHeight: 0, display: "flex", flexDirection: "column", bgcolor: playerTokens.background, color: playerTokens.text }}>
    <Box component="header" sx={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 1.5, px: { xs: 1, sm: 2 }, py: 1, borderBottom: `1px solid ${playerTokens.layers.layer1}` }}>
      <Typography component="h1" sx={{ fontSize: 16, fontWeight: 700, whiteSpace: "nowrap" }}>{unit.title}</Typography>
      <Box role="navigation" aria-label={unitText.navLabel} sx={{ display: "flex", alignItems: "center", gap: 0.5, overflowX: "auto", flex: 1, py: 0.25 }}>
        {phases.map((phase, index) => {
          const completed = isCompleted(index);
          const current = isCurrent(index);
          const reachable = index <= furthest;
          return <Fragment key={phase.id}>
          {index > 0 && <ArrowForwardIcon aria-hidden sx={{ fontSize: 14, flexShrink: 0, color: playerTokens.states.completed.stroke }} />}
          <Button disabled={!reachable || saving} onClick={() => goToPhase(index)}
            aria-current={current ? "step" : undefined}
            startIcon={completed && !current ? <CheckIcon sx={{ fontSize: 16 }} /> : phase.transitionOut === "final" ? <FlagIcon sx={{ fontSize: 16 }} /> : undefined}
            sx={{
              minHeight: 36, px: 1.25, whiteSpace: "nowrap", fontSize: 13.5, borderRadius: 999,
              color: current ? playerTokens.surface : playerTokens.text,
              bgcolor: current ? playerTokens.focus : "transparent",
              border: `2px solid ${current ? playerTokens.focus : completed ? playerTokens.focus : playerTokens.states.idle.stroke}`,
              "&:hover": { bgcolor: current ? playerTokens.states.processing.stroke : playerTokens.layers.layer0 },
              "&.Mui-disabled": { color: playerTokens.states.completed.stroke, borderColor: playerTokens.layers.layer1 },
            }}>
            {phase.transitionOut === "final" ? "最終チャレンジ" : `${phase.phase}. ${phase.shortName}`}
          </Button>
          {flowOptionalPhases.filter(optional => optional.anchorPhase === phase.phase).map(optional => {
            const target = phases.findIndex(p => p.phase === optional.anchorPhase + 1);
            if (target < 0) return null;
            // availability: "mission" は、中身を持つフェーズ（最終チャレンジ）に
            // 挑戦できる状態になってから押せる。進捗の到達範囲（furthest）で判定する。
            const available = optional.availability === "always" || target <= furthest;
            return <Fragment key={optional.id}>
              <ArrowForwardIcon aria-hidden sx={{ fontSize: 14, flexShrink: 0, color: playerTokens.states.completed.stroke }} />
              <OptionalPhaseFlowButton phase={optional} disabled={!available || saving}
                active={activeOptionalPhaseId === optional.id}
                onOpen={() => openOptionalPhase(optional)} />
            </Fragment>;
          })}
          </Fragment>;
        })}
        {unitComplete && <>
          <ArrowForwardIcon aria-hidden sx={{ fontSize: 14, flexShrink: 0, color: playerTokens.states.completed.stroke }} />
          <Button onClick={() => setScreen({ kind: "final" })}
          aria-current={screen.kind === "final" || screen.kind === "unitFeedback" ? "step" : undefined}
          startIcon={<EmojiEventsIcon sx={{ fontSize: 16 }} />}
          sx={{
            minHeight: 36, px: 1.25, whiteSpace: "nowrap", fontSize: 13.5, borderRadius: 999,
            color: screen.kind === "final" || screen.kind === "unitFeedback" ? playerTokens.surface : playerTokens.text,
            bgcolor: screen.kind === "final" || screen.kind === "unitFeedback" ? playerTokens.focus : "transparent",
            border: `2px solid ${playerTokens.focus}`,
            "&:hover": { bgcolor: screen.kind === "final" || screen.kind === "unitFeedback" ? playerTokens.states.processing.stroke : playerTokens.layers.layer0 },
          }}>
          {unitText.finalChip}
          </Button>
        </>}
      </Box>
      {/* 任意フェーズに滞在している間だけ出す区別表示。流れの列の要素は
          破線の下位要素として出し、滞在先の名前と位置はここでも示す。 */}
      {activeOptionalPhase && (
        <Box role="status" sx={{ display: "flex", alignItems: "center", gap: 0.75, flexShrink: 0 }}>
          <OptionalPhaseChip />
          <Typography sx={{ fontSize: 13.5, fontWeight: 700, whiteSpace: "nowrap" }}>
            {activeOptionalPhase.name}（段階{activeOptionalPhase.anchorPhase}のあと）
          </Typography>
        </Box>
      )}
    </Box>
    {/* 保存中は busy ガードで移動・完了が実際に止まるのに、見た目は押せるままだった。
        実態に合わせ、保存中は段階ボタン無効＋本文 inert＋その旨を文で出す（保存処理自体は不変）。
        他の単元プレビュー（コピー群）にも同じ直しを入れている。 */}
    {saving && (
      <Paper role="status" elevation={6} sx={{ position: "fixed", left: "50%", bottom: 24, transform: "translateX(-50%)", zIndex: 1250, display: "flex", alignItems: "center", gap: 1.25, px: 2.25, py: 1.25, borderRadius: 999, pointerEvents: "none" }}>
        <CircularProgress size={18} thickness={5} />
        <Typography sx={{ fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>進捗を保存しています…</Typography>
      </Paper>
    )}
    {failed && <Alert severity="error" action={<Button onClick={() => void handleComplete(failed.index, failed.summary)}>再試行</Button>}>進捗を保存できませんでした。再試行してから次へ進んでください。</Alert>}
    {screen.kind === "phase" && (
      <Box sx={{ flexShrink: 0, display: "flex", justifyContent: "center" }}>
        <Box sx={{ width: screen.index === 6 ? "100%" : "84vw" }}>
          <AnswerFeedbackNotice assessmentId={phaseKey} />
        </Box>
      </Box>
    )}
    {/* 画面より高い内容はこの中でスクロールさせ、白い画面の外（body のグレー背景）へ
        はみ出して描かれないようにする（#303）。背景色もこの箱が担う。
        結果・ブリッジ・最終結果では、この箱が唯一のスクロール領域になる（#298）。 */}
    <Box inert={!!failed || saving || undefined} sx={{ flex: 1, minHeight: 0, display: "flex", justifyContent: "center", overflowY: "auto", bgcolor: playerTokens.background }}>
      <Box sx={{ width: screen.kind === "phase" && screen.index === 6 ? "100%" : "84vw", height: screen.kind === "phase" ? "100%" : "auto", minHeight: "100%", display: "flex", flexDirection: "column" }}>
        {phases.map((phase, index) => visited.has(index) && (
          <Box key={phase.id} sx={{ display: screen.kind === "phase" && screen.index === index ? "flex" : "none", flexDirection: "column", flex: 1, minHeight: 0 }}>
            {renderPhase(index)}
          </Box>
        ))}
        {screen.kind === "result" && (() => {
          const resultOnNext = isCheckPhase(phases[screen.index]) && feedbackEnabled && renderPhaseFeedbackScreen && !saving && !failed
            ? () => setScreen({ kind: "feedback", index: screen.index })
            : () => setScreen({ kind: "bridge", index: screen.index + 1 });
          const resultAchievements = renderPhaseAchievements?.(phases[screen.index].id);
          const resultGoalAchievement = renderPhaseGoalAchievement?.(phases[screen.index].id);
          return unit.renderResultScreen
            ? unit.renderResultScreen({
                phase: phases[screen.index], summary: summaries[screen.index], onNext: resultOnNext,
                nextLabel: isCheckPhase(phases[screen.index]) && feedbackEnabled && renderPhaseFeedbackScreen ? "フィードバックを見る" : undefined,
                achievements: resultAchievements, goalAchievement: resultGoalAchievement,
              })
            : <UnitResultScreen phase={phases[screen.index]} summary={summaries[screen.index]} figure={unit.resultFigure} firstAttemptOnly={unit.firstAttemptResult}
                onNext={resultOnNext} achievements={resultAchievements} goalAchievement={resultGoalAchievement} />;
        })()}
        {screen.kind === "feedback" && renderPhaseFeedbackScreen?.(phases[screen.index].id, phases[screen.index + 1]?.id ?? null, {
          // 推薦先が任意フェーズ（6.5 等）の場合は、対象フェーズを開く要求として
          // 扱う。通常フェーズの findIndex だけだと黙って無反応になる
          // （2026-12-03 所有者レビュー E6）。
          goToPhase: key => {
            const optional = findOptionalPhase(key);
            if (optional) { openOptionalPhase(optional); return; }
            const target = phases.findIndex(p => p.id === key);
            if (target >= 0) goToPhase(target);
          },
          goNext: () => setScreen({ kind: "bridge", index: screen.index + 1 }),
          goBack: () => setScreen({ kind: "result", index: screen.index }),
          figure: buildFeedbackFigure(screen.index, false),
          header: unit.feedbackHeader?.({ phase: phases[screen.index], summary: summaries[screen.index],
            achievements: renderPhaseAchievements?.(phases[screen.index].id),
            goalAchievement: renderPhaseGoalAchievement?.(phases[screen.index].id) }),
          summary: unit.feedbackSummary?.({ phase: phases[screen.index], summary: summaries[screen.index] }),
          scene: unit.feedbackScene?.({ phase: phases[screen.index], index: screen.index, summary: summaries[screen.index] }),
        })}
        {screen.kind === "bridge" && (
          <PhaseBridgeScreen phase={phases[screen.index]} total={phases.length} onProceed={() => proceedFromBridge(screen.index)} />
        )}
        {screen.kind === "final" && (unit.renderFinalResult
          ? unit.renderFinalResult({
              summaries, onReviewPhase: goToPhase, rewards, renderRewards,
              onShowFeedback: feedbackEnabled && renderUnitFeedbackScreen ? () => setScreen({ kind: "unitFeedback" }) : undefined,
              newAchievements: renderNewAchievements?.(), goalAchievement: renderFinalGoalAchievement?.(),
              staged: !(initialUnitComplete || first === null), finalUnlockCount,
            })
          : <UnitFinalResult phases={phases} result={unit.finalResult} rewards={rewards} renderRewards={renderRewards} newAchievements={renderNewAchievements?.()} summaries={summaries} onReviewPhase={goToPhase}
              onShowFeedback={feedbackEnabled && renderUnitFeedbackScreen ? () => setScreen({ kind: "unitFeedback" }) : undefined} goalAchievement={renderFinalGoalAchievement?.()} />
        )}
        {screen.kind === "unitFeedback" && renderUnitFeedbackScreen?.({
          goBack: () => setScreen({ kind: "final" }),
          // 単元フィードバックの推薦リンクも、フェーズフィードバックと同じく
          // 画面内遷移で対象フェーズへ移動できるようにする（E6）。
          goToPhase: key => {
            const optional = findOptionalPhase(key);
            if (optional) { openOptionalPhase(optional); return; }
            const target = phases.findIndex(p => p.id === key);
            if (target >= 0) goToPhase(target);
          },
          figure: buildFeedbackFigure(phases.length - 1, true),
          summary: unit.unitFeedbackSummary?.(summaries),
        })}
      </Box>
    </Box>
  </Box>;
}
