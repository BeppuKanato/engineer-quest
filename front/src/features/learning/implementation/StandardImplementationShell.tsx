"use client";

import Editor, { type OnMount } from "@monaco-editor/react";
import { LEARNING_EDITOR_THEME, learningEditorTextCursor, setupLearningEditor } from "../code/learningEditor";
import { Box, Button, LinearProgress, Tab, Tabs, Typography } from "@mui/material";
import { useCallback, useEffect, useId, useRef, useState, type ComponentType } from "react";

import { disposePyodideRunner, preparePyodide } from "../../../lib/pyodideRunner";
import type { LearningInstrumentation } from "../instrumentation/useLearningVisit";
import { ImplementationLevelSelector } from "./ImplementationLevelSelector";
import type { ImplementationInputLevel } from "./inputLevel";
import { useImplementationInputLevel } from "./useImplementationInputLevel";
import { courseIdFromDraftKey, type ImplementationClearRecord } from "./answerReveal";
import { checkUsedAiConsultation } from "./checkAiConsultation";
import { useSolutionRevealAttempt } from "./useSolutionRevealAttempt";
import { useUserSession } from "@/app/component/userSession";

import { DrawnCheck } from "../app/DrawnCheck";
import { ResultConfetti } from "../app/ResultConfetti";
import { useSoundEffect } from "../../../app/component/soundFeedback";
import { useErrorLineDecoration } from "../../../hooks/useErrorLineDecoration";
import { playerTokens } from "../player/player.tokens";
import { editorTokens as colors } from "./editor.tokens";
import { recordHintUsage, type HintLevel, type HintUsage } from "./implementationShared";
import type { ProgramFreeResultLike, ProgramImplementationSummary, ProgramOutcomeLike } from "./ProgramImplementationShell";

/**
 * フェーズ7（プログラム形式・標準形）の共通の器。
 * 2026-11-28 の共通化で、単元ごとに複製されていた画面（バブルソート・
 * 貪欲法・穴掘り法・棒倒し法の約257行×4本）をここへ寄せた。単元側は
 * 題材データと結果表示・ヒント・トレース・実行関数を差し込むだけにする。
 * 見た目と挙動は共通化前の各単元画面と同一に保つ。
 *
 * あわせて、完了記録（clears）の配線をこの器に持たせた。これまでは
 * 幅優先・深さ優先・二分探索にしか無かった記録が、全単元で残るようになる。
 * 解法例のバルブはこの系統には無いため viewedSolution は常に false で、
 * ヒント・AI相談・書き方レベルを記録する。試行開始時刻はバルブと同じ
 * 永続化の仕組み（useSolutionRevealAttempt）で持ち、完了時にリセットする。
 */

export type StandardTestLike = { readonly id: string };

export type StandardImplementationContent<TTest extends StandardTestLike> = {
  readonly id: string;
  readonly caption: string;
  readonly tests: readonly TTest[];
  readonly templates: Readonly<Record<ImplementationInputLevel, string>>;
  readonly hints: {
    readonly groupLabel: string; readonly labels: readonly string[];
    readonly compactLabels: readonly string[];
  };
  readonly controls: { readonly run: string; readonly reload: string };
  readonly status: {
    readonly loading: string; readonly ready: string; readonly unavailable: string;
    readonly editorLoading: string; readonly timeoutNotice: string;
  };
  readonly result: {
    readonly title: string; readonly closing: string;
    readonly runsLabel: string; readonly finalButton: string;
  };
};

export type StandardEditorText = {
  readonly code: string; readonly panel: string; readonly freeRun: string;
  readonly testsTab: string; readonly consoleTab: string; readonly hints: string;
  readonly hintNames: readonly string[];
  readonly preparing: string; readonly running: string;
};

export type StandardTraceRawLike = { readonly status: string; readonly error?: { readonly kind?: string } | null };
export type StandardTracePlaybackLike = {
  readonly mode: string;
  readonly content: { readonly steps: readonly unknown[] };
  readonly notice?: unknown;
};

export type StandardImplementationConfig<TTest extends StandardTestLike, TOutcome extends ProgramOutcomeLike, TFreeResult extends ProgramFreeResultLike, TRaw extends StandardTraceRawLike, TPlayback extends StandardTracePlaybackLike> = {
  readonly content: StandardImplementationContent<TTest>;
  readonly text: StandardEditorText;
  readonly sectionLabel: string;
  readonly tokenSource: string;
  readonly runFreeCode: (code: string, onPrepared: () => void, isCurrent: () => boolean) => Promise<TFreeResult>;
  readonly runTests: (code: string, tests: readonly TTest[], onProgress: (next: readonly TOutcome[]) => void, isCurrent: () => boolean) => Promise<readonly TOutcome[]>;
  readonly allPassed: (tests: readonly TTest[], outcomes: readonly TOutcome[]) => boolean;
  readonly runningMessage: (completed: number, total: number) => string;
  readonly Results: ComponentType<{ outcomes: readonly TOutcome[]; diagnostics: readonly TOutcome[] }>;
  readonly Hints: ComponentType<{ level: HintLevel; onInsert: (token: string) => void; onClose: () => void }>;
  readonly Console: ComponentType<{ result: TFreeResult | null; busy: boolean }>;
  readonly trace: {
    readonly text: { readonly button: string; readonly resultButton: string; readonly loading: string; readonly timeout: string; readonly unavailable: string };
    readonly acquire: (code: string, isCurrent: () => boolean) => Promise<TRaw>;
    readonly convert: (raw: TRaw) => TPlayback;
    readonly Dialog: ComponentType<LearningInstrumentation & { playback: TPlayback; onClose: () => void }>;
  };
};

export type StandardImplementationShellProps<TTest extends StandardTestLike, TOutcome extends ProgramOutcomeLike, TFreeResult extends ProgramFreeResultLike, TRaw extends StandardTraceRawLike, TPlayback extends StandardTracePlaybackLike> =
  LearningInstrumentation & {
    config: StandardImplementationConfig<TTest, TOutcome, TFreeResult, TRaw, TPlayback>;
    embedded?: boolean;
    onComplete?: (summary: ProgramImplementationSummary) => void;
    codeDraftBaseKey?: string;
    onCodeDraftError?: (failed: boolean) => void;
    onShowFinalResult?: () => void;
  };

export function StandardImplementationShell<TTest extends StandardTestLike, TOutcome extends ProgramOutcomeLike, TFreeResult extends ProgramFreeResultLike, TRaw extends StandardTraceRawLike, TPlayback extends StandardTracePlaybackLike>(
  { config, embedded = false, onComplete, onLearningEvent, active = true, codeDraftBaseKey, onCodeDraftError, onShowFinalResult }: StandardImplementationShellProps<TTest, TOutcome, TFreeResult, TRaw, TPlayback>,
) {
  const { content, text } = config;
  // 入力量レベルとレベル別下書き（Issue #328）。単品ページではプレビュー専用のキーで下書きを分ける。
  const draftBaseKey = codeDraftBaseKey ?? `engineer-quest:learning-code:preview:${content.id}`;
  const { level, code, setCode, selectLevel } = useImplementationInputLevel({ draftBaseKey, templates: content.templates, onDraftError: onCodeDraftError });
  const [runtime, setRuntime] = useState<"loading" | "ready" | "error">("loading");
  const [running, setRunning] = useState(false);
  const [tracing, setTracing] = useState(false);
  const [freeStatus, setFreeStatus] = useState<"idle" | "preparing" | "running">("idle");
  const [freeResult, setFreeResult] = useState<TFreeResult | null>(null);
  const [panel, setPanel] = useState<"tests" | "console">("tests");
  const freeRunning = freeStatus !== "idle";
  const busy = running || tracing || freeRunning;
  const panelId = useId();
  const sidePanel = useRef<HTMLElement>(null);
  const [tracePlayback, setTracePlayback] = useState<TPlayback | null>(null);
  const [traceError, setTraceError] = useState<string | null>(null);
  const [outcomes, setOutcomes] = useState<readonly TOutcome[]>([]);
  const [lastOutcomes, setLastOutcomes] = useState<readonly TOutcome[]>([]);
  const [runs, setRuns] = useState(0);
  const traceRuns = useRef(0);
  const [usage, setUsage] = useState<HintUsage>([0, 0, 0, 0]);
  const [hint, setHint] = useState<HintLevel | null>(null);
  const [editorReady, setEditorReady] = useState(false);
  const editor = useRef<Parameters<OnMount>[0] | null>(null);
  const [errorLine, setErrorLine] = useState<number | undefined>(undefined);
  useErrorLineDecoration(editor, editorReady, errorLine);
  const lock = useRef(false);
  const generation = useRef(0);
  const completedRef = useRef(false);
  const { play } = useSoundEffect();
  const prevPassedRef = useRef(0);
  const passed = outcomes.filter(outcome => outcome.passed).length;
  const complete = !running && config.allPassed(content.tests, outcomes);
  // 完了記録（clears）用の試行管理。バルブは無いが、試行開始時刻の
  // 永続化と完了時リセットの流儀はリッチ系と揃える。
  const { attempt, resetAttempt } = useSolutionRevealAttempt(draftBaseKey);
  const attemptRef = useRef(attempt); attemptRef.current = attempt;
  const { firebaseUser } = useUserSession();
  const buildClearRecord = useCallback(async (): Promise<ImplementationClearRecord> => {
    const current = attemptRef.current;
    const usedAiConsultation = await checkUsedAiConsultation(async () => {
      if (!firebaseUser) throw new Error("unauthenticated");
      return firebaseUser.getIdToken();
    }, courseIdFromDraftKey(draftBaseKey), current.startedAt);
    return { completedAt: new Date().toISOString(), viewedSolution: current.viewedSolution, usedAiConsultation, usedHint: usage.some(count => count > 0), inputLevel: level };
  }, [firebaseUser, draftBaseKey, usage, level]);
  const prepare = useCallback(async () => {
    const current = ++generation.current;
    setRuntime("loading");
    try { await preparePyodide(); if (current === generation.current) setRuntime("ready"); }
    catch { if (current === generation.current) { setRuntime("error"); disposePyodideRunner(); } }
  }, []);
  useEffect(() => {
    const lifetime = generation;
    void prepare();
    return () => { lifetime.current++; disposePyodideRunner(); };
  }, [prepare]);
  // 全テスト通過した瞬間だけ単元フローへ通知する。あわせて完了記録を1件残す。
  useEffect(() => {
    if (complete && !completedRef.current) {
      completedRef.current = true;
      void (async () => {
        const record = await buildClearRecord();
        onComplete?.({ testRuns: runs, hintUsage: usage, inputLevel: level, code, clears: [record] });
        resetAttempt();
      })();
    }
    if (!complete) completedRef.current = false;
  }, [complete, onComplete, runs, usage, level, code, buildClearRecord, resetAttempt]);
  // テストが新たに通過するたび、小さな確認音で採点の進みを伝える（#305 案A'）。
  // 全通過時の紙吹雪と歓声は ResultConfetti が担当し、演出の強弱を分ける。
  useEffect(() => {
    const passedCount = outcomes.filter(outcome => outcome.passed).length;
    if (passedCount > prevPassedRef.current) play("answerCorrect");
    prevPassedRef.current = passedCount;
  }, [outcomes, play]);
  useEffect(() => {
    const shouldScroll = (panel === "console" && freeRunning) || (panel === "tests" && running);
    if (shouldScroll && window.matchMedia("(max-width: 899px)").matches) sidePanel.current?.scrollIntoView({ block: "start" });
  }, [panel, freeRunning, running]);
  const runFree = async () => {
    if (lock.current || runtime !== "ready" || !editorReady || !code.trim()) return;
    lock.current = true;
    const current = generation.current;
    setFreeStatus("preparing"); setFreeResult(null); setErrorLine(undefined); setPanel("console");
    try {
      const result = await config.runFreeCode(code, () => { if (current === generation.current) setFreeStatus("running"); }, () => current === generation.current);
      if (current === generation.current) { setFreeResult(result); setErrorLine(result.returned ? undefined : result.errorLine); }
    } catch {
      if (current === generation.current) setFreeResult({ stdout: "", outputTruncated: false, returned: false, error: "unavailable" } as unknown as TFreeResult);
    } finally {
      lock.current = false;
      if (current === generation.current) setFreeStatus("idle");
    }
  };
  const run = async () => {
    if (lock.current || runtime !== "ready" || complete || !code.trim()) return;
    lock.current = true;
    const current = generation.current;
    setPanel("tests");
    onLearningEvent?.({ eventType: "implementation_run", payload: { kind: "test", count: runs + 1, code, level } });
    setRunning(true); setRuns(count => count + 1); setOutcomes([]); setTraceError(null); setErrorLine(undefined);
    try {
      const result = await config.runTests(code, content.tests, next => { if (current === generation.current) { setOutcomes(next); setErrorLine(next.find(outcome => outcome.errorLine !== undefined)?.errorLine); } }, () => current === generation.current);
      if (current === generation.current) {
        setLastOutcomes(result);
        onLearningEvent?.({ eventType: "implementation_test_result", payload: { count: runs + 1, code, level, results: result.map(item => ({ id: item.id, passed: item.passed, error: item.error ?? (item.passed ? null : "mismatch") })) } });
        if (config.allPassed(content.tests, result)) onLearningEvent?.({ eventType: "implementation_complete", payload: { testRuns: runs + 1, hintUsage: usage, code, level } });
      }
    } finally {
      lock.current = false;
      if (current === generation.current) setRunning(false);
    }
  };
  const runTrace = async () => {
    if (lock.current || runtime !== "ready" || !editorReady || !code.trim()) return;
    lock.current = true;
    const current = generation.current;
    traceRuns.current++;
    onLearningEvent?.({ eventType: "implementation_run", payload: { kind: "trace", count: traceRuns.current, code, level } });
    setTracing(true); setTraceError(null);
    try {
      const trace = await config.trace.acquire(code, () => current === generation.current);
      if (current === generation.current) {
        const playback = config.trace.convert(trace);
        setTracePlayback(playback);
        onLearningEvent?.({ eventType: "trace_result", payload: { mode: playback.mode, states: playback.content.steps.length, status: trace.status, partial: !!playback.notice, errorKind: trace.error?.kind ?? null } });
      }
    } catch (error) {
      onLearningEvent?.({ eventType: "trace_result", payload: { status: "failed", states: 0, timeout: error instanceof Error && error.message.includes("タイムアウト") } });
      if (current === generation.current) setTraceError(error instanceof Error && error.message.includes("タイムアウト") ? config.trace.text.timeout : config.trace.text.unavailable);
    } finally {
      lock.current = false;
      if (current === generation.current) setTracing(false);
    }
  };
  const outlinedButton = { minHeight: 44, color: colors.text, borderColor: colors.border,
    "&:hover": { borderColor: colors.text, bgcolor: colors.button },
    "&.Mui-disabled": { color: colors.text, borderColor: colors.border, opacity: 0.45 } };
  const traceButton = <Button variant="outlined" disabled={runtime !== "ready" || busy || !editorReady || !code.trim()} onClick={() => void runTrace()}
    sx={outlinedButton}>{complete ? config.trace.text.resultButton : config.trace.text.button}</Button>;
  const insert = (token: string) => {
    const instance = editor.current, selection = instance?.getSelection();
    if (!instance || !selection || busy) return;
    onLearningEvent?.({ eventType: "hint_token_insert", payload: { level: 1, token } });
    instance.pushUndoStop();
    instance.executeEdits(config.tokenSource, [{ range: selection, text: token, forceMoveMarkers: true }]);
    instance.pushUndoStop(); instance.focus();
  };
  const openHint = (level: HintLevel) => {
    if (level > 1 && usage[level - 2] === 0) return;
    onLearningEvent?.({ eventType: "hint_open", payload: { level, count: usage[level - 1] + 1 } });
    setUsage(current => recordHintUsage(current, level)); setHint(level);
  };
  // レベルの切り替えはログに残し、表示中の結果は切り替えたレベルのコードに合わせて消す（Issue #328）。
  const changeLevel = (next: ImplementationInputLevel) => {
    if (busy || next === level) return;
    onLearningEvent?.({ eventType: "implementation_level_select", payload: { level: next, previousLevel: level } });
    selectLevel(next);
    setOutcomes([]); setTraceError(null); setFreeResult(null);
  };
  const Results = config.Results;
  const Hints = config.Hints;
  const Console = config.Console;
  const TraceDialog = config.trace.Dialog;
  return <Box component={embedded ? "div" : "main"} sx={{ height: embedded ? "100%" : "100dvh", minHeight: 0, bgcolor: colors.background, color: colors.text, p: { xs: 1, sm: 2 } }}>
    <Box component="section" aria-label={config.sectionLabel}
      sx={{ width: "100%", height: "100%", minHeight: 0, display: "flex", flexDirection: "column", gap: 1 }}>
      <Typography component="p" sx={{ textAlign: "center", fontWeight: 700, fontSize: "clamp(18px, 1.5vw, 24px)", flexShrink: 0 }}>
        {content.caption}
      </Typography>
      {complete && <ResultConfetti />}
      <Typography component="p" role="status" aria-live="polite" sx={{ textAlign: "center", fontSize: 16, flexShrink: 0 }}>{passed}/{content.tests.length} 本通過</Typography>
      <LinearProgress aria-label="テスト通過数" variant="determinate" value={passed / content.tests.length * 100}
        sx={{ flexShrink: 0, bgcolor: colors.button, "& .MuiLinearProgress-bar": { bgcolor: playerTokens.focus } }} />
      {!complete && <Box sx={{ flexShrink: 0 }}>
        <ImplementationLevelSelector level={level} onChange={changeLevel} disabled={busy || !editorReady} />
      </Box>}
      <>
        <Box data-editor-workspace sx={{ flex: 1, minHeight: 0, overflowY: { xs: "auto", md: "hidden" }, display: { xs: "block", md: "grid" }, gridTemplateColumns: "minmax(0, 2.4fr) minmax(300px, 1fr)", gap: 2 }}>
          <Box aria-label={text.code} sx={{ minWidth: 0, minHeight: { xs: 360, md: 0 }, height: { xs: "70dvh", md: "100%" }, display: "flex", flexDirection: "column", border: `2px solid ${colors.focus}`, borderRadius: 1.5, overflow: "hidden", bgcolor: colors.panel,
            "& .monaco-editor .monaco-scrollable-element, & .monaco-editor .view-lines, & .monaco-editor .inputarea": { cursor: learningEditorTextCursor } }}>
            <Box role="group" aria-label={text.panel} sx={{ flexShrink: 0, p: 1, bgcolor: colors.panelAlt, display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
              <Typography component="p" sx={{ fontWeight: 800, fontSize: 16, mr: 0.5 }}>{text.code}</Typography>
              <Button variant="outlined" disabled={runtime !== "ready" || busy || !editorReady || !code.trim()} onClick={() => void runFree()} sx={outlinedButton}>{text.freeRun}</Button>
              {traceButton}
              <Button variant="contained" disabled={runtime !== "ready" || busy || !editorReady || !code.trim()} onClick={() => void run()}
                sx={{ minHeight: 44, bgcolor: playerTokens.focus, color: playerTokens.surface, "&:hover": { bgcolor: playerTokens.states.processing.stroke }, "&.Mui-disabled": { bgcolor: colors.button, color: colors.text, opacity: 0.45 } }}>{content.controls.run}</Button>
            </Box>
            <Box sx={{ flex: 1, minHeight: 0, position: "relative" }}>
              {complete && <Box data-completion-banner sx={{ position: "absolute", top: 8, right: 8, zIndex: 6, maxWidth: "min(440px, calc(100% - 16px))", display: "flex", gap: 1.25, alignItems: "flex-start", p: 1.5, bgcolor: colors.panel, border: `2px solid ${colors.focus}`, borderRadius: 1.5, boxShadow: 3 }}>
                <Box sx={{ flexShrink: 0 }}><DrawnCheck size={44} /></Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography component="p" sx={{ fontWeight: 800, fontSize: 17 }}>{content.result.title}</Typography>
                  <Typography component="p" sx={{ fontSize: 13.5, mt: 0.25 }}>{content.result.closing}</Typography>
                  <Typography component="p" sx={{ fontSize: 13.5, mt: 0.5 }}>{content.result.runsLabel.replace("{count}", String(runs))}</Typography>
                  {onShowFinalResult && <Button variant="contained" onClick={onShowFinalResult}
                    sx={{ mt: 1, minHeight: 44, bgcolor: playerTokens.focus, color: playerTokens.surface, "&:hover": { bgcolor: playerTokens.states.processing.stroke } }}>{content.result.finalButton}</Button>}
                </Box>
              </Box>}
              <Editor height="100%" language="python" theme={LEARNING_EDITOR_THEME} beforeMount={setupLearningEditor} value={code} loading={content.status.editorLoading}
                onMount={instance => { editor.current = instance; setEditorReady(true); }}
                onChange={next => { setCode(next ?? ""); setOutcomes([]); setTraceError(null); setFreeResult(null); setErrorLine(undefined); }}
                options={{ fontSize: 16, lineHeight: 29, fontFamily: "monospace", minimap: { enabled: false }, tabSize: 4, insertSpaces: true,
                  readOnly: busy, automaticLayout: true, scrollBeyondLastLine: false, lineNumbersMinChars: 2, wordWrap: "on", padding: { top: 8, bottom: 8 } }} />
            </Box>
          </Box>
          <Box component="aside" ref={sidePanel} sx={{ minWidth: 0, minHeight: 0, mt: { xs: 2, md: 0 }, height: { xs: "74dvh", md: "100%" }, display: "flex", flexDirection: "column", border: `1px solid ${colors.border}`, borderRadius: 1.5, overflow: "hidden", bgcolor: colors.panel }}>
            <Tabs value={panel} onChange={(_, value: "tests" | "console") => setPanel(value)} textColor="inherit" aria-label={text.panel}
              sx={{ flexShrink: 0, borderBottom: `1px solid ${colors.border}`, "& .MuiTabs-indicator": { bgcolor: colors.focus }, "& .MuiTab-root": { fontSize: 16 } }}>
              <Tab value="tests" label={text.testsTab} id={`${panelId}-tests`} aria-controls={`${panelId}-tests-panel`} />
              <Tab value="console" label={text.consoleTab} id={`${panelId}-console`} aria-controls={`${panelId}-console-panel`} />
            </Tabs>
            <Box role="tabpanel" hidden={panel !== "tests"} id={`${panelId}-tests-panel`} aria-labelledby={`${panelId}-tests`}
              sx={{ display: panel === "tests" ? "block" : "none", flex: 1, minHeight: 0, overflowY: "auto", p: 1.5 }}>
              <Results outcomes={outcomes} diagnostics={running ? outcomes : lastOutcomes} />
            </Box>
            <Box role="tabpanel" hidden={panel !== "console"} id={`${panelId}-console-panel`} aria-labelledby={`${panelId}-console`}
              sx={{ display: panel === "console" ? "block" : "none", flex: 1, minHeight: 0, overflowY: "auto" }}>
              <Console result={freeResult} busy={freeRunning} />
            </Box>
            <Box role="group" aria-label={content.hints.groupLabel} sx={{ p: 1, flexShrink: 0, borderTop: `1px solid ${colors.border}` }}>
              <Typography component="p" sx={{ fontSize: 16, mb: 0.5 }}>{text.hints}</Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 1 }}>
                {content.hints.labels.map((label, index) => <Button key={label} aria-label={label} title={label} variant="outlined" disabled={busy || !editorReady || (index > 0 && usage[index - 1] === 0)} onClick={() => openHint((index + 1) as HintLevel)}
                  sx={{ ...outlinedButton, minWidth: 0, display: "block", textTransform: "none", fontSize: 15, py: 0.5, px: 0.5 }}>
                  <Box component="span" sx={{ display: "block" }}>{content.hints.compactLabels[index]}</Box>
                  <Box component="span" sx={{ display: "block" }}>{text.hintNames[index]}</Box>
                </Button>)}
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={{ flexShrink: 0 }}>
          <Typography component="p" role="status" sx={{ textAlign: "center", fontSize: 16 }}>{freeStatus === "preparing" ? text.preparing : freeStatus === "running" ? text.running : tracing ? config.trace.text.loading : running ? config.runningMessage(outcomes.length, content.tests.length) : runtime === "error" ? content.status.unavailable : content.status[runtime]}</Typography>
          {running && <Typography component="p" sx={{ textAlign: "center", fontSize: 16 }}>{content.status.timeoutNotice}</Typography>}
          {runtime === "error" && <Button onClick={() => void prepare()} sx={outlinedButton}>{content.controls.reload}</Button>}
        </Box>
      </>
      {traceError && <Typography component="p" role="alert">{traceError}</Typography>}
    </Box>
    {tracePlayback && <TraceDialog onLearningEvent={onLearningEvent} active={active} playback={tracePlayback} onClose={() => setTracePlayback(null)} />}
    {hint && <Hints level={hint} onInsert={token => { setHint(null); requestAnimationFrame(() => insert(token)); }} onClose={() => setHint(null)} />}
  </Box>;
}
