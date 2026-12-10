"use client";

import { Box } from "@mui/material";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { ProgramImplementationShell, type ProgramImplementationConfig } from "../../implementation/ProgramImplementationShell";

import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runBinarySearchFreeCode, type FreeExecutionResult } from "./freeExecution";
import { binarySearchEditorText } from "./editor.content";
import { ImplementationHintContent } from "./ImplementationHints";
import { IndexFigure } from "./IndexFigure";
import { ProgramResults } from "./ProgramResults";
import { binarySearchExampleProgram, binarySearchImplementationContent as content, type ProgramTest } from "./implementation.content";
import { allNamedTestsPassed, runAutoTests, runImplementationTests, runningMessage, type BinarySearchImplementationSummary, type TestOutcome } from "./implementation";

/** 達成モーダルの中で、見つけた位置が目立つ短い演出。 */
function BinarySearchFoundCelebration() {
  const sample = content.tests.find(test => test.id === "D1");
  if (!sample) return null;
  return <IndexFigure values={sample.values} highlight={sample.expected} animate label="見つけた位置が目立つ図" />;
}

const config: ProgramImplementationConfig<ProgramTest, TestOutcome, FreeExecutionResult> = {
  content,
  text: binarySearchEditorText,
  exampleProgram: binarySearchExampleProgram,
  sectionLabel: "二分探索の自分で実装",
  tokenSource: "binary-search-token",
  sampleTestId: "D1",
  runFreeCode: runBinarySearchFreeCode,
  runTests: runImplementationTests,
  runAutoTests,
  allPassed: allNamedTestsPassed,
  runningMessage,
  formatExpected: test => String(test.expected),
  bandFigure: test => <Box aria-hidden sx={{ flexShrink: 0 }}>
    <IndexFigure values={test.values} label="" />
  </Box>,
  exampleInputFigure: test => <IndexFigure values={test.values} label={content.statement.exampleInputLabel} />,
  exampleOutputFigure: test => <IndexFigure values={test.values} highlight={test.expected} label={content.statement.exampleOutputLabel} />,
  celebrationFigure: () => <BinarySearchFoundCelebration />,
  Results: ProgramResults,
  HintContent: ImplementationHintContent,
  Console: FreeExecutionConsole,
};

/**
 * フェーズ7（自由実装・プログラム形式）。画面の器は共通シェル
 * （ProgramImplementationShell）へ寄せた（2026-11-28 共通化）。
 */
export function BinarySearchImplementationPreview({ embedded = false, onComplete, onLearningEvent, codeDraftBaseKey, onCodeDraftError, onShowFinalResult, onOptionalPhaseActive, optionalPhaseOpenRequest }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BinarySearchImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void; onOptionalPhaseActive?: (optionalPhaseId: string | null) => void; optionalPhaseOpenRequest?: { phaseId: string; seq: number } | null }) {
  return <ProgramImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} onOptionalPhaseActive={onOptionalPhaseActive} optionalPhaseOpenRequest={optionalPhaseOpenRequest} />;
}
