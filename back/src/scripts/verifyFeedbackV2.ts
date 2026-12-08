import assert from "node:assert/strict";
import { generateExperiment2Variants } from "./runFeedbackExperiment2Pair";
import { conceptDefinitions } from "../service/feedbackConcepts";
import { unitRoute } from "../service/feedbackGuidance";
import { resolveHexadCondition, HEXAD_DEFINITION_VERSION, type HexadScores } from "../service/feedbackHexadConditions";
import {
  availableFeedbackCandidates, feedbackActionNotices, feedbackPlanningKey, feedbackSupportKey, groundedCurrentState, finalImplementationTest, stage1Prompt, stage2Input, stage2Prompt,
  validateStage1, validateStage2, framePrompt, commonFeedbackSchema, freshComposeFeedbackSchema, prepareFrozenCommonReplay, generateFeedbackV2, supportPlanSchema, composedFeedbackSchema, adaptationLimits,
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
assert.equal(FEEDBACK_V2_STAGE1_PROMPT_VERSION, "feedback-four-arm-two-stage-2026-12-05-v14");
assert(stage1Prompt(base, candidates).includes("stageGoals.unitがある場合"), "Stage1 explains the unit route");
assert.equal(FEEDBACK_V2_PROMPT_VERSION, "feedback-four-arm-two-stage-2026-12-05-v53");
assert(stage1Prompt(base, candidates).includes("【学習状況の分析】"));
assert(stage1Prompt(base, candidates).includes("【支援レベルと出力の焦点】"));
assert(stage1Prompt(base, candidates).includes("【チューターへの引き継ぎ】"));

const plan: SupportPlanResult = {
  schemaVersion: "support-plan-v4",
  supportPlan: {
    educationalGoal:"探索範囲の更新を確認する",currentStateSummary:"回答を修正した",
    feedbackLevels:["FP"],feedbackLevelReason:"規則の確認が中心",explanationJudgements:[],feedUp:"次の確認点",feedBack:"回答を修正",feedForward:"図を見直す",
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
// Improvement claims require traceable, observed evidence (support-plan-v3).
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

// v21+: "compose" writes the common text and never sees the condition or HEXAD.
const commonPrompt = stage2Prompt(input);
assert(!/Achiever|HEXAD|hexad|activityFacts|meaningText|inviteText/.test(commonPrompt), "common text must be condition-free");
assert(!commonPrompt.includes("【特性に合わせた調整】"));
assert(commonPrompt.includes("【UIテキストとしての厳格な禁止ルール】"));
assert(commonPrompt.includes("【各欄の役割】"));
assert(commonPrompt.includes("現在地を一文で必ず示す"),
  "currentState instruction must be unconditional (v17 currentState-always)");
assert(commonPrompt.includes("5点を確認する") && commonPrompt.includes("currentStateが現在地を一文で示しているか"));
assert(commonPrompt.includes("nextGoalText") && commonPrompt.includes("nextStepText") && !commonPrompt.includes("nextActionText"),
  "the separate goal/step fields are kept and the merged field is gone (v5)");
assert(!commonPrompt.includes("reasonTextは2文で書く") && commonPrompt.includes("120字以内を目安"),
  "reasonText carries the record-based reason only (v21)");
assert(commonPrompt.includes("新しい機能・報酬・他者の存在を作らない"));
assert(commonPrompt.includes("同じ設問の図・コード・解説で関係が確認できる場合だけ"));
assert(commonPrompt.includes("先に入れたものを先に取り出す（FIFO）"));
const temporalEvidenceRule = "初回・再試行・直近のどの記録かを区別する";
assert(stage1Prompt(base, candidates).includes(temporalEvidenceRule));
assert(stage1Prompt(base, candidates).includes("全体のやり直しは、範囲を絞った確認より適する根拠がある場合だけ"));
assert(commonPrompt.includes(temporalEvidenceRule));
assert(commonPrompt.includes("積む順とあとで末尾から取り出す順"));
assert(commonPrompt.includes("初回の失敗と再試行の結果が両方観測できる場合"));
const composed: ComposedFeedbackResult = {
  schemaVersion:"feedback-result-v6",
  praise:"比較の判断を最後までやり切った", praiseHeadline:"範囲の更新をやり切った",
  meaningText:"重いところを越え、残る距離が見えている",
  strength:"比較結果と残す範囲を対応づけて判断できた", strengthHeadline:"比較と範囲を対応づけた判断",
  improvement:"残す側の判断が一度ずれた", improvementHeadline:"残す側の判断を見直す",
  currentState:"残す範囲の判断を終えた現在地",
  nextGoalText:"残す側を説明できるようになる",
  inviteText:"残る一点を、最後まで使いこなそう",
  recommendations:[{candidateId:"C1",nextStepText:"図の更新を追う",reasonText:"同じ判断を確認する。残る一点を確かめ切ることが力になる。"}],
  hexadAudit:{appliedTypes:["Achiever"],rationale:"達成感のある目標を強調",
    slots:{meaning:["Achiever"],invite:["Achiever"]}},
};
assert.equal(validateStage2(input, composed).recommendations[0].candidateId,"C1");
assert.throws(() => validateStage2(input,{...composed,inviteText:"四択を見直そう。正解でXPを得られます。"}), /V2_INVITE_TEXT_NOT_ONE_SENTENCE/);
assert.throws(() => validateStage2(input,{...composed,inviteText:"復習で経験値を稼げます。"}), /V2_INVITE_TEXT_RETIRED_REWARD/);
assert.throws(() => validateStage2(input,{...composed,inviteText:"復習で実績を獲得できます。"}), /V2_INVITE_TEXT_UNVERIFIED_REWARD/);
const ownedCardOnly = { ...input, rewardContext: { status: "provided" as const, verifiedActionLinkedRewards: [
  {candidateId:"C1",rewardId:"card-1",rewardName:"幅優先探索の知識カード",conditionCode:"OWNED_CARD",conditionText:"獲得済み",acquired:true},
] } };
assert.throws(() => validateStage2(ownedCardOnly,{...composed,inviteText:"この復習で新しい知識カードを獲得できます。"}), /V2_INVITE_TEXT_UNVERIFIED_REWARD/);
assert.doesNotThrow(() => validateStage2(ownedCardOnly,{...composed,inviteText:"獲得済みの知識カードを使って、探索を振り返ろう。"}));
const withRealUnowned = {...input,rewardContext:{status:"provided" as const,verifiedActionLinkedRewards:[
  {candidateId:"C1",rewardId:"ach-1",rewardName:"実装の証",conditionCode:"UNIT_COMPLETE/null",conditionText:"最後の課題をクリア",acquired:false},
]}};
assert.throws(() => validateStage2(withRealUnowned,{...composed,inviteText:"実績をすぐに獲得できます。"}), /V2_INVITE_TEXT_REWARD_GUARANTEE/);
assert.doesNotThrow(() => validateStage2(withRealUnowned,{...composed,inviteText:"どの条件を満たすと実績を得られるか確かめよう。"}));
for (const field of ["meaningText","inviteText"] as const) {
  const arm = {...input,condition:"STANDARD" as const,hexadContext:null};
  const learnerVisible = {...composed,hexadAudit:null,[field]:"手元のスタックの知識カードが役立ちます。"};
  assert.throws(() => validateStage2(arm,learnerVisible), /TEXT_UNVERIFIED_REWARD_REFERENCE/);
  assert.throws(() => validateStage2(input,{...learnerVisible,hexadAudit:{appliedTypes:[],rationale:"",slots:{meaning:[],invite:[]}}}), /TEXT_UNVERIFIED_REWARD_REFERENCE/);
}
assert.throws(() => validateStage2(ownedCardOnly,{...composed,inviteText:"手元のスタックの知識カードが役立ちます。"}), /TEXT_UNVERIFIED_REWARD_REFERENCE/);
assert.throws(() => validateStage2(withRealUnowned,{...composed,inviteText:"実績「実装の証・特別版」の条件を確かめよう。"}), /TEXT_UNVERIFIED_REWARD_REFERENCE/);
assert.doesNotThrow(() => validateStage2(withRealUnowned,{...composed,inviteText:"実績「実装の証」の条件を確かめよう。"}));
assert.doesNotThrow(() => validateStage2(ownedCardOnly,{...composed,inviteText:"幅優先探索の知識カードを振り返ろう。"}));
assert.throws(() => validateStage2(input,{...composed,inviteText:"あ".repeat(41)}), /V2_INVITE_TEXT_OVER_40_CHARS/);
const common = {...commonFeedbackSchema.parse(composed), meaningAnchor:composed.strength};
function fixtureCompose({strength,meaningAnchor,...shared}:typeof common) {
  assert(strength.startsWith(meaningAnchor));
  return {...shared, observedFact:meaningAnchor,strengthDetail:strength.slice(meaningAnchor.length).trim() || null};
}
assert(!("strength" in freshComposeFeedbackSchema.shape));
assert(!("meaningAnchor" in freshComposeFeedbackSchema.shape));
assert("observedFact" in freshComposeFeedbackSchema.shape && "strengthDetail" in freshComposeFeedbackSchema.shape);

assert(!("meaningText" in common) && !("inviteText" in common) && !("hexadAudit" in common));
const typedFrame = framePrompt(input, common);
assert(typedFrame.includes("Achiever") && typedFrame.includes("【特性に合わせた調整】"));
assert(typedFrame.includes(composed.strength) && typedFrame.includes("activityFacts"));
assert(!typedFrame.includes("Socialiser"), "single-type frame must carry one type only");
// currentState is required and non-empty for new generations (v17); stored
// v2/v3 records with null are a read-path concern, never parsed here.
assert.doesNotThrow(() => composedFeedbackSchema.parse(composed));
assert.throws(() => composedFeedbackSchema.parse({ ...composed, currentState: null }),
  "currentState is required (always present)");
assert.throws(() => composedFeedbackSchema.parse({ ...composed, currentState: "" }),
  "currentState must be non-empty");
// Older schema versions are rejected under v5, and so is the v4 merged field.
assert.throws(() => composedFeedbackSchema.parse({ ...composed, schemaVersion: "feedback-result-v3" }),
  "the schema version literal is feedback-result-v6");
assert.throws(() => composedFeedbackSchema.parse({ ...composed,
  recommendations: [{ candidateId: "C1", nextActionText: "図の更新を追う", reasonText: "理由" }] }),
  "nextActionText recommendations are rejected (nextStepText is required)");
// The improvement section must follow the locked plan's improvementTarget.
assert.throws(() => validateStage2(input, { ...composed, improvement: null, improvementHeadline: null }),
  /V2_IMPROVEMENT_PLAN_MISMATCH/);
assert.throws(() => validateStage2(input, { ...composed, improvementHeadline: null }),
  /IMPROVEMENT_SECTION_MISMATCH/);
assert.throws(()=>validateStage2(input,{...composed,recommendations:[{...composed.recommendations[0],candidateId:"C999"}]}),/V2_CANDIDATE_NOT_APPROVED/);
assert.throws(()=>validateStage1(base,{...plan,approvedCandidates:[{...plan.approvedCandidates[0],candidateId:"C999"}]},candidates),/V2_CANDIDATE_NOT_AVAILABLE/);
assert.throws(()=>validateStage2(input,{...composed,hexadAudit:{appliedTypes:["Player"],rationale:"誤り",slots:{meaning:["Player"],invite:["Player"]}}}),/V2_SINGLE_TYPE_MISMATCH/);
// Per-slot audit (feedback-result-v6): duplicates inside a slot and a slot
// union that differs from appliedTypes both fail the generation.
assert.throws(()=>validateStage2(input,{...composed,hexadAudit:{appliedTypes:["Achiever"],rationale:"重複",slots:{meaning:["Achiever","Achiever"],invite:["Achiever"]}}}),/V2_DUPLICATE_HEXAD_SLOT_TYPE/);
assert.throws(()=>validateStage2(input,{...composed,hexadAudit:{appliedTypes:["Achiever"],rationale:"不一致",slots:{meaning:["Achiever","Player"],invite:["Achiever"]}}}),/V2_HEXAD_SLOT_AUDIT_MISMATCH/);
// Slot length overruns are audit flags, never generation failures.
assert(adaptationLimits(input,{...composed,meaningText:"あ".repeat(81)}).includes("MEANING_TEXT_OVER_80_CHARS"));
assert(adaptationLimits(input,{...composed,inviteText:"あ".repeat(41)}).includes("INVITE_TEXT_OVER_40_CHARS"));
assert(adaptationLimits(input,{...composed,recommendations:[{...composed.recommendations[0],reasonText:"あ".repeat(121)}]}).includes("REASON_TEXT_OVER_120_CHARS"),
  "reasonText overruns past ~120 chars are recorded, not failures (v19)");
assert.deepEqual(adaptationLimits(input,composed),[]);

const calls: string[] = [];
const logs: unknown[] = [];
const result = await generateFeedbackV2(base, async (stage,prompt)=>{
  calls.push(stage);
  assert.equal(stage === "frame", prompt.includes("Achiever"), "only frame may see HEXAD");
  return { output: stage==="support" ? plan : stage==="compose" ? fixtureCompose(common) : composed, responseId:stage, model:"fixture", usage:null };
}, async x=>{ logs.push(x); });
assert.deepEqual(calls,["support","compose","frame"]);
assert.equal(result.selection.nextGoal,composed.nextGoalText);
assert.equal(result.selection.nextStep,composed.recommendations[0].nextStepText);
// The legacy flat text is derived from the structured sections (v5).
assert.equal(result.feedbackText,[composed.praise, composed.strength, composed.improvement].join("\n"));
assert.equal(result.composedFeedback.praise, composed.praise);
assert.deepEqual(result.adaptationLimits,[]);
assert.equal(result.validation.actionHref,"/courses/roadmap/u/learn?phase=phase-2");
assert.deepEqual(result.hexadAudit?.appliedTypes,["Achiever"]);
assert.equal(logs.length,7); // three stages, validated support plan, validated common text, source ID repair, final validation
const validatedLog = logs.find(x => (x as {stage?:string}).stage === "support-plan-validated") as { plan: unknown } | undefined;
assert(validatedLog, "only validated stage-1 output should be frozen");
const frozen = supportPlanSchema.parse(validatedLog.plan);
const retryStages: string[] = [];
const retried = await generateFeedbackV2(base, async (stage) => {
  retryStages.push(stage);
  if (stage === "support") throw new Error("Stage1 must never be regenerated after a validated plan");
  return { output: stage==="compose" ? fixtureCompose(common) : composed, responseId: "reused", model: "fixture", usage: null };
}, async () => {}, frozen);
assert.deepEqual(retryStages, ["compose", "frame"]);
const replayed = await generateFeedbackV2(base, async (stage,prompt) => {
  assert.equal(stage,"frame");
  assert(prompt.includes(common.strength));
  return {output:composed,responseId:"pre-anchor-qa",model:"fixture",usage:null};
}, async () => {}, frozen, commonFeedbackSchema.parse(common));
assert.equal(replayed.composedFeedback.meaningText,composed.meaningText);
assert(!("meaningAnchor" in replayed.composedFeedback));
// Exercise the Matrix runner's shared variant entry point with an older
// report containing neither the current provider shape nor private metadata.
const legacyQaCommon = commonFeedbackSchema.parse(common);
const legacyQaStages:string[] = [];
const legacyReport = await generateExperiment2Variants(base,[],async stage => {
  legacyQaStages.push(stage);
  assert.notEqual(stage,"compose","a frozen replay must not invoke the fresh provider schema");
  return {output:stage === "support" ? plan : {...composed,hexadAudit:null},
    responseId:stage,model:"fixture",usage:null};
},true,{inviteMaxChars:80},prepareFrozenCommonReplay(legacyQaCommon));
assert.deepEqual(legacyQaStages,["support","frame"]);
assert.deepEqual(legacyReport.calls.map(c=>c.stage),["support","compose","frame"]);
assert.equal(legacyReport.calls[1].model,"REPLAY_VALIDATED_COMMON");
assert.deepEqual(commonFeedbackSchema.parse(legacyReport.common),legacyQaCommon);

// A fresh provider response has no duplicate strength string; optional
// additional detail joins once while the frame receives the original fact.
const observedFact = "比較結果と残す範囲を対応づけて判断できました";
const newDetails = "選んだ範囲を図でも確認できました。";
const freshOutput = {...fixtureCompose(common), observedFact, strengthDetail:observedFact+"。"+newDetails};
const freshFrames:string[] = [];
const fresh = await generateFeedbackV2(base, async (stage,prompt) => {
  if (stage === "frame") freshFrames.push(JSON.parse(prompt.split("\n").at(-1)!).meaningEvidence.observedPositiveFact);
  return { output:stage === "support" ? plan : stage === "compose" ? freshOutput : composed,
    responseId:stage,model:"fixture",usage:null };
});
assert.deepEqual(freshFrames,[observedFact]);
assert.equal(fresh.composedFeedback.strength,observedFact+"。"+newDetails);
assert(!("observedFact" in fresh.composedFeedback) && !("strengthDetail" in fresh.composedFeedback) && !("meaningAnchor" in fresh.composedFeedback));
assert.equal(result.composedFeedback.strength,composed.strength,"null supplemental detail preserves one fact");
const normalizedFresh = prepareFrozenCommonReplay({...commonFeedbackSchema.parse(fresh.composedFeedback),meaningAnchor:observedFact});
assert.equal(normalizedFresh.meaningAnchor,observedFact,"frozen comparisons must keep the exact fresh anchor");

await assert.rejects(()=>generateFeedbackV2(base,async stage=>({
  output:stage === "support" ? plan : {...freshOutput,observedFact:"理由はまだ説明できていません。"},
  responseId:stage,model:"fixture",usage:null,
})),/V2_OBSERVED_FACT_NOT_SINGLE_POSITIVE_SENTENCE/);
assert.equal(retried.selection.nextGoal, composed.nextGoalText);
assert.equal(retried.supportPlan.supportPlan.educationalGoal, frozen.supportPlan.educationalGoal);
// Invalid historical data cannot override the current support/candidate schemas.
await assert.rejects(
  () => generateFeedbackV2(base, async () => { throw new Error("model must not be called"); },
    async () => {}, { ...frozen, approvedCandidates: [{ ...frozen.approvedCandidates[0], candidateId: "C999" }] }),
  /V2_CANDIDATE_NOT_AVAILABLE/,
);

const standard: FeedbackV2Input={...base,experimentV2:resolveHexadCondition("STANDARD",null)};
const standardFacts=stage2Input(standard,validateStage1(standard,plan,candidates),candidates);
assert.equal(standardFacts.hexadContext,null);
assert.equal(stage2Prompt(standardFacts), commonPrompt, "compose prompt must be identical across conditions");
assert.equal(feedbackPlanningKey(base), feedbackPlanningKey(standard), "cache key cannot depend on profile");
assert.notEqual(feedbackPlanningKey(base), feedbackPlanningKey({ ...base, targets: {4:[{...base.targets[4][0],href:"/other"}]} }), "same positional candidate ID cannot carry stale target");
assert.notEqual(feedbackSupportKey(plan), feedbackSupportKey({ ...plan, approvedCandidates:[{...plan.approvedCandidates[0],educationalReason:"新しい支援理由"}] }));
const unitId="unit-bfs";
const targetPhase="bfs-implementation";
const rewardFact={conditionText:"解法例を見ずに実装を終える",conditionCode:"PHASE_COMPLETED/null",courseId:unitId,phaseKey:targetPhase,conditionUnitIds:[],acquired:false};
const linkedRewardInput:FeedbackV2Input={...base,learning:{unit:{id:unitId,title:"幅優先探索",status:"IN_PROGRESS"}},
  actions:[{id:23,label:"次へ",purpose:"進む",condition:"次がある",targetIds:[targetPhase]}],
  targets:{23:[{id:targetPhase,href:"/courses/roadmap/unit-bfs/learn?phase=bfs-implementation"}],
    13:[{id:"verified",href:"/achievements?focus=verified",name:"実装達成",facts:{achievement:rewardFact}}]},
};
const chosenNext={actionId:23,targetId:targetPhase,capabilityId:null};
assert(feedbackActionNotices(linkedRewardInput,chosenNext).some(x=>x.includes("解法例を見ずに")));
const changedNotice={...linkedRewardInput,targets:{...linkedRewardInput.targets,13:[{...linkedRewardInput.targets[13][0],
  facts:{achievement:{...rewardFact,acquired:true}}}]}};
assert.deepEqual(feedbackActionNotices(changedNotice,chosenNext),[],"updated collateral reward must invalidate the previous next-phase notice");
const standardFrame = framePrompt(standardFacts, common);
assert(standardFrame.includes("すべての学習者に共通の価値づけ"));
assert(!standardFrame.includes("【特性に合わせた調整】") && !standardFrame.includes("Achiever"));
assert(standardFrame.includes("hexadAuditはnullとする。"));
for (const prompt of [standardFrame, typedFrame]) {
  assert(prompt.includes("今回の具体的な行動や判断を短く受けて"));
  assert(prompt.includes("推薦理由や次の目標をそのまま言い換えず"));
  assert(prompt.includes("推薦全体がその一部だけであるように見せない"));
  assert(prompt.includes("スタックに残っていた未調査の場所は「戻る」のではなく「取り出す」"));
}
assert.throws(()=>validateStage2(standardFacts,composed),/V2_STANDARD_HEXAD_LEAK/);
assert.equal(HEXAD_DEFINITION_VERSION, "hexad-framing-ja-2026-12-v32");
const soloCondition = (type: "Socialiser" | "Philanthropist" | "FreeSpirit") =>
  ({...standard, experimentV2:resolveHexadCondition("TOP_1",{...scores,[type]:28},type)});
const soloFrame = async (type: "Socialiser" | "Philanthropist" | "FreeSpirit", meaningText: string, inviteText: string) =>
  generateFeedbackV2(soloCondition(type), async stage => ({
    output: stage === "support" ? plan : stage === "compose" ? fixtureCompose(common) : {
      meaningText,inviteText,
      hexadAudit:{appliedTypes:[type],rationale:"構造回帰",slots:{meaning:[type],invite:[type]}},
    },
    model:"scripted",responseId:"transfer-regression",usage:null,
  }));
const socialTransfer = await soloFrame("Socialiser",
  "比較の根拠は、同じ単元を学ぶ人と話せる共通の話題になります。",
  "残す側の判断が、同じ単元を学ぶ仲間と共有できる話題になります。");
const helpTransfer = await soloFrame("Philanthropist",
  "比較の着眼点を、人に伝えられる形で整理できています。",
  "残す側を決める根拠を、人に説明できる形に整えられます。");
assert.deepEqual(socialTransfer.composedFeedback.hexadAudit?.slots,{meaning:["Socialiser"],invite:["Socialiser"]});
assert.deepEqual(helpTransfer.composedFeedback.hexadAudit?.slots,{meaning:["Philanthropist"],invite:["Philanthropist"]});
assert.deepEqual(socialTransfer.composedFeedback.recommendations,helpTransfer.composedFeedback.recommendations);
const phantomCard = "手元のスタックの知識カードが役立ちます。";
const playerCondition = resolveHexadCondition("TOP_1",{...scores,Player:28},"Player");
const rewardlessPlayer = {...standard,experimentV2:playerCondition};
const playerInput: FeedbackV2Input = {...rewardlessPlayer,
  actions:[{id:9,label:"カードを読む",purpose:"比べ方を復習する",condition:"所持済み",targetIds:["owned-card"]}],
  targets:{9:[{id:"owned-card",href:"/knowledge-cards?cardId=owned-card",name:"探索の比較",learningContent:"探索の比較を復習する"}]},
};
const playerAudit: NonNullable<ComposedFeedbackResult["hexadAudit"]> = {appliedTypes:["Player"],rationale:"構造回帰",slots:{meaning:["Player"],invite:["Player"]}};
const completePlayer = {meaningText:"比べ方を確認できたことで、手元の知識カードを次の探索にも使えます。",
  inviteText:"知識カードを使って、残す側の判断を振り返れます。",hexadAudit:playerAudit};
const withMissingSlot = {...completePlayer,hexadAudit:{...playerAudit,slots:{meaning:["Player"],invite:[]}}};
const badPlayer = {...completePlayer,meaningText:phantomCard,inviteText:phantomCard,
  hexadAudit:{appliedTypes:[],rationale:"適応なし",slots:{meaning:[],invite:[]}}};
const playedStages: string[] = [];
const playedPrompts: string[] = [];
const auditTrace: unknown[] = [];
const recovered = await generateFeedbackV2(playerInput, async (stage,prompt) => {
  playedStages.push(stage);
  if (stage === "frame") playedPrompts.push(prompt);
  return {output:stage === "support" ? plan : stage === "compose" ? fixtureCompose(common)
    : playedPrompts.length === 1 ? badPlayer : completePlayer,model:"scripted",responseId:"retry",usage:null};
}, async entry => { auditTrace.push(entry); });
assert.deepEqual(playedStages,["support","compose","frame","frame"]);
assert.equal(playedPrompts[0].split("\n").at(-1),playedPrompts[1].split("\n").at(-1),"common frame payload is byte-identical on retry");
assert.deepEqual(recovered.composedFeedback.hexadAudit?.slots,playerAudit.slots);
assert.equal(recovered.composedFeedback.meaningText,completePlayer.meaningText);
assert.equal(recovered.composedFeedback.inviteText,completePlayer.inviteText);
assert(auditTrace.some(entry => JSON.stringify(entry).includes("MEANING_TEXT_UNVERIFIED_REWARD_REFERENCE")));
for (const [input, failed] of [[playerInput,withMissingSlot], [playerInput,badPlayer],
  [{...standard,experimentV2:resolveHexadCondition("ROULETTE",{...scores,FreeSpirit:28,Achiever:4,Socialiser:4},undefined,()=>0)},
    {meaningText:"現在のノードに1を足す考え方が役立ちます。",inviteText:"書き始め方を選んで確かめられます。",
      hexadAudit:{appliedTypes:["FreeSpirit"],rationale:"構造回帰",slots:{meaning:["FreeSpirit"],invite:["FreeSpirit"]}}}]] as const) {
  let frames = 0;
  await assert.rejects(() => generateFeedbackV2(input, async stage => ({
    output: stage === "support" ? plan : stage === "compose" ? fixtureCompose(common) : (++frames,failed),
    model:"scripted",responseId:"exhaustion",usage:null,
  })), /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
  assert.equal(frames,2);
}
const bfsCourse = "course-algorithm-breadth-first-search-v1";
const phase = "bfs-consolidation";
const practiceId = "practice-set:synthetic-practice";
const upcomingAchievement = {
  id:"ach-phase-bfs-implementation-clear",href:"/achievements?focus=ach-phase-bfs-implementation-clear",
  name:"最終ミッションクリア",facts:{achievement:{courseId:bfsCourse,phaseKey:"bfs-implementation",
    conditionUnitIds:[],acquired:false,conditionCode:"PHASE_COMPLETED/null",
    conditionText:"指定されたフェーズを完了（解法例を見たクリアは対象外）"}},
};
const pastAttempt = {number:1,confirmed:true,correct:false,answer:"エラーになる"};
const practiceInput: FeedbackV2Input = {...rewardlessPlayer,
  learning:{...base.learning as object,id:`phase-event:${bfsCourse}:${phase}`,unit:{id:bfsCourse},currentPhase:{id:phase},
    conceptSnapshot:{concepts:[{kind:"assessment",conceptId:"bfs:consolidation",evidence:[
      {phaseKey:phase,questionId:"missing-adjacency-b",attempts:[pastAttempt]},
    ]}]}},
  actions:[{id:24,label:"問題を解き直す",purpose:"過去の誤答を復習",condition:"利用可能",targetIds:[practiceId]}],
  targets:{24:[{id:practiceId,href:"/practice/synthetic-practice",name:"解き直しの問題集（2問）",learningContent:"初回で間違えた問題を確認"}],13:[upcomingAchievement]},
};
const practiceRows = availableFeedbackCandidates(practiceInput);
const practicePlan = {...plan,approvedCandidates:[{...plan.approvedCandidates[0],candidateId:practiceRows.find(c=>c.action.kind==="navigation" && c.action.actionId===24)!.candidateId}]};
const practiceCommon = {...common,praise:"コードの順番を確認できました。",strength:"図とコードの流れを対応づけて選べています。",meaningAnchor:"図とコードの流れを対応づけて選べています。",
  improvement:"隣の情報がない箇所をエラーと答えたので、空リストの扱いを確認しましょう。",
  improvementHeadline:"隣の情報がない場所の扱い",recommendations:[{...common.recommendations[0],candidateId:practicePlan.approvedCandidates[0].candidateId}]};
const noticesForPractice = (source:FeedbackV2Input) => feedbackActionNotices(source,{actionId:24,targetId:practiceId,capabilityId:null});
const exactNotice = noticesForPractice(practiceInput);
assert.equal(exactNotice.length,1);
assert(exactNotice[0].includes("別の最終ミッション") && exactNotice[0].includes("この問題集は実績の条件ではなく"));
assert(exactNotice[0].includes("解法例を見たクリアは対象外"));
for(const changes of [{acquired:true},{courseId:"unrelated"},{phaseKey:"bfs-check"},{conditionCode:"PHASE_NO_HINT_COMPLETE/null"},{conditionText:"要件不明"}]) {
  const invalid = {...upcomingAchievement,facts:{achievement:{...upcomingAchievement.facts.achievement,...changes}}};
  assert.deepEqual(noticesForPractice({...practiceInput,targets:{...practiceInput.targets,13:[invalid]}}),[]);
}
assert.deepEqual(noticesForPractice({...practiceInput,targets:{...practiceInput.targets,13:[]}}),[]);
const playerPrep = {meaningText:"コードを順に追えたことは、最終ミッションを条件どおり終えて得られる実績への準備です。",
  inviteText:"最終ミッションを条件どおり終えて得る実績に、解き直しで備えます。",hexadAudit:playerAudit};
const neutralPlayer = {...playerPrep,meaningText:"今回の手応えが次の確認につながります。",inviteText:"できたところを確かめられます。"};
const practiceFrame = async (source:FeedbackV2Input, raw:unknown, log:(entry:unknown)=>Promise<void> = async()=>{}) =>
  generateFeedbackV2(source,async stage=>({
    output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon) : raw,
    model:"scripted",responseId:"v36-reward-context",usage:null,
  }),log);
const practiceStandard = {...practiceInput,experimentV2:standard.experimentV2};
const [playerPracticeResult, standardPracticeResult] = await Promise.all([
  practiceFrame(practiceInput,playerPrep),
  practiceFrame(practiceStandard,{...neutralPlayer,hexadAudit:null}),
]);
assert.equal(playerPracticeResult.selection.actionId,24);
assert.equal(standardPracticeResult.selection.actionId,24);
assert.deepEqual(playerPracticeResult.composedFeedback.recommendations,standardPracticeResult.composedFeedback.recommendations);
assert.deepEqual(playerPracticeResult.actionNotices,exactNotice);
assert.deepEqual(standardPracticeResult.actionNotices,exactNotice);
const practiceFacts = stage2Input(practiceInput,validateStage1(practiceInput,practicePlan,practiceRows),practiceRows);
assert.deepEqual(practiceFacts.rewardContext.verifiedActionLinkedRewards,[]);
assert.equal(practiceFacts.rewardContext.verifiedContextReward?.rewardId,upcomingAchievement.id);
assert(!stage1Prompt(practiceInput,practiceRows).includes("verifiedContextReward"));
assert(!stage2Prompt(practiceFacts).includes("verifiedContextReward"));
const activeIssues:string[] = [];
const collectIssues = async(entry:unknown) => {
  const item = entry as {stage:string;issues?:string[]};
  if(item.stage==="frame-adaptation-incomplete" && item.issues) activeIssues.push(...item.issues);
};
await assert.rejects(()=>practiceFrame(practiceInput,neutralPlayer,collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_GENERIC_MOTIVE") && activeIssues.includes("INVITE_TEXT_GENERIC_MOTIVE"));
await assert.rejects(()=>practiceFrame({...practiceInput,targets:{...practiceInput.targets,13:[]}},playerPrep,collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,inviteText:"解き直しで実績を獲得できます。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("INVITE_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  inviteText:"実績「最終ミッションクリア」は問題集をクリアすると手に入ります。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
const rewardPrompts:string[] = [];
const finalPlayer = await generateFeedbackV2(practiceInput,async(stage,prompt)=>{
  if(stage==="frame") rewardPrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : rewardPrompts.length===1 ? {...playerPrep,inviteText:neutralPlayer.inviteText}
    : {...playerPrep,meaningText:"書き換えない欄です。"},model:"scripted",responseId:"v37-player-retry",usage:null};
});
assert.equal(finalPlayer.composedFeedback.meaningText,playerPrep.meaningText);
assert.equal(finalPlayer.composedFeedback.inviteText,playerPrep.inviteText);
assert(rewardPrompts[0].includes("必須ではない"));
assert(rewardPrompts[1].includes("INVITE_TEXT_GENERIC_MOTIVE"));
assert(rewardPrompts[1].includes(playerPrep.meaningText));
assert.equal(rewardPrompts[0].split("\n").at(-1),rewardPrompts[1].split("\n").at(-1));
const portablePlayer = {
  meaningText:"コードを図の順に追えたことで、次の探索にも持ち出せる確認の手順が一つ手元に残りました。",
  inviteText:"空リストになる場面を見分ける基準を、次にも持ち帰れます。",hexadAudit:playerAudit,
};
const noRewardPractice = {...practiceInput,targets:{...practiceInput.targets,13:[]}};
const [portableResult,noRewardStandard] = await Promise.all([
  practiceFrame(noRewardPractice,portablePlayer),
  practiceFrame({...noRewardPractice,experimentV2:standard.experimentV2},{...neutralPlayer,hexadAudit:null}),
]);
assert.equal(portableResult.selection.actionId,24);
assert.equal(portableResult.composedFeedback.inviteText,portablePlayer.inviteText);
assert.deepEqual(portableResult.composedFeedback.hexadAudit?.slots,playerAudit.slots);
assert.deepEqual(portableResult.selection,noRewardStandard.selection);
assert.deepEqual(portableResult.actionNotices,[]);
assert.deepEqual(noRewardStandard.actionNotices,[]);
await assert.rejects(()=>practiceFrame(practiceInput,portablePlayer,collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_PLAYER_CONTEXTUAL_ACQUISITION_REQUIRED"));
assert(activeIssues.includes("INVITE_PLAYER_CONTEXTUAL_ACQUISITION_REQUIRED"));
const knownNeutralPlayer = {...neutralPlayer,
  meaningText:"応用問題をやり切った経験が、次の課題にも進んでみようと思える手応えにつながります。",
  inviteText:"2つの処理を確かめて、次の実装への手応えに"};
const knownGenericIssues:string[] = [];
await assert.rejects(()=>practiceFrame(noRewardPractice,knownNeutralPlayer,async entry=>{
  const item=entry as {stage:string;issues?:string[]};
  if(item.stage==="frame-adaptation-incomplete" && item.issues) knownGenericIssues.push(...item.issues);
}),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert.deepEqual(knownGenericIssues,["MEANING_TEXT_GENERIC_MOTIVE","INVITE_TEXT_GENERIC_MOTIVE","MEANING_TEXT_GENERIC_MOTIVE","INVITE_TEXT_GENERIC_MOTIVE"]);
const retainedWithConfidence = "図とコードの順番を追う確認手順が一つ手元に残り、次に同じ流れを追う手応えになります。";
assert.equal((await practiceFrame(noRewardPractice,{...portablePlayer,meaningText:retainedWithConfidence})).composedFeedback.meaningText,retainedWithConfidence);
await assert.rejects(()=>practiceFrame(noRewardPractice,neutralPlayer,collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
await assert.rejects(()=>practiceFrame({...practiceInput,experimentV2:resolveHexadCondition("TOP_1",{...scores,Achiever:28},"Achiever")},
  {...neutralPlayer,hexadAudit:composed.hexadAudit},collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
const promptPayload = (source:FeedbackV2Input) => {
  const rows = availableFeedbackCandidates(source);
  return JSON.parse(framePrompt(stage2Input(source,validateStage1(source,practicePlan,rows),rows),practiceCommon).split("\n").at(-1)!);
};
const sharedFeatureKeys = ["commonFeedback","sharedActionNotices","approvedCandidates","activityFacts","rewardContext"];
const [standardPayload,playerPayload] = [promptPayload(practiceStandard),promptPayload(practiceInput)];
for(const key of sharedFeatureKeys) assert.deepEqual(standardPayload[key],playerPayload[key],`shared frame fact: ${key}`);
assert(framePrompt(stage2Input(soloCondition("Socialiser"),checked,candidates),common).includes("共通の話題"));
const socialOnPractice = {...practiceInput,experimentV2:resolveHexadCondition("TOP_1",{...scores,Socialiser:28},"Socialiser")};
const peerAudit = {appliedTypes:["Socialiser"],rationale:"構造回帰",slots:{meaning:["Socialiser"],invite:["Socialiser"]}};
const peerPerspective = {meaningText:"コードの順番を追えたことは、同じ単元を学ぶ人と話せる共通の足場になります。",
  inviteText:"空リストの扱いが、同じ単元を学ぶ仲間との共通の話題になります。",hexadAudit:peerAudit};
const soloPerspectives = {...peerPerspective,meaningText:"コードの流れを整理すると、別の見方も分かります。",
  inviteText:"空リストを別の着眼点から考えられます。"};
const hypotheticalPeer = {...peerPerspective,meaningText:"コードの順番が分かると、同じ図を見た別の人の見方と比べやすくなります。",
  inviteText:"空リストを見る別の人の着眼点と比べる基準になります。"};
const socialIssues:string[] = [];
await assert.rejects(()=>practiceFrame(socialOnPractice,soloPerspectives,async entry=>{
  const item = entry as {stage:string;issues?:string[]};
  if(item.stage==="frame-adaptation-incomplete" && item.issues) socialIssues.push(...item.issues);
}),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(socialIssues.includes("MEANING_SOCIALISER_SHARED_GROUND_REQUIRED"));
assert(socialIssues.includes("INVITE_SOCIALISER_SHARED_GROUND_REQUIRED"));
const hypotheticalIssues:string[] = [];
await assert.rejects(()=>practiceFrame(socialOnPractice,hypotheticalPeer,async entry=>{
  const item = entry as {stage:string;issues?:string[]};
  if(item.stage==="frame-adaptation-incomplete" && item.issues) hypotheticalIssues.push(...item.issues);
}),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(hypotheticalIssues.includes("MEANING_SOCIAL_OTHER_ASSERTED"));
assert(hypotheticalIssues.includes("INVITE_SOCIAL_OTHER_ASSERTED"));
const truePeerResult = await practiceFrame(socialOnPractice,peerPerspective);
assert.equal(truePeerResult.composedFeedback.inviteText,peerPerspective.inviteText);
const shortInvitePrompts:string[] = [];
const lengthAchiever = {...practiceInput,experimentV2:resolveHexadCondition("TOP_1",{...scores,Achiever:28},"Achiever")};
const concreteAchiever = {
  meaningText:"コードを図の順に追い、次に走る処理を判断できたことが一つの到達点です。",
  inviteText:"隣接情報が未登録でも、処理の流れを追えるか確かめましょう。",
  hexadAudit:composed.hexadAudit,
};
const shorterAchiever = await generateFeedbackV2(lengthAchiever,async(stage,prompt)=>{
  if(stage==="frame") shortInvitePrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : shortInvitePrompts.length===1 ? {...concreteAchiever,inviteText:"あ".repeat(41)}
    : {...concreteAchiever,meaningText:"先の文を勝手に書き直したという想定です。"},model:"scripted",responseId:"v40-short-retry",usage:null};
});
assert.equal(shorterAchiever.composedFeedback.meaningText,concreteAchiever.meaningText);
assert.equal(shorterAchiever.composedFeedback.inviteText,concreteAchiever.inviteText);
assert(shortInvitePrompts[1].includes("INVITE_TEXT_OVER_40_CHARS"));
assert(shortInvitePrompts[1].includes("24〜32字を目安"));
assert(shortInvitePrompts[1].includes("一つの具体的な価値だけ"));
assert.equal(shortInvitePrompts[0].split("\n").at(-1),shortInvitePrompts[1].split("\n").at(-1));
assert(portableResult.adaptationLimits.includes("PLAYER_NO_VERIFIED_REWARD_CONTEXT"));
assert(!playerPracticeResult.adaptationLimits.includes("PLAYER_NO_VERIFIED_REWARD_CONTEXT"));
const longerInvite = "最終ミッションを解法例なしで完了したときに得られる実績に備え、隣接情報が未登録でも処理を続けられる条件を解き直しで確認できます。";
assert([...longerInvite].length > 40 && [...longerInvite].length <= 80);
const longerPlayer = {...playerPrep,inviteText:longerInvite};
const capStages:string[][] = [];
const capPrompts:string[][] = [];
const capFramed = async(source:FeedbackV2Input,raw:unknown,cap:40|80) => {
  const stages:string[] = [];
  const prompts:string[] = [];
  capStages.push(stages);capPrompts.push(prompts);
  return generateFeedbackV2(source,async(stage,prompt)=>{
    stages.push(stage);prompts.push(prompt);
    return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon) : raw,
      model:"scripted",responseId:"v42-cap-comparison",usage:null};
  },undefined,undefined,undefined,{inviteMaxChars:cap});
};
const actual40 = await capFramed(practiceInput,playerPrep,40);
const actual80 = await capFramed(practiceInput,longerPlayer,80);
const control40 = await capFramed(practiceStandard,{...playerPrep,hexadAudit:null},40);
const control80 = await capFramed(practiceStandard,{...longerPlayer,hexadAudit:null},80);
for(const result of [actual80,control40,control80]) {
  assert.deepEqual(result.selection,actual40.selection);
  assert.deepEqual(result.actionNotices,actual40.actionNotices);
  assert.deepEqual(result.composedFeedback.recommendations,actual40.composedFeedback.recommendations);
  assert.equal(result.composedFeedback.strength,actual40.composedFeedback.strength);
}
assert.equal(actual80.composedFeedback.inviteText,longerInvite);
assert.equal(control80.composedFeedback.inviteText,longerInvite);
assert(capStages.every(x=>x.join(",")==="support,compose,frame"));
assert(capPrompts.every(x=>x[0]===capPrompts[0][0] && x[1]===capPrompts[0][1]));
for (const [i,cap] of [40,80,40,80].entries()) {
  assert(capPrompts[i][2].includes(`上限${cap}字`));
  assert(!capPrompts[i][2].includes(`inviteText、${cap===40?80:40}字以内`));
  assert.equal(capPrompts[i][2].includes("誘いは、別ミッションで何を得られるかを短く伝える"),i<2);
}
assert.equal(capPrompts[0][2].split("\n").at(-1),capPrompts[1][2].split("\n").at(-1));
assert.throws(()=>validateStage2(practiceFacts,actual80.composedFeedback,40),/INVITE_TEXT_OVER_40_CHARS/);
assert.doesNotThrow(()=>validateStage2(practiceFacts,actual80.composedFeedback,80));
assert.throws(()=>validateStage2(practiceFacts,{...actual80.composedFeedback,inviteText:"あ".repeat(81)},80),/INVITE_TEXT_OVER_80_CHARS/);
assert.throws(()=>validateStage2(practiceFacts,{...actual80.composedFeedback,meaningText:"あ".repeat(81)},40),/MEANING_TEXT_OVER_80_CHARS/);
assert.doesNotThrow(()=>validateStage2(practiceFacts,{...actual80.composedFeedback,inviteText:"あ".repeat(80)},80));
const standard80Repair = await capFramed(practiceStandard,{...longerPlayer,inviteText:"あ".repeat(81),hexadAudit:null},80);
assert(standard80Repair.adaptationLimits.includes("INVITE_TEXT_OVER_80_CHARS"));
assert(!standard80Repair.adaptationLimits.includes("INVITE_TEXT_OVER_40_CHARS"));
assert.equal(standard80Repair.composedFeedback.meaningText,longerPlayer.meaningText);
// Reproduce the v50 DFS symptom: a reason can start with a past diagnosis,
// but the overlength STANDARD invite must remain about the next action.
const pastReason = "「unreachable-z」ではZを訪問順の最後に含めると回答しました。";
const diagnosedCommon = {...practiceCommon, recommendations:[{
  ...practiceCommon.recommendations[0],reasonText:pastReason,
}]};
const standardRepairStages:string[] = [];
const repairedStandardInvite = await generateFeedbackV2(practiceStandard,async stage => {
  standardRepairStages.push(stage);
  return {output:stage === "support" ? practicePlan : stage === "compose" ? fixtureCompose(diagnosedCommon)
    : {...playerPrep,inviteText:"あ".repeat(41),hexadAudit:null}, model:"scripted",responseId:stage,usage:null};
});
assert.deepEqual(standardRepairStages,["support","compose","frame"]);
assert.equal(repairedStandardInvite.composedFeedback.recommendations[0].reasonText,pastReason);
assert.equal(repairedStandardInvite.composedFeedback.meaningText,playerPrep.meaningText);
assert.equal(repairedStandardInvite.composedFeedback.inviteText,"次の取り組みで、今回の考え方が使えるか確かめられます。");
assert(repairedStandardInvite.adaptationLimits.includes("INVITE_TEXT_OVER_40_CHARS"));

await assert.rejects(()=>capFramed(practiceInput,{...longerPlayer,inviteText:"この解き直しで最終ミッションの実績の条件の一部を満たせます。"},80),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
const standardFalseCredit = await capFramed(practiceStandard,{...longerPlayer,
  inviteText:"この練習で実績の進捗が増えます。",hexadAudit:null},80);
assert(standardFalseCredit.adaptationLimits.includes("INVITE_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
const corrected80Prompts:string[] = [];
const corrected80 = await generateFeedbackV2(practiceInput,async(stage,prompt)=>{
  if(stage==="frame") corrected80Prompts.push(prompt);
  return {output:stage==="support"?practicePlan:stage==="compose"?fixtureCompose(practiceCommon)
    :corrected80Prompts.length===1?{...longerPlayer,inviteText:"あ".repeat(81)}
    :{...longerPlayer,meaningText:"前の文を書き換えない想定です。"},
    model:"scripted",responseId:"v42-invite-80-repair",usage:null};
},undefined,undefined,undefined,{inviteMaxChars:80});
assert.equal(corrected80.composedFeedback.meaningText,longerPlayer.meaningText);
assert.equal(corrected80.composedFeedback.inviteText,longerInvite);
assert(corrected80Prompts[1].includes("INVITE_TEXT_OVER_80_CHARS"));
assert(corrected80Prompts[1].includes("45〜65字を目安"));
const lessonPrepOnly = "解き直しで距離代入の規則を手元に残せば、「自分で実装」に向けた判断の準備になります。";
const contextRetryPrompts:string[] = [];
const contextualPlayer = await generateFeedbackV2(practiceInput,async(stage,prompt)=>{
  if(stage==="frame") contextRetryPrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : contextRetryPrompts.length===1 ? {...longerPlayer,inviteText:lessonPrepOnly}
    : {...longerPlayer,meaningText:"先に合格した意味づけを維持する想定です。"},
    model:"scripted",responseId:"v43-contextual-reward-goal",usage:null};
},undefined,undefined,undefined,{inviteMaxChars:80});
assert.equal(contextualPlayer.composedFeedback.meaningText,longerPlayer.meaningText);
assert.equal(contextualPlayer.composedFeedback.inviteText,longerPlayer.inviteText);
assert.equal(contextRetryPrompts.length,2);
assert(contextRetryPrompts[1].includes("INVITE_PLAYER_CONTEXTUAL_ACQUISITION_REQUIRED"));
assert(contextRetryPrompts[1].includes("最終ミッションクリア"));
assert.equal(contextRetryPrompts[0].split("\n").at(-1),contextRetryPrompts[1].split("\n").at(-1));
const contextualWithoutTitle = await capFramed(practiceInput,{
  ...playerPrep,inviteText:"解法例なしで最終ミッションを終えて得る達成の証に、復習で備えます。"},40);
assert.equal(contextualWithoutTitle.composedFeedback.inviteText,"解法例なしで最終ミッションを終えて得る達成の証に、復習で備えます。");
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  inviteText:"最終ミッションの実績を目指し、迷った処理を復習できます。"},collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("INVITE_PLAYER_CONTEXTUAL_ACQUISITION_REQUIRED"));
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  meaningText:"コードを順に追う練習で備えて、条件どおり最終ミッションを終えた実績を獲得しました。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_CONTEXT_REWARD_ALREADY_AWARDED"));
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  inviteText:"実績「最終ミッションクリア」は解き直しで得る報酬です。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  inviteText:"解法例を見ても最終ミッションで得る実績に備えます。"},collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("INVITE_TEXT_CONTEXT_REWARD_CONDITION_CONTRADICTION"));
for (const shortForm of [
  "実績を獲得できる最終ミッションに備え、間違えた2問を解き直しましょう。",
  "条件達成で実績が得られる最終ミッションに備え、誤答を確認しましょう。",
]) {
  assert([...shortForm].length<=40);
  const shortResult = await capFramed(practiceInput,{...playerPrep,inviteText:shortForm},40);
  assert.equal(shortResult.composedFeedback.inviteText,shortForm);
}
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  meaningText:"条件どおりに最終ミッションを完了する準備として、解き直しの特典がもらえます。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
await assert.rejects(()=>practiceFrame(practiceInput,{...playerPrep,
  inviteText:"必ず実績を獲得できる最終ミッションに備え、誤答を確認しましょう。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("INVITE_TEXT_REWARD_GUARANTEE"));
for (const alias of ["クリアの証","達成の証","特典","ご褒美"]) {
  const badAlias = `条件どおりに最終ミッションを終える準備として、解き直しで${alias}がもらえます。`;
  await assert.rejects(()=>capFramed(practiceInput,{...playerPrep,inviteText:badAlias},80),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
  const standardAlias = await capFramed(practiceStandard,{...playerPrep,inviteText:badAlias,hexadAudit:null},80);
  assert(standardAlias.adaptationLimits.includes("INVITE_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
  assert.notEqual(standardAlias.composedFeedback.inviteText,badAlias);
}
const reversePracticeReceipt = "実績「最終ミッションクリア」は解き直しで得る報酬です。";
const standardReverseReceipt = await capFramed(practiceStandard,{...playerPrep,inviteText:reversePracticeReceipt,hexadAudit:null},40);
assert(standardReverseReceipt.adaptationLimits.includes("INVITE_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
const ordinaryStandardInvite = "クリアしなくても、解き直しで考え方を確認できます。";
const ordinaryStandard = await capFramed(practiceStandard,{...playerPrep,inviteText:ordinaryStandardInvite,hexadAudit:null},40);
assert.equal(ordinaryStandard.composedFeedback.inviteText,ordinaryStandardInvite);
for (const shortInvite of [
  "最終ミッションをクリアした先に、獲得できる実績があります。",
  "最終ミッションで手にできる実績があります。",
  "クリアで実績が付く最終ミッションに備え、2問で処理を見直せます。",
  "条件を満たすと実績が付く最終ミッションに備え、誤答を見直せます。",
  "最終ミッションの達成報酬に備え、2問で誤答を見直せます。",
]) {
  assert([...shortInvite].length<=40);
  const accepted = await capFramed(practiceInput,{...playerPrep,inviteText:shortInvite},40);
  assert.equal(accepted.composedFeedback.inviteText,shortInvite);
}
const retrospective = "コードを順に並べられたことは、条件を満たせば実績が付く最終ミッションへの準備になります。";
const acceptedMeaning = await capFramed(practiceInput,{...playerPrep,meaningText:retrospective},40);
assert.equal(acceptedMeaning.composedFeedback.meaningText,retrospective);
const observedRetrospective = "処理の順と距離0の結果を選べたことは、『自分で実装』を終えて『最終ミッションクリア』を得るための準備にもなります。";
const observedMeaningAccepted = await capFramed(practiceInput,{...playerPrep,meaningText:observedRetrospective},40);
assert.equal(observedMeaningAccepted.composedFeedback.meaningText,observedRetrospective);
const observedWrongGoal = "処理の順番と距離0の結果を確かめたことは、別の最終ミッションで『最終ミッションクリア』を目指す準備にもなります。";
await assert.rejects(()=>capFramed(practiceInput,{...playerPrep,meaningText:observedWrongGoal},40),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
const laterGoalOnly = "処理の順序と距離0の結果を確かめたことが、『自分で実装』を終えて最終ミッションの実績を目指す準備になります。";
const acceptedLiveInvite = "『自分で実装』を完了すると、最終ミッションの実績を獲得できます。";
const meaningRepairPrompts:string[] = [];
const rewrittenMeaning = await generateFeedbackV2(practiceInput,async(stage,prompt)=>{
  if(stage==="frame") meaningRepairPrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : meaningRepairPrompts.length===1 ? {...playerPrep,meaningText:laterGoalOnly,inviteText:acceptedLiveInvite}
    : {...playerPrep,meaningText:observedRetrospective,inviteText:"維持すべき誘いを上書きしたという想定です。"},
    model:"scripted",responseId:"v46-slot-specific-repair",usage:null};
});
assert.equal(rewrittenMeaning.composedFeedback.meaningText,observedRetrospective);
assert.equal(rewrittenMeaning.composedFeedback.inviteText,acceptedLiveInvite);
assert.equal(meaningRepairPrompts.length,2);
assert(meaningRepairPrompts[1].includes("MEANING_PLAYER_CONTEXTUAL_ACQUISITION_REQUIRED"));
assert(meaningRepairPrompts[1].includes("意味づけの修正"));
assert(meaningRepairPrompts[1].includes("実績が手に入る『自分で実装』への準備"));
assert(!meaningRepairPrompts[1].includes("誘いの修正"));
assert(meaningRepairPrompts[1].includes(acceptedLiveInvite));
assert.equal(meaningRepairPrompts[0].split("\n").at(-1),meaningRepairPrompts[1].split("\n").at(-1));
assert(meaningRepairPrompts[0].split("\n").at(-2)?.startsWith("出力直前のPlayer確認"));
assert(!capPrompts[2][2].includes("出力直前のPlayer確認"));
const unsupportedPracticeAward = "最終ミッションの達成報酬に備えますが、解き直しだけで実績が付きます。";
await assert.rejects(()=>capFramed(practiceInput,{...playerPrep,inviteText:unsupportedPracticeAward},80),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
const falseOwnAward = await capFramed(practiceStandard,{...playerPrep,inviteText:unsupportedPracticeAward,hexadAudit:null},80);
assert(falseOwnAward.adaptationLimits.includes("INVITE_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"));
assert(!capPrompts[0][2].includes("Playerで残すのは"));
for (const [falseClaim,reason] of [
  ["最終ミッションの達成報酬に備え、2問を解けば実績が付きます。","MEANING_TEXT_CONTEXT_REWARD_NOT_PRACTICE_REWARD"],
  ["実績が得られる最終ミッションに備えた結果、もう実績が付きました。","MEANING_TEXT_CONTEXT_REWARD_ALREADY_AWARDED"],
]) {
  const negativeAlias = await capFramed(practiceStandard,{...playerPrep,meaningText:falseClaim,hexadAudit:null},80);
  assert(negativeAlias.adaptationLimits.includes(reason));
  assert.notEqual(negativeAlias.composedFeedback.meaningText,falseClaim);
}
for (const falseDenial of [
  "最終ミッションをクリアすると実績が得られない。",
  "最終ミッションでは実績が付かない。",
  "最終ミッションで得られる実績はありません。",
  "『自分で実装』では実績を獲得できません。",
]) {
  await assert.rejects(()=>capFramed(practiceInput,{...playerPrep,inviteText:falseDenial},40),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
  const neutralDenial = await capFramed(practiceStandard,{...playerPrep,inviteText:falseDenial,hexadAudit:null},40);
  assert(neutralDenial.adaptationLimits.includes("INVITE_TEXT_CONTEXT_REWARD_CONDITION_CONTRADICTION"));
}
const truePracticeDenial = "この問題集では実績が得られません。";
const allowedDenial = await capFramed(practiceStandard,{...playerPrep,inviteText:truePracticeDenial,hexadAudit:null},40);
assert.equal(allowedDenial.composedFeedback.inviteText,truePracticeDenial);
const learnedSpecific = {...portablePlayer,
  meaningText:"図とコードを対応づけて選べたことで、処理の流れを追う具体的な判断基準を得ました。",
  inviteText:"隣接情報が未登録のときの判断基準を、解き直しで確かめられます。",
};
const learnedNoAward = await practiceFrame(noRewardPractice,learnedSpecific);
assert.equal(learnedNoAward.composedFeedback.meaningText,learnedSpecific.meaningText);
assert(learnedNoAward.adaptationLimits.includes("PLAYER_NO_VERIFIED_REWARD_CONTEXT"));
assert.deepEqual(learnedNoAward.actionNotices,[]);
await assert.rejects(()=>practiceFrame(noRewardPractice,{...learnedSpecific,
  meaningText:"隣の情報がないときの処理を理解できたことで、判断基準を得ました。"},collectIssues),
  /HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_UNRESOLVED_TOPIC_ASSERTED_AS_LEARNED"));
const directPlayer = {...linkedRewardInput,experimentV2:playerCondition};
const directRows = availableFeedbackCandidates(directPlayer);
const direct = directRows.find(c=>c.action.kind==="navigation" && c.action.actionId===23)!;
const directPlan = {...plan,supportPlan:{...plan.supportPlan,improvementTarget:null,evidenceIds:[],uncertainty:[]},
  approvedCandidates:[{...plan.approvedCandidates[0],candidateId:direct.candidateId,evidenceIds:[]}]};
const directFacts = stage2Input(directPlayer,validateStage1(directPlayer,directPlan,directRows),directRows);
const directCommon = {...common,improvement:null,improvementHeadline:null,
  recommendations:[{...common.recommendations[0],candidateId:direct.candidateId}]};
const nextPhasePrompt=framePrompt(directFacts,directCommon);
assert(nextPhasePrompt.includes("推薦が次のフェーズなら、条件を満たして完了したときだけ獲得できる"));
assert(nextPhasePrompt.includes("実績を得るための準備"));
assert(nextPhasePrompt.includes("解法例を見ずに実装をクリアすれば、実績を獲得できます"));
assert(!nextPhasePrompt.includes("自然につながるなら"));
assert(!nextPhasePrompt.includes("知識を得たと書けるのは"));
assert.equal(directFacts.rewardContext.verifiedActionLinkedRewards[0].rewardName,"実装達成");
assert.equal(directFacts.rewardContext.verifiedContextReward,undefined);
const directComposed={...directCommon,meaningText:"比較の判断は、実装を終えて実績を得るための準備です。",
  inviteText:"解法例を見ずに実装をクリアすれば、実績を獲得できます。",hexadAudit:playerAudit};
assert.doesNotThrow(()=>validateStage2(directFacts,directComposed));
assert.throws(()=>validateStage2(directFacts,{...directComposed,inviteText:"次のフェーズを開くだけで実績が手に入ります。"}),/INVITE_TEXT_REWARD_GUARANTEE/);
const directPrep = {...directComposed,meaningText:"比較結果と残す範囲を対応づけて判断できたことは、条件を満たして実績を得るための準備になります。"};
const initDirect = {...directPrep,meaningText:"比べる順番が分かったことは、次の実装への準備です。",inviteText:"家でも同じ判断を思い出せます。"};
for (const observed of ["距離を記録してからキューに加える順に並べられた","処理を順に組み立てられた"]) {
  const naturalDirect = {...directPrep,
    meaningText:`${observed}ことは、条件を満たせば実績を獲得できる最終ミッションへの準備です。`};
  const output = await generateFeedbackV2(directPlayer,async stage=>({
    output:stage==="support" ? directPlan : stage==="compose" ? fixtureCompose(directCommon) : naturalDirect,
    model:"scripted",responseId:"v50-observed-order",usage:null,
  }));
  assert.equal(output.composedFeedback.meaningText,naturalDirect.meaningText);
}
const directAttempts:string[] = [];
const directRuntime = await generateFeedbackV2(directPlayer,async(stage,prompt)=>{
  if(stage==="frame") directAttempts.push(prompt);
  return {output:stage==="support" ? directPlan : stage==="compose" ? fixtureCompose(directCommon) :
      directAttempts.length===1 ? initDirect : directPrep,
    model:"scripted",responseId:"v50-direct-acquisition",usage:null};
});
assert.equal(directAttempts.length,2);
assert(directAttempts[1].includes("MEANING_PLAYER_DIRECT_PHASE_PREPARATION_REQUIRED"));
assert(directAttempts[1].includes("条件を満たせば実績を獲得できる最終ミッションへの準備です"));
assert(directAttempts[1].includes("INVITE_PLAYER_DIRECT_PHASE_ACQUISITION_REQUIRED"));
assert.equal(directRuntime.composedFeedback.meaningText,directPrep.meaningText);
assert.equal(directRuntime.composedFeedback.inviteText,directPrep.inviteText);
assert.deepEqual(directRuntime.actionNotices,feedbackActionNotices(linkedRewardInput,chosenNext));
assert.equal(directRuntime.selection.actionId,23);
assert.equal(directRuntime.selection.targetId,targetPhase);
for(const falseDirect of [
  {...directPrep,meaningText:"距離を記録してからキューに加える順序は、条件を満たして実績『最終ミッションクリア』を得るための準備になります。"},
  {...directPrep,meaningText:"比較の判断で、解法例を見ずに実装を完了する準備ができました。"},
  {...directPrep,meaningText:"条件を満たして実績を得るための準備になります。"},
  {...directPrep,inviteText:"フェーズを完了すると、必ず実績を獲得できます。"},
  {...directPrep,inviteText:"解法例を見ても、クリアすれば実績を獲得できます。"},
  {...directPrep,inviteText:"2問の解き直しで条件を満たせば実績を獲得できます。"},
  {...directPrep,inviteText:"条件どおりに進むだけで実績を獲得できます。"},
  {...directPrep,inviteText:"条件を満たすと、移動しただけで実績が得られます。"},
  {...directPrep,inviteText:"解法例を参考にしても、条件を満たせば実績を獲得できます。"},
  {...directPrep,meaningText:"比較を確認できて実績は獲得済みと分かり、条件を満たすと実績が得られる準備です。"},
  {...directPrep,inviteText:"条件を満たすと解き直しだけで、実績が得られます。"},
  {...directPrep,inviteText:"条件を満たして問題集を解き終えれば実績が得られます。"},
  {...directPrep,inviteText:"ノーヒントで条件を満たせば、実績を獲得できます。"},

]) {
  await assert.rejects(()=>generateFeedbackV2(directPlayer,async stage=>({
    output:stage==="support"?directPlan:stage==="compose"?fixtureCompose(directCommon):falseDirect,
    model:"scripted",responseId:"v50-unqualified-result",usage:null,
  })),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
}
const standardDirect = {...directPlayer,experimentV2:standard.experimentV2};
const standardsRuntime = await generateFeedbackV2(standardDirect,async stage=>({
  output:stage==="support"?directPlan:stage==="compose"?fixtureCompose(directCommon):{...initDirect,hexadAudit:null},
  model:"scripted",responseId:"v50-unchanged-standard",usage:null,
}));
assert.deepEqual(standardsRuntime.selection,directRuntime.selection);
assert.deepEqual(standardsRuntime.actionNotices,directRuntime.actionNotices);
assert.equal(standardsRuntime.composedFeedback.inviteText,initDirect.inviteText);
const noRewardFacts = stage2Input(noRewardPractice,validateStage1(noRewardPractice,practicePlan,availableFeedbackCandidates(noRewardPractice)),
  availableFeedbackCandidates(noRewardPractice));
const noRewardFramePrompt = framePrompt(noRewardFacts,practiceCommon);
assert(noRewardFramePrompt.includes("共通で確認できるアプリ内報酬がない場合、報酬や獲得物を作らない"));
assert(noRewardFramePrompt.includes("知識を得たと書けるのは、称賛・強みが示す観測済み"));
assert(noRewardFramePrompt.includes("学習で得る知識はカードや実績ではない"));
assert(noRewardFramePrompt.includes("正答が一度だけなら、その選択で何を見分けたかまで"));
assert(!noRewardFramePrompt.includes("具体的な報酬を目指す価値を優先"));
const philInput = {...practiceInput,experimentV2:resolveHexadCondition("TOP_1",{...scores,Philanthropist:28},"Philanthropist")};
const philAudit = {appliedTypes:["Philanthropist"],rationale:"構造回帰",slots:{meaning:["Philanthropist"],invite:["Philanthropist"]}};
const goodPhil = {meaningText:"コードの流れを順に追う視点を、人に伝えられる形で持てています。",
  inviteText:"空リストの扱いを、人に説明できる形に整えられます。",hexadAudit:philAudit};
const badPhil = {...goodPhil,meaningText:"隣の情報がないときの処理まで整理できたので、人に伝えられる形になっています。"};
await assert.rejects(()=>practiceFrame(philInput,badPhil,collectIssues),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_UNRESOLVED_TOPIC_ASSERTED_AS_LEARNED"));
assert.equal((await practiceFrame(philInput,goodPhil)).composedFeedback.inviteText,goodPhil.inviteText);
const relativeBeneficiary = "確認したコードの順番を、二度呼ばないための見方として人に伝えられます。";
assert.equal((await practiceFrame(philInput,{...goodPhil,meaningText:relativeBeneficiary})).composedFeedback.meaningText,relativeBeneficiary);
const validAdjacentMeaning = "コードの流れを整理できた視点を、隣の情報がない処理の見直し方として人に伝えられます。";
assert.equal((await practiceFrame(philInput,{...goodPhil,meaningText:validAdjacentMeaning})).composedFeedback.meaningText,validAdjacentMeaning);
const genericPhilInvite = "隣がないときの進み方が、同じ疑問を解く手がかりになります。";
const philRetryPrompts:string[] = [];
const retriedPhil = await generateFeedbackV2(philInput,async(stage,prompt)=>{
  if(stage==="frame") philRetryPrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : philRetryPrompts.length===1 ? {...goodPhil,inviteText:genericPhilInvite}
    : {...goodPhil,meaningText:"処理で迷う人が、別の資料を読む助けになります。"},
    model:"scripted",responseId:"v38-phil-retry",usage:null};
});
assert.equal(retriedPhil.composedFeedback.meaningText,goodPhil.meaningText);
assert.equal(retriedPhil.composedFeedback.inviteText,goodPhil.inviteText);
assert.equal(philRetryPrompts.length,2);
assert(philRetryPrompts[1].includes("INVITE_PHILANTHROPIST_SHAREABLE_REQUIRED"));
assert(!philRetryPrompts[1].includes("MEANING_PHILANTHROPIST_SHAREABLE_REQUIRED"));
assert.equal(philRetryPrompts[0].split("\n").at(-1),philRetryPrompts[1].split("\n").at(-1));
const longPhilPrompts:string[] = [];
const lengthFixedPhil = await generateFeedbackV2(philInput,async(stage,prompt)=>{
  if(stage==="frame") longPhilPrompts.push(prompt);
  return {output:stage==="support" ? practicePlan : stage==="compose" ? fixtureCompose(practiceCommon)
    : longPhilPrompts.length===1 ? {...goodPhil,inviteText:goodPhil.inviteText.repeat(2)}
    : {...goodPhil,meaningText:"別の人を助ける文に書き直してしまった想定です。"},
    model:"scripted",responseId:"v41-phil-length",usage:null};
});
assert.equal(lengthFixedPhil.composedFeedback.meaningText,goodPhil.meaningText);
assert.equal(lengthFixedPhil.composedFeedback.inviteText,goodPhil.inviteText);
assert(longPhilPrompts[1].includes("INVITE_TEXT_OVER_40_CHARS"));
assert(longPhilPrompts[1].includes("人に伝えられる判断を一つに絞"));
assert(longPhilPrompts[1].includes("受け手を書き足さない"));
assert.equal(longPhilPrompts[0].split("\n").at(-1),longPhilPrompts[1].split("\n").at(-1));

const dfsDirection = "逆順でスタックに加える行がどこか、自分の着眼点から見つけられます。";
const directionSource = {...practiceInput,experimentV2:resolveHexadCondition("TOP_1",{...scores,FreeSpirit:28},"FreeSpirit")};
const directionAudit = {appliedTypes:["FreeSpirit"],rationale:"構造回帰",slots:{meaning:["FreeSpirit"],invite:["FreeSpirit"]}};
const directionFrame = {meaningText:"逆順で追加する行に、自分で注目する手がかりができました。",inviteText:dfsDirection,hexadAudit:directionAudit};
const directionPlan = {...practicePlan,approvedCandidates:[{...practicePlan.approvedCandidates[0],
  expectedPractice:"図の役割に着目して逆順の処理を確認する"}]};
const directionAttempt = (source:FeedbackV2Input, fixedCommon:typeof common, data:unknown, log=collectIssues) =>
  generateFeedbackV2(source,async stage=>({output:stage==="support" ? directionPlan : stage==="compose" ? fixtureCompose(fixedCommon) : data,
    model:"scripted",responseId:"v41-direction-disclosure",usage:null}),log);
await assert.rejects(()=>directionAttempt(directionSource,practiceCommon,directionFrame),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_UNDISCLOSED_DIRECTION_DETAIL") && activeIssues.includes("INVITE_UNDISCLOSED_DIRECTION_DETAIL"));
const unframedDirection = await directionAttempt(practiceStandard,practiceCommon,{...directionFrame,hexadAudit:null});
assert(!unframedDirection.composedFeedback.meaningText.includes("逆順"));
assert(!unframedDirection.composedFeedback.inviteText.includes("逆順"));
const disclosedDirection = {...practiceCommon,strength:"隣を逆順でスタックに入れることを確認しました。",meaningAnchor:"隣を逆順でスタックに入れることを確認しました。"};
const allowedDirection = await directionAttempt(directionSource,disclosedDirection,directionFrame);
assert.equal(allowedDirection.composedFeedback.inviteText,dfsDirection);
const dfsP5Common = {...practiceCommon,
  strength:"pop()で取り出し、visitedで重複を防ぐ流れを選べています。",
  meaningAnchor:"pop()で取り出し、visitedで重複を防ぐ流れを選べています。",
  improvementHeadline:"逆順に積む理由",
  improvement:"逆順に積む理由は、まだ説明できていません。",
};
const socialDirectionSource = {...directionSource,experimentV2:resolveHexadCondition("TOP_1",{...scores,Socialiser:28},"Socialiser")};
const socialDirectionAudit = {appliedTypes:["Socialiser"],rationale:"構造回帰",slots:{meaning:["Socialiser"],invite:["Socialiser"]}};
const dfsP5Frame = {meaningText:"逆順に積む理由まで言葉にできたことは、同じ単元を学ぶ人と話せる共通の話題になります。",
  inviteText:"逆順の理由が、同じ単元を学ぶ仲間との共通の話題になります。",hexadAudit:socialDirectionAudit};
const prospectiveOnly = await directionAttempt(socialDirectionSource,dfsP5Common,{...dfsP5Frame,
  meaningText:"重複を防ぐ流れを選べたことが、同じ単元を学ぶ人と話せる共通の話題になります。"});
assert.equal(prospectiveOnly.composedFeedback.inviteText,dfsP5Frame.inviteText);
assert(!("meaningAnchor" in prospectiveOnly.composedFeedback));
const directionIssuesBeforeDfsP5 = activeIssues.length;
await assert.rejects(()=>directionAttempt(socialDirectionSource,dfsP5Common,dfsP5Frame),/HEXAD_FRAMING_ATTEMPTS_EXHAUSTED/);
assert(activeIssues.includes("MEANING_TEXT_UNRESOLVED_TOPIC_ASSERTED_AS_LEARNED"));
assert(!activeIssues.slice(directionIssuesBeforeDfsP5).includes("INVITE_UNDISCLOSED_DIRECTION_DETAIL"));
// Real-shape contrast: a wrong multiple-choice observation is preserved,
// while the learner later independently explains why unreachable Z is absent.
const dfsCourse = "course-algorithm-depth-first-search-v1";
const dfsP6Phase = "dfs-consolidation";
const correctionId = "explanation:synthetic-unreachable-z";
const correctedDfsSource = {...socialDirectionSource, learning:{
  ...socialDirectionSource.learning as object,id:`phase-event:${dfsCourse}:${dfsP6Phase}`,
  unit:{id:dfsCourse},currentPhase:{id:dfsP6Phase},
  conceptSnapshot:{concepts:[{kind:"assessment",conceptId:"dfs:consolidation",evidence:[
    {phaseKey:dfsP6Phase,questionId:"unreachable-z",attempts:[{...pastAttempt,answer:"Zも探索に含まれる"}]},
  ]}]},
  explanations:{entries:[{status:"ANSWERED",sourceId:correctionId,promptId:"unreachable-z-explanation",
    keyPoints:["始点からZに到達できない"],answer:"Zは始点側からたどれる辺がないので、スタックに追加されません。"}]},
}};
const correctedDfsPlan = {...directionPlan,supportPlan:{...directionPlan.supportPlan,evidenceIds:[correctionId],
  explanationJudgements:[{promptId:"unreachable-z-explanation",keyPointIndex:0,judgement:"covered"}]}};
const dfsP6Corrected = {...dfsP5Common,
  strength:"あとから、始点からZに届かずスタックに追加されない理由を説明できました。",
  meaningAnchor:"あとから、始点からZに届かずスタックに追加されない理由を説明できました。",
  improvement:"新しい入力への対応は未確認です。",improvementHeadline:"新しい入力への対応"};
const correctionStages:string[] = [];
const withCorrection = await generateFeedbackV2(correctedDfsSource,async (stage,prompt)=>{
  correctionStages.push(stage);
  if (stage === "compose") assert(prompt.includes("Zも探索に含まれる") && prompt.includes("たどれる辺がない"));
  const output = stage === "support" ? correctedDfsPlan : stage === "compose" ? fixtureCompose(dfsP6Corrected) : {
    ...dfsP5Frame, meaningText:"Zが追加されない理由をあとから説明できたことは、同じ単元を学ぶ人と話せる共通の話題になります。",
    inviteText:"同じ手順が、同じ単元を学ぶ仲間との共通の話題になります。",
  };
  return { output, model:"scripted", responseId:stage, usage:null };
});
assert.deepEqual(correctionStages,["support","compose","frame"]);
assert(withCorrection.composedFeedback.meaningText.includes("あとから説明できた"));
const separated = JSON.parse(framePrompt(input,dfsP5Common).split("\n").at(-1)!);
assert.equal(separated.meaningEvidence.observedPositiveFact,dfsP5Common.strength);
assert.doesNotThrow(()=>prepareFrozenCommonReplay({...dfsP5Common,meaningAnchor:dfsP5Common.strength.replace("pop()", "ｐｏｐ（） ").replace(/。$/u,".")}));
assert.doesNotThrow(()=>prepareFrozenCommonReplay({...dfsP5Common,praise:"完了。", meaningAnchor:"完了"}));

assert(!JSON.stringify(separated).includes("まだ説明できていません"));
assert(!JSON.stringify(separated).includes("commonFeedback"));
for (const anchor of ["逆順に積む理由","逆順に積む理由はまだ説明できていません。"])
  assert.throws(()=>prepareFrozenCommonReplay({...dfsP5Common,strength:"逆順に積む理由はまだ説明できていません。",meaningAnchor:anchor}),
    /V2_MEANING_ANCHOR_NOT_IN_POSITIVE_COMMON_TEXT/);

assert.throws(()=>prepareFrozenCommonReplay({...dfsP5Common,meaningAnchor:dfsP5Common.improvement}),
  /V2_MEANING_ANCHOR_NOT_IN_POSITIVE_COMMON_TEXT/);
const neutralOnBadFact = await practiceFrame(practiceStandard,{...badPhil,hexadAudit:null});
assert.notEqual(neutralOnBadFact.composedFeedback.meaningText,badPhil.meaningText);
const quotedEvidence = "「キューから次に取り出すのはどれ？」を自分で判断できたのは、順番を追う力がついた証です。";
for (const meaningText of [
  quotedEvidence, "『「どれ？」と聞く』場面を読み直す機会です。", '「どれ？」と "queue.pop()?" の対応を確かめられます。',
  "「どれ？」（選択理由も含む）を再確認できます。", "『二文。の引用』を一文として使えます。", 'コードの `foo(")")` を読み解けます。',
]) assert.doesNotThrow(()=>validateStage2(input,{...composed,meaningText}));
for (const [meaningText,reason] of [
  ["「どれ？を確かめます。", /MEANING_TEXT_MALFORMED_DELIMITERS/],
  ["「どれ？」を確かめます。別の観点も確認します。", /MEANING_TEXT_NOT_ONE_SENTENCE/],
  ["根拠を確かめます。\n他も確かめます。", /MEANING_TEXT_LINE_BREAK/],
] as const) assert.throws(()=>validateStage2(input,{...composed,meaningText}),reason);

for (const [field,prefix] of [["meaningText","MEANING"],["inviteText","INVITE"]] as const) {
  for (const text of ["。！？","…","１２３","BFS","queue.pop()",'`queue.pop()`。']) {
    assert.throws(()=>validateStage2(input,{...composed,[field]:text}),new RegExp(prefix+"_TEXT_NOT_PROSE"));
  }
  for (const text of ["「次はどれ？」","『次はどれ？』。","“どれ？”"]) {
    assert.throws(()=>validateStage2(input,{...composed,[field]:text}),new RegExp(prefix+"_TEXT_BARE_QUOTED_QUESTION"));
  }
  for (const text of ["「次はどれ？」を見直せます。","「順番の確認」を振り返れます。",'`queue.pop()` の役割が分かります。']) {
    assert.doesNotThrow(()=>validateStage2(input,{...composed,[field]:text}));
  }
}
const correctionPrompts: string[] = [];
const corrected = await generateFeedbackV2(playerInput, async(stage,prompt) => {
  if(stage === "frame") correctionPrompts.push(prompt);
  return {output:stage === "support" ? plan : stage === "compose" ? fixtureCompose(common)
    : correctionPrompts.length === 1 ? {...completePlayer,inviteText:"仮の一文です。余分です。"}
    : {...completePlayer,meaningText:"この欄は書き換えなくてよいはずです。"},model:"scripted",responseId:"targeted-repair",usage:null};
});
assert.equal(corrected.composedFeedback.meaningText,completePlayer.meaningText);
assert.equal(corrected.composedFeedback.inviteText,completePlayer.inviteText);
assert(correctionPrompts[1].includes("INVITE_TEXT_NOT_ONE_SENTENCE"));
assert(!correctionPrompts[1].includes("仮の一文です。余分です。"));
assert(correctionPrompts[1].includes(completePlayer.meaningText));
assert.equal(correctionPrompts[0].split("\n").at(-1),correctionPrompts[1].split("\n").at(-1));
const terminalIssues: string[][] = [];
await assert.rejects(()=>generateFeedbackV2(playerInput,async stage=>({
  output:stage === "support" ? plan : stage === "compose" ? fixtureCompose(common) : {...completePlayer,meaningText:"「機密テスト用文章？",inviteText:"先に見ます。後から見ます。"},
  model:"scripted",responseId:"targeted-repair-exhaustion",usage:null,
}),async entry=>{
  const event = entry as {stage:string;issues?:string[]};
  if(event.stage === "frame-adaptation-incomplete" && event.issues) terminalIssues.push(event.issues);
}), error=> error instanceof Error && error.message === "HEXAD_FRAMING_ATTEMPTS_EXHAUSTED");
assert.deepEqual(terminalIssues,[
  ["MEANING_TEXT_MALFORMED_DELIMITERS","INVITE_TEXT_NOT_ONE_SENTENCE"],
  ["MEANING_TEXT_MALFORMED_DELIMITERS","INVITE_TEXT_NOT_ONE_SENTENCE"],
]);
const quoteFirst = "「どこで止める？」という問いを振り返ります。";
let neutralFrames = 0;
const neutralRepair = await generateFeedbackV2(standard, async stage => ({
  output: stage === "support" ? plan : stage === "compose" ? fixtureCompose({ ...common, strength:quoteFirst+"次の文です。", meaningAnchor:quoteFirst })
    : (++neutralFrames,{...badPlayer,hexadAudit:null}),
  model:"scripted",responseId:"standard-quote-repair",usage:null,
}));
assert.equal(neutralFrames,1);
assert.equal(neutralRepair.composedFeedback.meaningText,quoteFirst);
assert.equal(neutralRepair.composedFeedback.hexadAudit,null);
for (const prompt of [standardFrame, typedFrame]) {
  assert(prompt.includes("現在のノードの距離"));
  assert(prompt.includes("スタックへの追加と取り出しを入れ替えない"));
  assert(!prompt.includes("逆順に積む"));
  assert(prompt.includes("24〜32字を目安、上限40字"));
  assert(prompt.includes("学習者が共通本文か共通通知で既に知れる事実だけ"));
  assert(prompt.includes("相手の存在や反応を仮定せず"));
  assert(prompt.includes("inviteContextは次の行動の情報であり、過去の成果として使わない"));
}

const multi: FeedbackV2Input={...base,experimentV2:resolveHexadCondition("MULTI",scores)};
const multiFacts=stage2Input(multi,validateStage1(multi,plan,candidates),candidates);
assert.equal(multiFacts.hexadContext?.kind,"multi");
assert.equal(validateStage2(multiFacts,{...composed,hexadAudit:{appliedTypes:["Achiever","Socialiser"],rationale:"双方を考慮",slots:{meaning:["Achiever","Socialiser"],invite:["Achiever"]}}}).hexadAudit?.appliedTypes.length,2);
// Reproduce the real BFS phase 3 failure with intentionally wrong provider
// output: scheduled feedback scenes must not be reported as regular phases.
const actualWrong = "「動きの確認問題」を終え、幅優先探索の単元では、コードとの対応や応用、実装の3段階が残っています。";
assert.equal(groundedCurrentState(base),null,"legacy/non-learning events keep the existing path");
assert.equal(groundedCurrentState({learning:{id:"phase-event:mismatched",unit:{id:"unknown"}}}),
  "今回の取り組みを終え、結果を振り返る段階です。");
for (const course of conceptDefinitions.filter(c=>/course-algorithm-(breadth|depth)-first-search-v1/.test(c.courseId))) {
  for (const [number,count] of [[3,4],[5,2],[6,1]]) {
    const phase = course.phases.find(p=>p.phase===number)!;
    const sameLearning = { ...base.learning as object,
      id:`phase-event:${course.courseId}:${phase.id}`, unit:{ id:course.courseId,title:course.title,status:"IN_PROGRESS" },
      currentPhase:{ id:phase.id }, phases:[{id:phase.id,status:"COMPLETED"}],
    };
    const fixture = { ...standard, learning:sameLearning, stageGoals:{
      current:{phaseKey:phase.id,goal:phase.formalName},next:null,unit:unitRoute(course.courseId,phase.id)!,
    } };
    for (const variant of [fixture, {...fixture, experimentV2:resolveHexadCondition("ROULETTE",scores,undefined,()=>0)}]) {
      const result = await generateFeedbackV2(variant, async(stage, prompt) => {
        const current = groundedCurrentState(fixture)!;
        if (stage === "compose") assert.ok(prompt.includes(current),"compose sees the authoritative current state");
        return { output: stage === "support" ? plan : stage === "compose" ? fixtureCompose({...common,currentState:actualWrong})
          : {...composed,hexadAudit:variant.experimentV2.condition === "STANDARD" ? null : composed.hexadAudit},
          model:"scripted-fixture",responseId:"regression",usage:null };
      });
      const line = `「${phase.formalName}」を終え、単元の通常の流れではこのあと${count}フェーズがあります。`;
      assert.equal(result.composedFeedback.currentState,line);
      assert.equal(result.analysis.currentState,line);
    }
  }
  const atUnitEnd = groundedCurrentState({ learning:{ id:`unit-event:${course.courseId}`,
    unit:{id:course.courseId,title:course.title,status:"COMPLETED"} } });
  assert.equal(atUnitEnd,`「${course.title}」の単元を終え、今回の取り組みを振り返る段階です。`);
  const implementationConcept = course.concepts.find(c=>c.kind==="implementation")!;
  const lastRun = (results: {testId:string;passed:boolean}[] | null) => ({
    ...standard,
    learning: { id:`unit-event:${course.courseId}`, unit:{id:course.courseId,title:course.title,status:"COMPLETED"},
      conceptSnapshot:{concepts:[{kind:"implementation",conceptId:implementationConcept.conceptId,
        implementation:{completed:true,testsPassed:true,testRuns:3,inputLevel:"skeleton",
          lastTest:results ? {sourceId:"qa-last-test",results} : null}}]} },
  });
  const passed = lastRun(["D1","D2","J1","J2","J3","AUTO"].map(testId=>({testId,passed:true})));
  const regressed = lastRun([{testId:"D1",passed:true},{testId:"D2",passed:false}]);
  assert.deepEqual(finalImplementationTest(passed),{sourceId:"qa-last-test",recorded:6,passed:6});
  assert.deepEqual(finalImplementationTest(regressed),{sourceId:"qa-last-test",recorded:2,passed:1},
    "the recorded last test wins even if a completion summary says it passed");
  assert.equal(finalImplementationTest(lastRun(null)),null,"completion alone is not observed test detail");
  assert.equal(finalImplementationTest(lastRun([{testId:"D1",passed:true},{testId:"D1",passed:true}])),null);
  assert.equal(finalImplementationTest({...passed,learning:{...passed.learning,id:"phase-event:other"}}),null);
  const completedPlan = {...plan,supportPlan:{...plan.supportPlan,improvementTarget:null}};
  const unitComposePrompts: string[] = [];
  for (const variant of [passed,{...passed,experimentV2:resolveHexadCondition("TOP_1",scores,"Achiever")}]) {
    const registry = availableFeedbackCandidates(variant);
    const fullInput = stage2Input(variant,validateStage1(variant,completedPlan,registry),registry);
    assert.deepEqual(fullInput.appContext.finalImplementationTest,{sourceId:"qa-last-test",recorded:6,passed:6});
    assert(stage2Prompt(fullInput).includes('"finalImplementationTest":{"sourceId":"qa-last-test","recorded":6,"passed":6}'));
    unitComposePrompts.push(stage2Prompt(fullInput));
  }
  assert.equal(unitComposePrompts[0],unitComposePrompts[1]);

}
console.log("PASS: contract (Stage1 v14/support-plan-v4, Stage2 v53 compose+frame/feedback-result-v6), frozen Stage1, HEXAD isolation, short candidate IDs, Stage2 audit (incl. per-slot) and compatibility");

}
void main().catch(error => { console.error(error); process.exitCode = 1; });
