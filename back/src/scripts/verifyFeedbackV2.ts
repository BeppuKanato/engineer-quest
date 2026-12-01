import assert from "node:assert/strict";
import { resolveHexadCondition, type HexadScores } from "../service/feedbackHexadConditions";
import {
  availableFeedbackCandidates, stage1Prompt, stage2Input, stage2Prompt,
  legacyPersonalizedInput, valueFramingPrompt, applyValueFraming, valueFramingSchema, validateStage1, validateStage2, generateFeedbackV2, supportPlanSchema,
  FEEDBACK_V2_PROMPT_VERSION, FEEDBACK_V2_STAGE1_PROMPT_VERSION,
  type FeedbackV2Input, type SupportPlanResult, type ComposedFeedbackResult,
} from "../service/feedbackV2.engine";

async function main() {
const scores: HexadScores = {
  Achiever: 24, Philanthropist: 12, Socialiser: 24,
  FreeSpirit: 12, Player: 12, Disruptor: 12,
};
const base: FeedbackV2Input = {
  learning: { id: "learning-1", answers: [{ id: "answer-1", correct: false, answer: "drop-left" }] },
  state: { history: [] }, bigGoal: null, hexad: null,
  actions: [{ id: 4, label: "復習する", purpose: "比較結果と残す側を確認する", condition: "同一単元", targetIds: ["phase-2"] }],
  targets: { 4: [{ id:"phase-2", href:"/courses/roadmap/u/learn?phase=phase-2",
    name:"動きの説明",learningContent:"比較結果と探索範囲の更新" }] },
  experimentV2: resolveHexadCondition("TOP_1", scores, "Achiever"),
};
const candidates = availableFeedbackCandidates(base);
assert.equal(candidates[0].candidateId, "C1");
assert(candidates.some(x => x.action.kind === "self_action"));
assert(!stage1Prompt(base, candidates).includes("Achiever"), "HEXAD must not reach Stage1");
assert(!stage1Prompt(base, candidates).includes("HEXAD"));
assert.equal(FEEDBACK_V2_STAGE1_PROMPT_VERSION, "feedback-four-arm-two-stage-2026-11-26-v9");
assert.equal(FEEDBACK_V2_PROMPT_VERSION, "feedback-value-framing-2026-12-01-v14");
assert(stage1Prompt(base, candidates).includes("【学習状況の分析】"));
assert(stage1Prompt(base, candidates).includes("【支援レベルと出力の焦点】"));
assert(stage1Prompt(base, candidates).includes("【チューターへの引き継ぎ】"));

const plan: SupportPlanResult = {
  schemaVersion: "support-plan-v2",
  supportPlan: {
    educationalGoal:"探索範囲の更新を確認する",currentStateSummary:"回答を修正した",
    feedbackLevels:["FP"],feedUp:"次の確認点",feedBack:"回答を修正",feedForward:"図を見直す",
    improvementTarget:{ summary:"残す範囲の判断を見直す", evidenceIds:["answer-1"] },
    uncertainty:["誤答原因は未確定"],evidenceIds:["learning-1", "invented-source"],
  },
  approvedCandidates:[{
    candidateId:"C1",educationalReason:"同じ概念を復習",
    evidenceIds:["answer-1"],expectedPractice:"比較したあと残す範囲を説明する",
  }],
};
const checked = validateStage1(base, plan, candidates);
assert.equal(checked.discardedEvidenceIds, 1);
// Improvement claims require traceable, observed evidence (support-plan-v2).
assert.throws(() => validateStage1(base, {
  ...plan, supportPlan: { ...plan.supportPlan,
    improvementTarget: { summary: "根拠のない改善点", evidenceIds: ["invented-source"] } },
}, candidates), /V2_IMPROVEMENT_EVIDENCE_NOT_OBSERVED/);
const input = stage2Input(base, checked, candidates);
assert.equal(input.hexadContext?.kind, "single");
// Recommendation-reaction history is intentionally excluded from both
// generation stages, while learning-answer history remains available.
const priorRecommendation = "RECOMMENDATION_REACTION_PRIVATE_MARKER";
const withReactions: FeedbackV2Input = {
  ...base,
  state: { history: [{ actionId: 4, interaction: "IGNORED", note: priorRecommendation }] },
};
const isolatedStage1 = stage1Prompt(withReactions, availableFeedbackCandidates(withReactions));
const isolatedStage2 = stage2Input(withReactions, checked, candidates);
assert(!isolatedStage1.includes(priorRecommendation));
assert(!JSON.stringify(isolatedStage2).includes(priorRecommendation));
assert(!stage2Prompt(isolatedStage2).includes(priorRecommendation));
assert(!Object.prototype.hasOwnProperty.call(isolatedStage2.appContext, "reactionSummary"));

// The same assessment event may contain multiple questions. Stage2 must
// receive each question's full attempt history even if only one source ID was
// selected in the support plan.
const withQuestionHistory: FeedbackV2Input = {
  ...base,
  learning: {
    ...base.learning as object,
    currentPhase: { id: "phase-3" },
    conceptSnapshot: {
      concepts: [{ kind: "assessment", conceptId: "binary-search:range", label: "探索範囲",
        evidence: [
          { phaseKey: "phase-3", assessmentId: "check", questionId: "q1",
            questionLabel: "比較結果", attempts: [{number:1,correct:true,answer:{kind:"choice",choiceId:"correct"},sessionId:"S"}] },
          { phaseKey: "phase-3", assessmentId: "check", questionId: "q2",
            questionLabel: "残す範囲", attempts: [
              {number:1,correct:false,answer:{kind:"choice",choiceId:"drop-left"},sessionId:"S"},
              {number:2,correct:true,answer:{kind:"choice",choiceId:"drop-right"},sessionId:"S"},
            ] },
        ] }],
    },
  },
};
const hydrated = stage2Input(withQuestionHistory, validateStage1(withQuestionHistory, plan, availableFeedbackCandidates(withQuestionHistory)), availableFeedbackCandidates(withQuestionHistory));
assert.equal(hydrated.contextFacts.filter(x=>x.sourceId.startsWith("question-history-")).length, 2);
assert(hydrated.contextFacts.some(x=>x.statement.includes("drop-left") && x.statement.includes("drop-right")));

assert(!stage2Prompt(input).includes("Achiever"));
assert(!stage2Prompt(input).includes("TOP_1"));
assert(stage2Prompt(input).includes("【各欄の役割】"));
const composed: ComposedFeedbackResult = {
  schemaVersion:"feedback-result-v2",
  praise:"比較の判断を最後までやり切った", praiseHeadline:"範囲の更新をやり切った",
  strength:"比較結果と残す範囲を対応づけて判断できた", strengthHeadline:"比較と範囲を対応づけた判断",
  improvement:"残す側の判断が一度ずれた", improvementHeadline:"残す側の判断を見直す",
  currentState:null,
  nextGoalText:"残す側を説明する",
  recommendations:[{candidateId:"C1",nextStepText:"図の更新を追う",reasonText:"同じ判断を確認する"}],
  hexadAudit:{appliedTypes:["Achiever"],rationale:"達成感のある目標を強調"},
};
assert.equal(validateStage2(input, composed).recommendations[0].candidateId,"C1");
// The improvement section must follow the locked plan's improvementTarget.
assert.throws(() => validateStage2(input, { ...composed, improvement: null, improvementHeadline: null }),
  /V2_IMPROVEMENT_PLAN_MISMATCH/);
assert.throws(() => validateStage2(input, { ...composed, improvementHeadline: null }),
  /IMPROVEMENT_SECTION_MISMATCH/);
assert.throws(()=>validateStage2(input,{...composed,recommendations:[{...composed.recommendations[0],candidateId:"C999"}]}),/V2_CANDIDATE_NOT_APPROVED/);
assert.throws(()=>validateStage1(base,{...plan,approvedCandidates:[{...plan.approvedCandidates[0],candidateId:"C999"}]},candidates),/V2_CANDIDATE_NOT_AVAILABLE/);
assert.throws(()=>validateStage2(input,{...composed,hexadAudit:{appliedTypes:["Player"],rationale:"誤り"}}),/V2_SINGLE_TYPE_MISMATCH/);

const framing = {
  praise: "見直した考え方が、次の挑戦の力になります。", praiseHeadline: "学び直しを次の力に",
  invitation: "同じ判断を確かめて、次の学びにつなげていきましょう。",
  invitationHeadline: "次の一問で確かめてみましょう", hexadAudit: composed.hexadAudit,
};
const educational = { ...composed, hexadAudit: null };
assert(valueFramingPrompt(input, educational).includes("難所を突破し"));
assert(valueFramingPrompt(input, educational).includes("【特性に合わせた調整】"));
assert.throws(() => applyValueFraming(input, educational, { ...framing, nextGoalText: "改変" }));
assert.throws(() => applyValueFraming(input, educational, { ...framing, recommendations: [] }));
assert.throws(() => valueFramingSchema.parse({ ...framing, praise: "あ".repeat(181) }));
const framed = applyValueFraming(input, educational, framing);
for (const key of ["praise", "praiseHeadline", "strength", "strengthHeadline", "improvement", "improvementHeadline", "currentState", "nextGoalText", "recommendations"] as const) {
  assert.deepEqual(framed[key], educational[key], `${key} must never change through framing`);
}
const calls: string[] = [];
const logs: unknown[] = [];
const result = await generateFeedbackV2(base, async (stage,prompt)=>{
  calls.push(stage);
  assert.equal(stage === "frame", prompt.includes("Achiever"));
  return { output: stage==="support" ? plan : stage === "compose" ? educational : framing, responseId:stage, model:"fixture", usage:null };
}, async x=>{ logs.push(x); });
assert.deepEqual(calls,["support","compose","frame"]);
assert.equal(result.selection.nextGoal,composed.nextGoalText);
// The legacy flat text is derived from the structured sections (v2).
assert.equal(result.feedbackText,[framing.praise, composed.praise, composed.strength, composed.improvement].join("\n"));
assert.equal(result.composedFeedback.praise, composed.praise);
assert.deepEqual(result.adaptationLimits,[]);
assert.equal(result.validation.actionHref,"/courses/roadmap/u/learn?phase=phase-2");
assert.deepEqual(result.hexadAudit?.appliedTypes,["Achiever"]);
assert.equal(logs.length,7); // two stages, validated support plan, source ID repair, final validation
const validatedLog = logs.find(x => (x as {stage?:string}).stage === "support-plan-validated") as { plan: unknown } | undefined;
assert(validatedLog, "only validated stage-1 output should be frozen");
const frozen = supportPlanSchema.parse(validatedLog.plan);
const retryStages: string[] = [];
const retried = await generateFeedbackV2(base, async (stage) => {
  retryStages.push(stage);
  if (stage === "support") throw new Error("Stage1 must never be regenerated after a validated plan");
  return { output: stage === "compose" ? educational : framing, responseId: "reused", model: "fixture", usage: null };
}, async () => {}, frozen);
assert.deepEqual(retryStages, ["compose", "frame"]);
assert.equal(retried.selection.nextGoal, composed.nextGoalText);
assert.equal(retried.supportPlan.supportPlan.educationalGoal, frozen.supportPlan.educationalGoal);
// A framing failure may be retried without regenerating educational content.
const frameOnly: string[] = [];
await generateFeedbackV2(base, async stage => {
  frameOnly.push(stage);
  return { output: framing, responseId: "frame-retry", model: "fixture", usage: null };
}, async () => {}, frozen, educational);
assert.deepEqual(frameOnly, ["frame"]);
const legacy = legacyPersonalizedInput({ ...base, experimentV2: undefined,
  hexad: { questionnaireVersion: "fixture", scoreRange: [4, 28], scores } });
assert(legacy);
assert.equal(legacy.experimentV2.condition, "PERSONALIZED");
assert.deepEqual(legacy.experimentV2.promptContext?.kind === "multi" && legacy.experimentV2.promptContext.scores, scores);
assert.equal(legacy.hexad, null);
assert.equal(stage2Prompt(stage2Input(legacy, checked, candidates)), stage2Prompt(input));
// Invalid historical data cannot override the current support/candidate schemas.
await assert.rejects(
  () => generateFeedbackV2(base, async () => { throw new Error("model must not be called"); },
    async () => {}, { ...frozen, approvedCandidates: [{ ...frozen.approvedCandidates[0], candidateId: "C999" }] }),
  /V2_CANDIDATE_NOT_AVAILABLE/,
);

const standard: FeedbackV2Input={...base,experimentV2:resolveHexadCondition("STANDARD",null)};
const standardFacts=stage2Input(standard,validateStage1(standard,plan,candidates),candidates);
assert.equal(standardFacts.hexadContext,null);
assert(stage2Prompt(standardFacts).includes("【UIテキストとしての厳格な禁止ルール】"));
assert(!stage2Prompt(standardFacts).includes("【特性に合わせた調整】"));
assert(!stage2Prompt(standardFacts).includes("難所を突破し"));
assert.equal(stage2Prompt(standardFacts), stage2Prompt(input), "educational input is identical across conditions");
assert(!valueFramingPrompt(standardFacts, educational).includes("難所を突破し"));
const neutralFramed = applyValueFraming(standardFacts, educational, { ...framing, hexadAudit: null });
assert.equal(neutralFramed.hexadAudit, null);
assert.equal(neutralFramed.invitation, framing.invitation);
assert.throws(() => applyValueFraming(standardFacts, educational, framing), /V2_STANDARD_HEXAD_LEAK/);
for (const condition of ["TOP_1", "ROULETTE", "MULTI"] as const) {
  const decision = resolveHexadCondition(condition, scores, condition === "TOP_1" ? "Achiever" : undefined);
  const facts = stage2Input({ ...base, experimentV2: decision }, checked, candidates);
  assert.equal(stage2Prompt(facts), stage2Prompt(standardFacts));
  const audit = { appliedTypes: decision.promptContext?.kind === "single" ? [decision.promptContext.type] : ["Achiever"], rationale: "価値づけ" };
  const value = applyValueFraming(facts, educational, { ...framing, hexadAudit: audit });
  assert.deepEqual(value.recommendations, educational.recommendations);
  assert.equal(value.nextGoalText, educational.nextGoalText);
}
assert(stage2Prompt(standardFacts).includes("hexadAuditはnullとする。"));
assert.throws(()=>validateStage2(standardFacts,composed),/V2_STANDARD_HEXAD_LEAK/);

const multi: FeedbackV2Input={...base,experimentV2:resolveHexadCondition("MULTI",scores)};
const multiFacts=stage2Input(multi,validateStage1(multi,plan,candidates),candidates);
assert.equal(multiFacts.hexadContext?.kind,"multi");
assert.equal(validateStage2(multiFacts,{...composed,hexadAudit:{appliedTypes:["Achiever","Socialiser"],rationale:"双方を考慮"}}).hexadAudit?.appliedTypes.length,2);
console.log("PASS: value-framing contract (neutral educational composition + two allowlisted comment slots), frozen Stage1, HEXAD isolation, short candidate IDs, Stage2 audit and compatibility");

}
void main().catch(error => { console.error(error); process.exitCode = 1; });
