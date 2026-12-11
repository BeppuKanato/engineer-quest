"use client";

import { Box } from "@mui/material";

import type { LearningInstrumentation } from "../../instrumentation/useLearningVisit";
import { ProgramImplementationShell, type ProgramImplementationConfig } from "../../implementation/ProgramImplementationShell";

import { FreeExecutionConsole } from "./FreeExecutionConsole";
import { runBfsFreeCode, type FreeExecutionResult } from "./freeExecution";
import { bfsEditorText } from "./editor.content";
import { ImplementationHintContent } from "./ImplementationHints";
import { ProgramResults } from "./ProgramResults";
import { bfsExampleProgram, bfsImplementationContent as content, type ProgramTest } from "./implementation.content";
import { GraphFigure, distancesRecord, graphFromInput } from "./GraphFigure";
import { allNamedTestsPassed, runAutoTests, runImplementationTests, runningMessage, type BfsImplementationSummary, type TestOutcome } from "./implementation";

/** 達成モーダルの中で、出発点から距離の順に場所が色づく短い演出。 */
function BfsWaveCelebration() {
  const sample = content.tests.find(test => test.id === "D1");
  if (!sample) return null;
  const graph = graphFromInput(sample.inputText);
  return <GraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start}
    distances={distancesRecord(sample.nodes, sample.expected)} animate label="出発点から距離の順に場所が広がる図" />;
}

const config: ProgramImplementationConfig<ProgramTest, TestOutcome, FreeExecutionResult> = {
  // 実装の橋渡し（6.5）は出さない（2026-12-10 所有者指示）。最初に選ぶ3つの書き方は残す。
  optionalBridge: false,
  content,
  text: bfsEditorText,
  exampleProgram: bfsExampleProgram,
  sectionLabel: "幅優先探索の自分で実装",
  tokenSource: "bfs-token",
  sampleTestId: "D1",
  runFreeCode: runBfsFreeCode,
  runTests: runImplementationTests,
  runAutoTests,
  allPassed: allNamedTestsPassed,
  runningMessage,
  formatExpected: test => test.expected.join(" "),
  bandFigure: test => {
    const graph = graphFromInput(test.inputText);
    return <Box aria-hidden sx={{ width: 96, height: 96, flexShrink: 0, borderRadius: 1.5, overflow: "hidden" }}>
      {/* 入口の図はミッションの主役（配達ロボットと小包）を出す（C5）。 */}
      <GraphFigure nodes={graph.nodes} edges={graph.edges} start={graph.start} startRobot startPackage label="" />
    </Box>;
  },
  exampleInputFigure: test => <GraphFigure {...graphFromInput(test.inputText)} startRobot startPackage label={content.statement.exampleInputLabel} />,
  exampleOutputFigure: test => <GraphFigure {...graphFromInput(test.inputText)} distances={distancesRecord(test.nodes, test.expected)} startRobot label={content.statement.exampleOutputLabel} />,
  celebrationFigure: () => <BfsWaveCelebration />,
  Results: ProgramResults,
  HintContent: ImplementationHintContent,
  Console: FreeExecutionConsole,
};

/**
 * フェーズ7（自由実装・プログラム形式）。学習者は標準入力から読み、
 * 標準出力へ出すプログラムを書く。入口では書き方の量を選ぶ（旧画面の
 * 選択ゲートをプログラム形のテンプレートで残した）。問題文は作業画面の
 * 「問題」タブにも常駐する。旧・関数形は implementation-legacy に保存。
 * 画面の器は共通シェル（ProgramImplementationShell）へ寄せた（2026-11-28 共通化）。
 */
export function BfsImplementationPreview({ embedded = false, onComplete, onLearningEvent, codeDraftBaseKey, onCodeDraftError, onShowFinalResult, onOptionalPhaseActive, optionalPhaseOpenRequest }: LearningInstrumentation & { embedded?: boolean; onComplete?: (summary: BfsImplementationSummary) => void; codeDraftBaseKey?: string; onCodeDraftError?: (failed: boolean) => void; onShowFinalResult?: () => void; onOptionalPhaseActive?: (optionalPhaseId: string | null) => void; optionalPhaseOpenRequest?: { phaseId: string; seq: number } | null }) {
  return <ProgramImplementationShell config={config} embedded={embedded} onComplete={onComplete} onLearningEvent={onLearningEvent}
    codeDraftBaseKey={codeDraftBaseKey} onCodeDraftError={onCodeDraftError} onShowFinalResult={onShowFinalResult} onOptionalPhaseActive={onOptionalPhaseActive} optionalPhaseOpenRequest={optionalPhaseOpenRequest} />;
}
