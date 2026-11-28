"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { StandardImplementationShell, type StandardImplementationConfig } from "../../implementation/StandardImplementationShell";

import { BubbleSortTraceDialog } from "../trace/BubbleSortTraceDialog";
import { traceBubbleSortCode } from "../trace/acquireTrace";
import { convertBubbleSortTrace } from "../trace/convertTrace";
import { bubbleSortTraceText } from "../trace/trace.content";
import type { BubbleSortTracePlayback } from "../trace/trace.types";
import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runBubbleSortFreeCode, type FreeExecutionResult } from "./freeExecution";
import { bubbleSortEditorText } from "./editor.content";
import { ImplementationHints } from "./ImplementationHints";
import { ImplementationResults } from "./ImplementationResults";
import { bubbleSortImplementationContent as content } from "./implementation.content";
import { allTestsPassed, runImplementationTests, runningMessage, type BubbleSortImplementationSummary, type TestOutcome } from "./implementation";

type TraceRaw = Awaited<ReturnType<typeof traceBubbleSortCode>>;

const config: StandardImplementationConfig<(typeof content.tests)[number], TestOutcome, FreeExecutionResult, TraceRaw, BubbleSortTracePlayback> = {
  content,
  text: bubbleSortEditorText,
  sectionLabel: "バブルソートの自分で実装",
  tokenSource: "bubble-sort-token",
  runFreeCode: runBubbleSortFreeCode,
  runTests: runImplementationTests,
  allPassed: allTestsPassed,
  runningMessage,
  Results: ImplementationResults,
  Hints: ImplementationHints,
  Console: FreeExecutionConsole,
  trace: {
    text: bubbleSortTraceText,
    acquire: traceBubbleSortCode,
    convert: convertBubbleSortTrace,
    Dialog: BubbleSortTraceDialog,
  },
};

/**
 * フェーズ7（プログラム形式・標準形）。画面の器は共通シェル
 * （StandardImplementationShell）へ寄せた（2026-11-28 共通化）。
 * 完了記録（clears）も器側で残す。
 */
export function BubbleSortImplementationPreview({ embedded = false, onComplete, onLearningEvent, active = true, codeDraftBaseKey, onCodeDraftError, onShowFinalResult }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BubbleSortImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void }) {
  return <StandardImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent} active={active}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} />;
}
