"use client";

import { Box } from "@mui/material";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { ProgramImplementationShell, type ProgramImplementationConfig } from "../../implementation/ProgramImplementationShell";
import type { WeightedSearchMode } from "../../graphs/weightedSearch";

import { WeightedFreeExecutionConsole } from "./FreeExecutionConsole";
import { runWeightedFreeCode, type FreeExecutionResult } from "./freeExecution";
import { weightedEditorText } from "./editor.content";
import { WeightedHintContent } from "./ImplementationHints";
import { WeightedProgramResults } from "./ProgramResults";
import { WeightedGraphFigure } from "./WeightedGraphFigure";
import {
  weightedExampleProgram,
  weightedExpectedOutputText,
  weightedGraphFromInput,
  weightedImplementationContent,
  type WeightedProgramTest,
} from "./implementation.content";
import {
  allNamedTestsPassed,
  runAutoTests,
  runImplementationTests,
  runningMessage,
  type TestOutcome,
  type WeightedImplementationSummary,
} from "./implementation";

/**
 * フェーズ7（自由実装・プログラム形式）。学習者は標準入力から読み、
 * 標準出力へ出すプログラムを書く。入口では書き方の量を選ぶ（旧画面の
 * 選択ゲートをプログラム形のテンプレートで残した）。問題文は作業画面の
 * 「問題」タブにも常駐する。旧・関数形は ../implementation-legacy に保存。
 * 画面の器は共通シェル（ProgramImplementationShell）。
 */
export function WeightedImplementationPreview({ mode, embedded = false, onComplete, onLearningEvent, codeDraftBaseKey, onCodeDraftError, onShowFinalResult, onOptionalPhaseActive, optionalPhaseOpenRequest }: LearningInstrumentation & {
  mode: WeightedSearchMode;
  embedded?: boolean;
  onComplete?: (summary: WeightedImplementationSummary) => void;
  codeDraftBaseKey?: string;
  onCodeDraftError?: (failed: boolean) => void;
  onShowFinalResult?: () => void;
  onOptionalPhaseActive?: (optionalPhaseId: string | null) => void;
  optionalPhaseOpenRequest?: { phaseId: string; seq: number } | null;
}) {
  const content = weightedImplementationContent(mode);
  const config: ProgramImplementationConfig<WeightedProgramTest, TestOutcome, FreeExecutionResult> = {
    content,
    text: weightedEditorText,
    exampleProgram: weightedExampleProgram(mode),
    sectionLabel: content.sectionLabel,
    tokenSource: `${mode}-token`,
    sampleTestId: "D1",
    runFreeCode: (code, onPrepared, isCurrent) => runWeightedFreeCode(mode, code, onPrepared, isCurrent),
    runTests: runImplementationTests,
    runAutoTests: code => runAutoTests(mode, code),
    allPassed: allNamedTestsPassed,
    runningMessage: (completed, total) => runningMessage(mode, completed, total),
    formatExpected: test => weightedExpectedOutputText(test),
    bandFigure: test => {
      const graph = weightedGraphFromInput(test.inputText);
      return <Box aria-hidden sx={{ width: 96, height: 96, flexShrink: 0, borderRadius: 1.5, overflow: "hidden" }}>
        <WeightedGraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} goal={graph.goal} label="" />
      </Box>;
    },
    exampleInputFigure: test => {
      const graph = weightedGraphFromInput(test.inputText);
      return <WeightedGraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} goal={graph.goal} label={content.statement.exampleInputLabel} />;
    },
    exampleOutputFigure: test => {
      const graph = weightedGraphFromInput(test.inputText);
      return <WeightedGraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} goal={graph.goal} path={test.path} label={content.statement.exampleOutputLabel} />;
    },
    celebrationFigure: () => {
      const sample = content.tests.find(test => test.id === "D1");
      if (!sample) return null;
      const graph = weightedGraphFromInput(sample.inputText);
      return <WeightedGraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} goal={graph.goal} path={sample.path} label="最小コストの経路が示された図" />;
    },
    Results: props => <WeightedProgramResults mode={mode} {...props} />,
    HintContent: props => <WeightedHintContent mode={mode} {...props} />,
    Console: props => <WeightedFreeExecutionConsole mode={mode} {...props} />,
  };
  return <ProgramImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} onOptionalPhaseActive={onOptionalPhaseActive} optionalPhaseOpenRequest={optionalPhaseOpenRequest} />;
}
