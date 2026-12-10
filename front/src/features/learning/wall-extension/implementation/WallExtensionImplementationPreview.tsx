"use client";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { StandardImplementationShell, type StandardImplementationConfig } from "../../implementation/StandardImplementationShell";

import { WallExtensionTraceDialog } from "../trace/WallExtensionTraceDialog";
import { traceWallExtensionCode } from "../trace/acquireTrace";
import { convertWallExtensionTrace } from "../trace/convertTrace";
import { wallExtensionTraceText } from "../trace/trace.content";
import type { WallExtensionTracePlayback } from "../trace/trace.types";
import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runWallExtensionFreeCode, type FreeExecutionResult } from "./freeExecution";
import { wallExtensionEditorText } from "./editor.content";
import { ImplementationHints } from "./ImplementationHints";
import { ImplementationResults } from "./ImplementationResults";
import { wallExtensionImplementationContent as content } from "./implementation.content";
import { allTestsPassed, runImplementationTests, runningMessage, type WallExtensionImplementationSummary, type TestOutcome } from "./implementation";

type TraceRaw = Awaited<ReturnType<typeof traceWallExtensionCode>>;

const config: StandardImplementationConfig<(typeof content.tests)[number], TestOutcome, FreeExecutionResult, TraceRaw, WallExtensionTracePlayback> = {
  content,
  text: wallExtensionEditorText,
  sectionLabel: "棒倒し法の自分で実装",
  tokenSource: "wall-extension-token",
  runFreeCode: runWallExtensionFreeCode,
  runTests: runImplementationTests,
  allPassed: allTestsPassed,
  runningMessage,
  Results: ImplementationResults,
  Hints: ImplementationHints,
  Console: FreeExecutionConsole,
  trace: {
    text: wallExtensionTraceText,
    acquire: traceWallExtensionCode,
    convert: convertWallExtensionTrace,
    Dialog: WallExtensionTraceDialog,
  },
};

/**
 * フェーズ7（プログラム形式・標準形）。画面の器は共通シェル
 * （StandardImplementationShell）へ寄せた（2026-11-28 共通化）。
 * 完了記録（clears）も器側で残す。
 */
export function WallExtensionImplementationPreview({ embedded = false, onComplete, onLearningEvent, active = true, codeDraftBaseKey, onCodeDraftError, onShowFinalResult }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: WallExtensionImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void }) {
  return <StandardImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent} active={active}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} />;
}
