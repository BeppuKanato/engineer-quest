import { runProgramTests } from "../../../../lib/pyodideRunner";
import { analyzeExecutionError } from "../../../../lib/executionError";
import type { ImplementationInputLevel } from "../../implementation/inputLevel";
import type { ImplementationClearRecord } from "../../implementation/answerReveal";
import type { WeightedSearchMode } from "../../graphs/weightedSearch";
import {
  weightedAutoTests,
  weightedImplementationContent,
  type WeightedProgramTest,
} from "./implementation.content";

export type HintLevel = 1 | 2 | 3 | 4;
export type HintUsage = readonly [number, number, number, number];
export type FormatIssue = "empty" | "cost" | "path";
export type ProgramAnswer = { readonly cost: number | null; readonly path: readonly string[] };
export type TestOutcome = {
  readonly id: string; readonly passed: boolean;
  readonly actual?: ProgramAnswer;
  readonly error?: "syntax" | "runtime" | "timeout"; readonly errorLine?: number;
  readonly errorException?: string; readonly errorName?: string;
  readonly autoPassed?: number; readonly autoTotal?: number;
  readonly formatIssue?: FormatIssue;
};

/** 単元フロー接続時に渡す要約。形は他のプログラム形式単元と同一。 */
export type WeightedImplementationSummary = {
  readonly code?: string;
  readonly testRuns: number;
  readonly hintUsage: HintUsage;
  readonly inputLevel: ImplementationInputLevel;
  readonly clears?: readonly ImplementationClearRecord[];
};

export const recordHintUsage = (usage: HintUsage, level: HintLevel): HintUsage => {
  if (level > 1 && usage[level - 2] === 0) return usage;
  return [usage[0] + (level === 1 ? 1 : 0), usage[1] + (level === 2 ? 1 : 0), usage[2] + (level === 3 ? 1 : 0), usage[3] + (level === 4 ? 1 : 0)];
};
/** エラーの分類・行番号の解析は共通モジュール（lib/executionError）が正。 */
export { classifyExecutionError } from "../../../../lib/executionError";
export function resultKinds(outcomes: readonly TestOutcome[]) {
  return (["syntax", "runtime", "timeout", "mismatch"] as const).filter(kind =>
    outcomes.some(outcome => kind === "mismatch" ? !outcome.passed && !outcome.error : outcome.error === kind));
}
export function runningMessage(mode: WeightedSearchMode, completed: number, total: number) {
  return weightedImplementationContent(mode).status.running.replace("{current}", String(Math.min(completed + 1, total))).replace("{total}", String(total));
}

/** 名前つきテストだけを見る全通過判定（自動チェック等の追加 outcome が混ざってもよい）。 */
export function allNamedTestsPassed(tests: readonly WeightedProgramTest[], outcomes: readonly TestOutcome[]): boolean {
  return tests.length > 0 && tests.every(test => outcomes.some(outcome => outcome.id === test.id && outcome.passed));
}

/**
 * プログラムの標準出力を「コスト＋経路」として読む。
 * 1行目が数値でない・経路の形が違う場合は、実行エラーとは別の
 * 「出力の形」の問題として返す。
 */
export function parseProgramOutput(stdout: string): { answer: ProgramAnswer } | { issue: FormatIssue } {
  const lines = stdout.split(/\r?\n/u).map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) return { issue: "empty" };
  const costTokens = lines[0].split(/\s+/u);
  if (costTokens.length !== 1 || !/^-?\d+$/u.test(costTokens[0])) return { issue: "cost" };
  const costValue = Number(costTokens[0]);
  const path = lines.slice(1).flatMap(line => line.split(/\s+/u).filter(token => token.length > 0));
  if (costValue === -1) {
    if (path.length > 0) return { issue: "path" };
    return { answer: { cost: null, path: [] } };
  }
  if (costValue < 0 || path.length === 0) return { issue: "path" };
  return { answer: { cost: costValue, path } };
}

/**
 * 経路の正しさの照合（旧・関数形の validWeightedResult と同じ考え方）。
 * 期待経路との文字列一致ではなく、出発点→ゴールのつながりと
 * 合計コストが最小コストと一致するかを見る。
 */
export function validProgramAnswer(test: WeightedProgramTest, answer: ProgramAnswer): boolean {
  if (test.cost === null) return answer.cost === null && answer.path.length === 0;
  if (answer.cost !== test.cost) return false;
  const path = answer.path;
  if (path.length === 0 || path[0] !== test.start || path[path.length - 1] !== test.goal) return false;
  if (new Set(path).size !== path.length) return false;
  const weights = new Map<string, number>();
  for (const [a, b, w] of test.edges) {
    weights.set(`${a}|${b}`, w);
    weights.set(`${b}|${a}`, w);
  }
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    const weight = weights.get(`${path[i - 1]}|${path[i]}`);
    if (weight === undefined) return false;
    total += weight;
  }
  return total === test.cost;
}

function outcomeFromResult(test: WeightedProgramTest, stdout: string, error: string | null): TestOutcome {
  if (error !== null) {
    const analysis = analyzeExecutionError(new Error(error));
    return { id: test.id, passed: false, error: analysis.kind, ...(analysis.line !== undefined ? { errorLine: analysis.line } : {}), ...(analysis.exception !== undefined ? { errorException: analysis.exception } : {}), ...(analysis.name !== undefined ? { errorName: analysis.name } : {}) };
  }
  const parsed = parseProgramOutput(stdout);
  if ("issue" in parsed) return { id: test.id, passed: false, formatIssue: parsed.issue };
  return {
    id: test.id, passed: validProgramAnswer(test, parsed.answer),
    ...(test.visibility === "display" ? { actual: parsed.answer } : {}),
  };
}

/** 例外でも他のケースを試すため、テストは1件ずつ実行する。判定用の生の標準出力はUI状態に渡さない。 */
export async function runImplementationTests(code: string, tests: readonly WeightedProgramTest[], progress: (outcomes: readonly TestOutcome[]) => void, isCurrent = () => true) {
  const outcomes: TestOutcome[] = [];
  for (const test of tests) {
    if (!isCurrent()) break;
    try {
      const response = await runProgramTests(code, [{ id: test.id, input: test.inputText }]);
      const result = response.results.find(item => item.id === test.id);
      if (!result) throw new Error("Missing test result");
      outcomes.push(outcomeFromResult(test, result.stdout, result.error));
    } catch (error) {
      const analysis = analyzeExecutionError(error);
      outcomes.push({ id: test.id, passed: false, error: analysis.kind, ...(analysis.line !== undefined ? { errorLine: analysis.line } : {}), ...(analysis.exception !== undefined ? { errorException: analysis.exception } : {}), ...(analysis.name !== undefined ? { errorName: analysis.name } : {}) });
    }
    progress([...outcomes]);
  }
  return outcomes;
}

/** 自動チェックを1回の実行でまとめて判定する。 */
export async function runAutoTests(mode: WeightedSearchMode, code: string): Promise<TestOutcome> {
  const autoTests = weightedAutoTests(mode);
  try {
    const response = await runProgramTests(code, autoTests.map(test => ({ id: test.id, input: test.inputText })));
    let passedCount = 0;
    let firstError: string | null = null;
    for (const test of autoTests) {
      const result = response.results.find(item => item.id === test.id);
      if (!result) continue;
      if (result.error !== null) { if (firstError === null) firstError = result.error; continue; }
      const parsed = parseProgramOutput(result.stdout);
      if (!("issue" in parsed) && validProgramAnswer(test, parsed.answer)) passedCount++;
    }
    if (firstError !== null && passedCount === 0) {
      const analysis = analyzeExecutionError(new Error(firstError));
      return { id: "AUTO", passed: false, error: analysis.kind, autoPassed: 0, autoTotal: autoTests.length, ...(analysis.line !== undefined ? { errorLine: analysis.line } : {}), ...(analysis.exception !== undefined ? { errorException: analysis.exception } : {}), ...(analysis.name !== undefined ? { errorName: analysis.name } : {}) };
    }
    return { id: "AUTO", passed: passedCount === autoTests.length, autoPassed: passedCount, autoTotal: autoTests.length };
  } catch (error) {
    const analysis = analyzeExecutionError(error);
    return { id: "AUTO", passed: false, error: analysis.kind, autoPassed: 0, autoTotal: autoTests.length, ...(analysis.line !== undefined ? { errorLine: analysis.line } : {}), ...(analysis.exception !== undefined ? { errorException: analysis.exception } : {}), ...(analysis.name !== undefined ? { errorName: analysis.name } : {}) };
  }
}
