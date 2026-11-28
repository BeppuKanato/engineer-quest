"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { StandardImplementationShell, type StandardImplementationConfig } from "../../implementation/StandardImplementationShell";

import { GreedyCoinsTraceDialog } from "../trace/GreedyCoinsTraceDialog";
import { traceGreedyCoinsCode } from "../trace/acquireTrace";
import { convertGreedyCoinsTrace } from "../trace/convertTrace";
import { greedyCoinsTraceText } from "../trace/trace.content";
import type { GreedyCoinsTracePlayback } from "../trace/trace.types";
import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runGreedyCoinsFreeCode, type FreeExecutionResult } from "./freeExecution";
import { greedyCoinsEditorText } from "./editor.content";
import { ImplementationHints } from "./ImplementationHints";
import { ImplementationResults } from "./ImplementationResults";
import { greedyCoinsImplementationContent as content } from "./implementation.content";
import { allTestsPassed, runImplementationTests, runningMessage, type GreedyCoinsImplementationSummary, type TestOutcome } from "./implementation";

type TraceRaw = Awaited<ReturnType<typeof traceGreedyCoinsCode>>;

const config: StandardImplementationConfig<(typeof content.tests)[number], TestOutcome, FreeExecutionResult, TraceRaw, GreedyCoinsTracePlayback> = {
  content,
  text: greedyCoinsEditorText,
  sectionLabel: "貪欲法の自分で実装",
  tokenSource: "greedy-coins-token",
  runFreeCode: runGreedyCoinsFreeCode,
  runTests: runImplementationTests,
  allPassed: allTestsPassed,
  runningMessage,
  Results: ImplementationResults,
  Hints: ImplementationHints,
  Console: FreeExecutionConsole,
  trace: {
    text: greedyCoinsTraceText,
    acquire: traceGreedyCoinsCode,
    convert: convertGreedyCoinsTrace,
    Dialog: GreedyCoinsTraceDialog,
  },
};

/**
 * フェーズ7（プログラム形式・標準形）。画面の器は共通シェル
 * （StandardImplementationShell）へ寄せた（2026-11-28 共通化）。
 * 完了記録（clears）も器側で残す。
 * 視覚デバッグ（ボタン文言「硬貨が選ばれる様子を見る」）は Issue #388 でトレース再生へ接続した。
 */
export function GreedyCoinsImplementationPreview({ embedded = false, onComplete, onLearningEvent, active = true, codeDraftBaseKey, onCodeDraftError, onShowFinalResult }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: GreedyCoinsImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void }) {
  return <StandardImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent} active={active}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} />;
}
