"use client";

import { Box } from "@mui/material";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { ProgramImplementationShell, type ProgramImplementationConfig } from "../../implementation/ProgramImplementationShell";

import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runDfsFreeCode, type FreeExecutionResult } from "./freeExecution";
import { dfsEditorText } from "./editor.content";
import { ImplementationHintContent } from "./ImplementationHints";
import { ProgramResults } from "./ProgramResults";
import { dfsExampleProgram, dfsImplementationContent as content, expectedOutputText, graphInputText, type ProgramTest } from "./implementation.content";
import { GraphFigure, graphFromInput } from "../../bfs/implementation/GraphFigure";
import { allNamedTestsPassed, runAutoTests, runImplementationTests, runningMessage, type DfsImplementationSummary, type TestOutcome } from "./implementation";

/** 達成モーダルの中で、訪れた順に場所が色づく短い演出（バッジは訪れた順番）。 */
function DfsOrderCelebration() {
  const sample = content.tests.find(test => test.id === "D1");
  if (!sample) return null;
  const graph = graphFromInput(graphInputText(sample.inputText));
  const visitIndex = Object.fromEntries(sample.expected.map((node, index) => [node, index + 1]));
  return <GraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start}
    distances={visitIndex} animate treasures={sample.treasures} startRobot label="訪れた順に場所が広がる図" />;
}

const config: ProgramImplementationConfig<ProgramTest, TestOutcome, FreeExecutionResult> = {
  // 実装の橋渡し（6.5）は出さない（2026-12-10 所有者指示）。最初に選ぶ3つの書き方は残す。
  optionalBridge: false,
  content,
  text: dfsEditorText,
  exampleProgram: dfsExampleProgram,
  sectionLabel: "深さ優先探索の自分で実装",
  tokenSource: "dfs-token",
  sampleTestId: "D1",
  runFreeCode: runDfsFreeCode,
  runTests: runImplementationTests,
  runAutoTests,
  allPassed: allNamedTestsPassed,
  runningMessage,
  formatExpected: test => expectedOutputText(test),
  bandFigure: test => {
    const graph = graphFromInput(graphInputText(test.inputText));
    return <Box aria-hidden sx={{ width: 96, height: 96, flexShrink: 0, borderRadius: 1.5, overflow: "hidden" }}>
      <GraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} treasures={test.treasures} startRobot label="" />
    </Box>;
  },
  exampleInputFigure: test => <GraphFigure {...graphFromInput(graphInputText(test.inputText))} treasures={test.treasures} startRobot label={content.statement.exampleInputLabel} />,
  exampleOutputFigure: test => <GraphFigure {...graphFromInput(graphInputText(test.inputText))} distances={Object.fromEntries(test.expected.map((node, index) => [node, index + 1]))} treasures={test.treasures} startRobot label={content.statement.exampleOutputLabel} />,
  celebrationFigure: () => <DfsOrderCelebration />,
  Results: ProgramResults,
  HintContent: ImplementationHintContent,
  Console: FreeExecutionConsole,
};

/**
 * フェーズ7（自由実装・プログラム形式）。画面の器は共通シェル
 * （ProgramImplementationShell）へ寄せた（2026-11-28 共通化）。
 */
export function DfsImplementationPreview({ embedded = false, onComplete, onLearningEvent, codeDraftBaseKey, onCodeDraftError, onShowFinalResult, onOptionalPhaseActive, optionalPhaseOpenRequest }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: DfsImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void; onOptionalPhaseActive?: (optionalPhaseId: string | null) => void; optionalPhaseOpenRequest?: { phaseId: string; seq: number } | null }) {
  return <ProgramImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} onOptionalPhaseActive={onOptionalPhaseActive} optionalPhaseOpenRequest={optionalPhaseOpenRequest} />;
}
