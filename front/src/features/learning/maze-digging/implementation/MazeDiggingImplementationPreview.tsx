"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { StandardImplementationShell, type StandardImplementationConfig } from "../../implementation/StandardImplementationShell";

import { MazeDiggingTraceDialog } from "../trace/MazeDiggingTraceDialog";
import { traceMazeDiggingCode } from "../trace/acquireTrace";
import { convertMazeDiggingTrace } from "../trace/convertTrace";
import { mazeDiggingTraceText } from "../trace/trace.content";
import type { MazeDiggingTracePlayback } from "../trace/trace.types";
import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runMazeDiggingFreeCode, type FreeExecutionResult } from "./freeExecution";
import { mazeDiggingEditorText } from "./editor.content";
import { ImplementationHints } from "./ImplementationHints";
import { ImplementationResults } from "./ImplementationResults";
import { mazeDiggingImplementationContent as content } from "./implementation.content";
import { allTestsPassed, runImplementationTests, runningMessage, type MazeDiggingImplementationSummary, type TestOutcome } from "./implementation";

type TraceRaw = Awaited<ReturnType<typeof traceMazeDiggingCode>>;

const config: StandardImplementationConfig<(typeof content.tests)[number], TestOutcome, FreeExecutionResult, TraceRaw, MazeDiggingTracePlayback> = {
  content,
  text: mazeDiggingEditorText,
  sectionLabel: "穴掘り法の自分で実装",
  tokenSource: "maze-digging-token",
  runFreeCode: runMazeDiggingFreeCode,
  runTests: runImplementationTests,
  allPassed: allTestsPassed,
  runningMessage,
  Results: ImplementationResults,
  Hints: ImplementationHints,
  Console: FreeExecutionConsole,
  trace: {
    text: mazeDiggingTraceText,
    acquire: traceMazeDiggingCode,
    convert: convertMazeDiggingTrace,
    Dialog: MazeDiggingTraceDialog,
  },
};

/**
 * フェーズ7（プログラム形式・標準形）。画面の器は共通シェル
 * （StandardImplementationShell）へ寄せた（2026-11-28 共通化）。
 * 完了記録（clears）も器側で残す。
 */
export function MazeDiggingImplementationPreview({ embedded = false, onComplete, onLearningEvent, active = true, codeDraftBaseKey, onCodeDraftError, onShowFinalResult }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: MazeDiggingImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void }) {
  return <StandardImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent} active={active}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} />;
}
