/** Offline paired verification. No database use/writes and no provider calls in preview. */
import "dotenv/config";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { HEXAD_TYPES, resolveHexadCondition, type HexadScores } from "../service/feedbackHexadConditions";
import {
  availableFeedbackCandidates, commonFeedbackSchema, frozenCommonFeedbackSchema, generateFeedbackV2, stage1Prompt,
  supportPlanSchema, v2OpenAiCall, type CommonFeedback, type FeedbackV2Input,
  type SupportPlanResult, type V2LlmCall, type V2LlmStage,
} from "../service/feedbackV2.engine";

const caseList = z.array(z.object({
  caseId: z.string().min(1),
  input: z.object({ actions: z.array(z.unknown()), targets: z.record(z.unknown()), learning: z.unknown() }).passthrough(),
  scores: z.object(Object.fromEntries(HEXAD_TYPES.map(t => [t, z.number().int().min(4).max(28)])) as
    Record<typeof HEXAD_TYPES[number], z.ZodNumber>),
  fixture: z.object({ support: z.unknown(), compose: z.unknown(), standard: z.unknown(), roulette: z.unknown() }).optional(),
})).min(1);

export async function generateExperiment2Variants(
  input: FeedbackV2Input,
  variants: readonly { name: string; scores: HexadScores }[],
  call: V2LlmCall,
  diagnosticPartial = false,
  frameOptions?: { inviteMaxChars?: 40 | 80 },
  replayCommon?: CommonFeedback,
) {
  const standard = { ...input, hexad: null, experimentV2: resolveHexadCondition("STANDARD", null), recommendationPolicy: "fixed-plan" as const };
  const roulette = variants.map(v => ({ name: v.name, input: { ...standard, experimentV2: resolveHexadCondition("ROULETTE", v.scores) } }));
  const candidates = availableFeedbackCandidates(standard);
  for (const variant of roulette) {
    assert.deepEqual(candidates, availableFeedbackCandidates(variant.input));
    assert.equal(stage1Prompt(standard, candidates), stage1Prompt(variant.input, candidates));
  }
  let plan: SupportPlanResult | undefined;
  let common: CommonFeedback | undefined = replayCommon;
  const calls: { stage: V2LlmStage; model: string; responseId: string }[] = [];
  const tracked: V2LlmCall = async (stage,prompt,schema) => {
    const result = await call(stage,prompt,schema);
    calls.push({ stage, model: result.model, responseId: result.responseId });
    return result;
  };
  const a = await generateFeedbackV2(standard, tracked, async raw => {
    const entry = raw as { stage: string; plan?: unknown; common?: unknown };
    if (entry.stage === "support-plan-validated") plan = supportPlanSchema.parse(entry.plan);
    if (entry.stage === "common-text-validated") common = frozenCommonFeedbackSchema.parse(entry.common);
    if (entry.stage === "common-text-reused" && replayCommon)
      calls.push({stage:"compose",model:"REPLAY_VALIDATED_COMMON",responseId:"qa-replay-common"});
  }, undefined, replayCommon, frameOptions);
  assert.ok(plan && common,"validated shared plan and text were not frozen");
  assert.deepEqual(commonFeedbackSchema.parse(a.composedFeedback), commonFeedbackSchema.parse(common));
  assert.deepEqual(calls.map(c => c.stage), ["support", "compose", "frame"]);
  const profiles = [];
  const failures: Array<{ condition: string; selectedType: string | null; attempts: Array<{ attempt: number; issues: string[] }> }> = [];
  for (const r of roulette) {
    const before = calls.length;
    const attempts: Array<{ attempt: number; issues: string[] }> = [];
    const b: Awaited<ReturnType<typeof generateFeedbackV2>> | null = await generateFeedbackV2(r.input, tracked, async raw => {
      const entry = raw as { stage: string; attempt?: number; issues?: unknown[] };
      if (entry.stage === "frame-adaptation-incomplete" && typeof entry.attempt === "number") {
        attempts.push({ attempt: entry.attempt, issues: (entry.issues ?? []).filter(
          (issue): issue is string => typeof issue === "string" && /^[A-Z0-9_]{1,80}$/.test(issue)) });
      }
    }, plan, common, frameOptions).catch((error: unknown) => {
      if (error instanceof Error && error.message === "HEXAD_FRAMING_ATTEMPTS_EXHAUSTED") {
        if (diagnosticPartial) {
          failures.push({ condition: r.name, selectedType: r.input.experimentV2.audit.selectedType ?? null, attempts });
          return null;
        }
        throw new Error("EQ_VARIANT_FAILURE " + JSON.stringify({
          condition: r.name, selectedType: r.input.experimentV2.audit.selectedType,
          attempts, recommendedActionId: a.selection.actionId, recommendedTargetId: a.selection.targetId,
          sharedNoticeCount: a.actionNotices.length,
        }));
      }
      throw error;
    });
    if (!b) continue;
    assert.deepEqual(commonFeedbackSchema.parse(b.composedFeedback), commonFeedbackSchema.parse(common));
    assert.deepEqual(a.selection, b.selection);
    assert.deepEqual(a.validation, b.validation);
    assert.deepEqual(a.actionNotices, b.actionNotices);
    const variantCalls = calls.slice(before);
    assert.ok(variantCalls.length >= 1 && variantCalls.length <= 2 && variantCalls.every(c => c.stage === "frame"),
      "A variant can only frame its frozen common text, with at most one retry");
    profiles.push({ name: r.name, selectedType: r.input.experimentV2.audit.selectedType,
      meaningText: b.composedFeedback.meaningText, inviteText: b.composedFeedback.inviteText,
      audit: b.hexadAudit, adaptationLimits: b.adaptationLimits });
  }
  return { plan, common, calls, profiles, ...(diagnosticPartial ? { failures } : {}),
    standard: { meaningText: a.composedFeedback.meaningText, inviteText: a.composedFeedback.inviteText, adaptationLimits: a.adaptationLimits },
    recommendation: a.selection, validation: a.validation, sharedActionNotices: a.actionNotices };
}

export async function generateExperiment2Pair(input: FeedbackV2Input, scores: HexadScores, call: V2LlmCall) {
  const { profiles, ...base } = await generateExperiment2Variants(input, [{ name: "ROULETTE", scores }], call);
  const { selectedType, meaningText, inviteText, audit, adaptationLimits } = profiles[0];
  return { selectedType, ...base, roulette: { meaningText, inviteText, audit, adaptationLimits } };
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes("--help")) {
    console.log("feedback:compare-exp2 -- --cases=FILE [--fixture|--execute --limit=N] [--out=NEW_FILE]\n" +
      "Cases: [{ caseId, input: feedbackV1.input, scores: six HEXAD scores, fixture?: { support, compose, standard, roulette } }]\n" +
      "Default preview. --fixture uses scripted output only. --execute makes four to five provider calls per case, requires OPENAI_API_KEY, OPENAI_MODEL and --out.");
    return;
  }
  if (argv.some(a => !/^--(cases=.+|fixture|execute|limit=[0-9]+|out=.+)$/.test(a))) throw new Error("Invalid argument. Use --help.");
  const option = (key: string) => argv.find(a => a.startsWith(`--${key}=`))?.slice(key.length + 3);
  const casesPath = option("cases");
  const out = option("out");
  const execute = argv.includes("--execute");
  const fixture = argv.includes("--fixture");
  if (!casesPath || execute && fixture) throw new Error("Use --cases and choose at most one execution mode. See --help.");
  const limit = Number(option("limit") ?? (execute ? NaN : "1"));
  if (!Number.isInteger(limit) || limit < 1) throw new Error("A positive --limit is required for execution.");
  if (execute && (!out || !process.env.OPENAI_API_KEY?.trim() || !process.env.OPENAI_MODEL?.trim())) {
    throw new Error("--execute requires --out, OPENAI_API_KEY, and explicit OPENAI_MODEL.");
  }
  const cases = caseList.parse(JSON.parse(await readFile(casesPath,"utf8"))).slice(0, limit);
  const mode = execute ? "LIVE_PROVIDER" : fixture ? "SCRIPTED_FIXTURE" : "PREVIEW_NO_CALLS";
  console.log(JSON.stringify({ mode, cases: cases.map(c => c.caseId), maxProviderCalls: execute ? 5 * cases.length : 0 }));
  if (!execute && !fixture) return;
  const results = [];
  for (const c of cases) {
    let frame = 0;
    const scripted: V2LlmCall = async stage => {
      if (!c.fixture) throw new Error(`Missing scripted fixture: ${c.caseId}`);
      const key = stage === "frame" ? frame++ === 0 ? "standard" : "roulette" : stage;
      return { output: c.fixture[key], usage: null, responseId: `fixture-${key}`, model: "SCRIPTED_FIXTURE" };
    };
    results.push({ caseId: c.caseId, ...await generateExperiment2Pair(c.input as FeedbackV2Input, c.scores, execute ? v2OpenAiCall : scripted) });
  }
  const report = JSON.stringify({ mode, results },null,2)+"\n";
  if (out) await writeFile(out,report,{ flag: "wx", mode: 0o600 });
  else console.log(report);
}

if (require.main === module) void main().catch(error => {
  console.error(error instanceof Error ? error.message : "UNKNOWN_EXPERIMENT2_PAIR_ERROR");
  process.exitCode = 1;
});
