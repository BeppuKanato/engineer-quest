import { disposePyodideRunner, preparePyodide, runProgramFree } from "../../../../lib/pyodideRunner";
import { analyzeExecutionError } from "../../../../lib/executionError";
import type { WeightedSearchMode } from "../../graphs/weightedSearch";
import { weightedImplementationContent, type WeightedProgramTest } from "./implementation.content";
import { parseProgramOutput, validProgramAnswer, type ProgramAnswer } from "./implementation";

export const freeOutputLimit = 16_000;
export type FreeExecutionResult = {
  stdout: string; outputTruncated: boolean;
} & ({ returned: true; actual: ProgramAnswer | null; error: "mismatch" | null } | { returned: false; error: "syntax" | "runtime" | "timeout" | "unavailable"; errorLine?: number; errorException?: string; errorName?: string });

export const freeDisplayCase = (mode: WeightedSearchMode): WeightedProgramTest | undefined =>
  weightedImplementationContent(mode).tests.find(test => test.id === "D1" && test.visibility === "display");

/** 判定用の入力が残ったWorkerを再利用せず、基本テストの入力だけでプログラムを実行する。 */
export async function runWeightedFreeCode(mode: WeightedSearchMode, code: string, onPrepared: () => void = () => {}, isCurrent = () => true): Promise<FreeExecutionResult> {
  const displayCase = freeDisplayCase(mode);
  if (!displayCase) throw new Error("D1 must be a display case");
  disposePyodideRunner();
  try { await preparePyodide(); }
  catch { if (isCurrent()) disposePyodideRunner(); return { stdout: "", outputTruncated: false, returned: false, error: "unavailable" }; }
  if (!isCurrent()) throw new Error("Free execution cancelled");
  onPrepared();
  let stdout = "", outputTruncated = false, lines = 0;
  try {
    await runProgramFree(code, displayCase.inputText, {
      maxOutputChars: freeOutputLimit,
      onStdout: line => {
        const chunk = (lines++ ? "\n" : "") + line;
        if (stdout.length + chunk.length > freeOutputLimit) outputTruncated = true;
        stdout += chunk.slice(0, Math.max(0, freeOutputLimit - stdout.length));
      },
    });
    const parsed = parseProgramOutput(stdout);
    if ("issue" in parsed) return { stdout, outputTruncated, returned: true, actual: null, error: "mismatch" };
    return { stdout, outputTruncated, returned: true, actual: parsed.answer, error: validProgramAnswer(displayCase, parsed.answer) ? null : "mismatch" };
  } catch (error) {
    if (isCurrent()) disposePyodideRunner();
    const analysis = analyzeExecutionError(error);
    return { stdout, outputTruncated, returned: false, error: analysis.kind, ...(analysis.line !== undefined ? { errorLine: analysis.line } : {}), ...(analysis.exception !== undefined ? { errorException: analysis.exception } : {}), ...(analysis.name !== undefined ? { errorName: analysis.name } : {}) };
  }
}
