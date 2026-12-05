/**
 * Offline matrix acceptance check: BFS/DFS phases 3,5,6 and unit feedback after 7.
 * The default data uses real curriculum versioning and simulated learner records.
 * No database access, no production mutations. A limit always bounds paid calls.
 */
import "dotenv/config";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { z } from "zod";
import { aggregateConcepts, assessmentAnswerSchema, conceptDefinitions, validateEvidence } from "../service/feedbackConcepts";
import { sceneGuidance, unitRoute } from "../service/feedbackGuidance";
import { currentMaterialUnit, currentMaterialVersion, enrichLearningMaterials, phaseLearningDescription,
  validateMaterialAnswer, type MaterialQuestion } from "../service/feedbackMaterials";
import { HEXAD_TYPES, resolveHexadCondition, type HexadScores } from "../service/feedbackHexadConditions";
import { availableFeedbackCandidates, feedbackPlanningKey, FEEDBACK_V2_PROMPT_VERSION, FEEDBACK_V2_STAGE1_PROMPT_VERSION,
  commonFeedbackSchema, frozenCommonFeedbackSchema, prepareFrozenCommonReplay, selectMeaningAnchor, supportPlanSchema, type FeedbackV2Input, type V2LlmCall, v2OpenAiCall } from "../service/feedbackV2.engine";
import { generateExperiment2Variants } from "./runFeedbackExperiment2Pair";

const UNIT_IDS = ["course-algorithm-breadth-first-search-v1", "course-algorithm-depth-first-search-v1"] as const;
const PHASES = [3, 5, 6, 7] as const;
type PhaseNumber = typeof PHASES[number];
type Answer = z.infer<typeof assessmentAnswerSchema>;
type SnapshotEvent = Parameters<typeof aggregateConcepts>[1][number];
type Scene = {
  caseId: string; courseId: string; phase: PhaseNumber; phaseKey: string;
  eventKind: "phase" | "unit"; eventId: string; dataSource: "SYNTHETIC_OBSERVATIONS" | "USER_PROVIDED_SNAPSHOT";
  materialVersions: string[]; input: FeedbackV2Input;
};
const caseId = (courseId: string, phase: PhaseNumber) => `${courseId === UNIT_IDS[0] ? "bfs" : "dfs"}-phase-${phase}`;
const phaseHref = (courseId: string, phaseKey: string) =>
  `/courses/roadmap/${encodeURIComponent(courseId)}/learn?phase=${encodeURIComponent(phaseKey)}`;
const variants = HEXAD_TYPES.map(name => ({
  name,
  // One eligible type makes the presentation deterministic for coverage.
  // This is NOT a sampling claim about ordinary participant roulette.
  scores: Object.fromEntries(HEXAD_TYPES.map(type => [type, name === type ? 28 : 4])) as HexadScores,
}));

function incorrectExample(question: MaterialQuestion): Answer | null {
  const a = question.correctAnswer;
  let possible: Answer[] = [];
  if (a.kind === "choice") possible = (question.choices ?? []).map(c => ({ kind: "choice", choiceId: c.id }));
  if (a.kind === "node" || a.kind === "none") possible = [
    ...(question.nodeIds ?? []).map(nodeId => ({ kind: "node" as const, nodeId })),
    ...(question.allowNone ? [{ kind: "none" as const }] : []),
  ];
  if (a.kind === "order") {
    for (let i = 0; i < a.lineIds.length - 1; i++) {
      const swapped = [...a.lineIds];
      [swapped[i], swapped[i+1]] = [swapped[i+1], swapped[i]];
      possible.push({ kind: "order", lineIds: swapped });
    }
  }
  return possible.find(value => {
    try { validateMaterialAnswer(question,value,false); return true; }
    catch { return false; }
  }) ?? null;
}

export function buildExperiment2MatrixScenes(): Scene[] {
  return UNIT_IDS.flatMap(courseId => PHASES.map(phase => {
    const sceneId = caseId(courseId, phase);
    const unit = conceptDefinitions.find(x => x.courseId === courseId);
    const material = currentMaterialUnit(courseId);
    const focal = unit?.phases.find(x => x.phase === phase);
    if (!unit || !material || !focal) throw new Error(`Missing canonical material for ${sceneId}`);
    const standalone = phase === 7;
    const eventKind = standalone ? "unit" : "phase";
    const next = unit.phases.find(x => x.phase === phase + 1);
    const eventId = standalone ? courseId : [courseId, focal.id, next?.id].filter(Boolean).join(":");
    const observations: SnapshotEvent[] = [];
    const materialVersions = new Set<string>();
    const learned = unit.phases.filter(p => p.phase <= phase);
    let seq = 0;
    const time = () => new Date(Date.UTC(2026,11,1,0,0,seq++));
    for (const assessment of material.assessments.filter(a => a.phase <= phase)) {
      const materialVersion = currentMaterialVersion(assessment.id);
      if (!materialVersion) throw new Error(`Missing material version ${assessment.id}`);
      materialVersions.add(materialVersion);
      const content = assessment.questions.map((q,index) => {
        const firstWrong = index === 0 ? incorrectExample(q) : null;
        return { questionId: q.id, attempts: [
          ...(firstWrong ? [{number:1, correct:false, answer:firstWrong}] : []),
          { number:firstWrong ? 2 : 1, correct:true, answer:q.correctAnswer },
        ] };
      });
      const now = time(), sessionId = `simulated-${sceneId}-${assessment.id}`;
      const payload = validateEvidence(courseId, assessment.phaseKey, {version:3, assessmentId:assessment.id,
        sessionId, startedAt:now.getTime(), materialVersion, records:content}, true);
      observations.push({ id:`sim-assessment-${assessment.phaseKey}`, phaseKey:assessment.phaseKey, eventType:"assessment_snapshot",
        clientTimestamp:now, serverTimestamp:now, sessionId, payload, targetId:null });
    }
    if (standalone) {
      // D1 is a visible test ID from both units. These outcomes are invented
      // to drive the feature: no learner or execution is inferred from them.
      for (const [attempt, passed] of [false, true].entries()) {
        const now = time();
        observations.push({ id:`sim-implementation-test-${attempt+1}`, phaseKey:focal.id, eventType:"implementation_test_result",
          clientTimestamp:now, serverTimestamp:now, sessionId:`sim-implementation-${sceneId}`, targetId:null,
          payload:{count:attempt+1, level:"full", results:[{id:"D1",passed}]} });
      }
      const now=time();
      observations.push({ id:"sim-implementation-complete", phaseKey:focal.id, eventType:"implementation_complete",
        clientTimestamp:now, serverTimestamp:now, sessionId:`sim-implementation-${sceneId}`, targetId:null, payload:{level:"full"} });
    }
    const phases = learned.map(p => ({ id:p.id, phaseKey:p.id, status:"COMPLETED",
      summary:p.phase === 7 ? {testRuns:2,inputLevel:"full",hintUsage:[0,0,0]} : null }));
    const guidance = sceneGuidance(courseId,standalone ? null : focal.id);
    const route = unitRoute(courseId,standalone ? null : focal.id);
    const stageGoals = { current: {
      phaseKey: standalone ? null : focal.id,
      goal: standalone ? "単元で確認できた内容を振り返り、次の学習方法を選ぶ" : focal.formalName,
      ...(guidance ? { objective:guidance.objective, allowedLevels:guidance.allowedLevels,
        levelRationale:guidance.levelRationale,guidanceVersion:guidance.version } : {}),
    }, next: next ? { phaseKey:next.id,goal:next.formalName } : null, ...(route ? { unit:route } : {}) };
    const input:FeedbackV2Input = {
      learning: enrichLearningMaterials({
        id: standalone ? `unit-event:${courseId}` : `phase-event:${courseId}:${focal.id}`,
        unit: { id:courseId,title:unit.title,status:standalone ? "COMPLETED" : "IN_PROGRESS" },
        conceptSnapshot:aggregateConcepts(courseId,observations,phases,`simulated-${sceneId}`),
        sequence: learned.map((p,idx)=>({id:p.id,type:"phase",order:idx+1})), phases,
        ...(!standalone ? { currentPhase:{id:focal.id,stageNumber:phase,stageGoal:focal.formalName,
          nextStage:next?.formalName??null,summary:null} } : {}),
        referencePosts:[],referencePostsStatus:"no-public-posts",
        relatedConceptHistory:[],relatedHistoryStatus:"no-related-answer-evidence",
      }),
      state:{}, bigGoal:null, stageGoals, hexad:null, actions:[], targets:{},
      experimentV2:resolveHexadCondition("STANDARD",null), recommendationPolicy:"fixed-plan",
    };
    const addPhase = (actionId: number, label: string, purpose: string, target: typeof focal) => {
      const targetId = standalone && actionId === 4 ? `${courseId}:${target.id}` : target.id;
      (input.targets[actionId] ??= []).push({
        id:targetId, href:phaseHref(courseId,target.id), name:target.formalName,
        learningContent:phaseLearningDescription(courseId,target.id)??target.formalName,
      });
      if (!input.actions.some(a=>a.id===actionId)) input.actions.push({id:actionId,label,purpose,
        condition:actionId===23 ? "現在の次のフェーズがある" : "今回までに完了し閲覧できる", targetIds:[]});
      input.actions.find(a=>a.id===actionId)!.targetIds.push(targetId);
    };
    learned.forEach(p=>addPhase(4,"単元のフェーズを復習する","不確かな点を確かめる",p));
    if (next) addPhase(23,"次のフェーズへ進む","学習の継続",next);
    // No invented transactions, peer posts, cards or achievements.
    return { caseId:sceneId,courseId,phase,phaseKey:focal.id,eventKind,eventId,
      dataSource:"SYNTHETIC_OBSERVATIONS" as const,materialVersions:[...materialVersions],input };
  }));
}

const supplied = z.array(z.object({
  caseId:z.string().min(1),
  input:z.object({ actions:z.array(z.unknown()),targets:z.record(z.unknown()),learning:z.unknown() }).passthrough(),
})).length(8);
async function loadScenes(path?: string): Promise<Scene[]> {
  const baseline = buildExperiment2MatrixScenes();
  if (!path) return baseline;
  const provided = supplied.parse(JSON.parse(await readFile(path,"utf8")));
  assert.equal(new Set(provided.map(c=>c.caseId)).size,8,"Input must have eight distinct scene IDs");
  return baseline.map(scene=>{
    const row=provided.find(c=>c.caseId===scene.caseId);
    if (!row) throw new Error(`Missing input scene: ${scene.caseId}`);
    const input=row.input as FeedbackV2Input;
    const learning=input.learning as {unit?:{id?:string};id?:string;currentPhase?:{id?:string}};
    const expectedId = scene.eventKind === "phase" ? `phase-event:${scene.courseId}:${scene.phaseKey}` : `unit-event:${scene.courseId}`;
    if (learning?.unit?.id!==scene.courseId || learning.id!==expectedId || (scene.eventKind==="phase" && learning.currentPhase?.id!==scene.phaseKey))
      throw new Error(`Snapshot scope mismatch: ${scene.caseId}`);
    return {...scene,input,materialVersions:[],dataSource:"USER_PROVIDED_SNAPSHOT"};
  });
}

function withScriptedMechanicsReward(scene: Scene): Scene {
  // This fixture models an already-owned card to exercise the typed reward
  // gate. It is never added to real user snapshots or the provider's inputs.
  const id = `scripted-card-${scene.caseId}`;
  return { ...scene, input: { ...scene.input,
    actions: [...scene.input.actions, { id:9, label:"知識カードを見る", purpose:"探索の動きを確かめる", condition:"獲得済み", targetIds:[id] }],
    targets: { ...scene.input.targets, 9:[{ id, href:"/knowledge-cards", name:"探索の順序", learningContent:"探索の取り出し順" }] },
  } };
}

function scriptCall(scene: Scene): V2LlmCall {
  const candidate=availableFeedbackCandidates(scene.input).find(c=>c.action.kind==="navigation"&&c.action.actionId===9);
  if (!candidate) throw new Error(`Fixture needs its scripted owned-card candidate: ${scene.caseId}`);
  const support = { schemaVersion:"support-plan-v4", supportPlan:{
    educationalGoal:"探索の動きを説明できる",currentStateSummary:"指定の学習場面を終えた", feedbackLevels:[scene.input.stageGoals?.current.allowedLevels?.primary??"FP"],
    feedbackLevelReason:"教材の場面に沿って振り返る",explanationJudgements:[],feedUp:null,feedBack:null,feedForward:null,improvementTarget:null,
    uncertainty:[],evidenceIds:[]},
    approvedCandidates:[{candidateId:candidate.candidateId, educationalReason:"学習の各段階と探索の手順を照らし合わせる",evidenceIds:[],expectedPractice:candidate.targetName}]};
  const compose = { schemaVersion:"feedback-result-v6", praise:"探索の学習を一段進めました。",praiseHeadline:"探索の学習",
    strength:"探索の手順を順に確認しました。",meaningAnchor:"探索の手順を順に確認しました。",strengthHeadline:"手順の確認",improvement:null,improvementHeadline:null,
    currentState:"選んだ場面の学習を終えたところです。",nextGoalText:"探索の手順を順に説明できるようにする。",
    recommendations:[{candidateId:candidate.candidateId,nextStepText:`「${candidate.targetName}」を開いて、探索の順序を確かめましょう。`,reasonText:"探索の各段階で何をしているか確かめられます。"}]};
  let frame=0;
  return async stage=>{
    const profile=stage==="frame" ? ["STANDARD",...HEXAD_TYPES][frame++] : null;
    const output=stage==="support" ? support : stage==="compose" ? compose : {
      meaningText:profile==="Player" ? "集めた知識カードで探索の手順を振り返れるようになりました。"
        : profile==="Philanthropist" ? "確認した探索の順序は、取り出し順に迷う人の助けにもなります。"
        : profile==="Socialiser" ? "探索の順序を追えたことで、他の学習者の考えと比べる手がかりができました。"
        : "探索の手順を振り返る手がかりになりました。",
      inviteText:profile==="Player" ? "手元の知識カードで探索の順序を確かめよう。"
        : profile==="Philanthropist" ? "探索の順序が分かれば、同じところで迷う人の助けになります。"
        : profile==="Socialiser" ? "探索の順序から、別の学習者との着眼点の違いを読み解けます。"
        : "次の場面で探索の順序を確かめよう。",
      hexadAudit:profile==="STANDARD" || !profile ? null : {appliedTypes:[profile],rationale:"構造だけを確認する自動テスト用の値です。",slots:{meaning:[profile],invite:[profile]}},
    };
    return {output,model:"SCRIPTED_FIXTURE",responseId:`${scene.caseId}-${stage}-${profile??""}`,usage:null};
  };
}

// Targeted regression only: replay one previously validated, real Stage 1
// decision so model variability cannot hide a failure on that recommendation.
async function loadSupportReplay(path: string, scene: Scene, freezeCommon: boolean) {
  const manifest = z.object({
    mode: z.enum(["LIVE_PROVIDER", "LIVE_PROVIDER_DIAGNOSTIC", "LIVE_PROVIDER_REPLAY_PLAN"]),
    stage1: z.literal(FEEDBACK_V2_STAGE1_PROMPT_VERSION),
    scenes: z.array(z.object({ caseId: z.string(), planningKey: z.string() })),
  }).parse(JSON.parse(await readFile(join(dirname(path), "manifest.json"), "utf8")));
  if (manifest.mode === "LIVE_PROVIDER_REPLAY_PLAN" && !freezeCommon) throw new Error("Replay-plan sources are only accepted when freezing common text.");
  const matching = manifest.scenes.filter(s => s.caseId === scene.caseId);
  assert.equal(matching.length, 1, "Replay manifest must identify this scene once");
  assert.equal(matching[0].planningKey, feedbackPlanningKey(scene.input), "Replay input or candidates changed");
  const report = z.object({
    mode: z.literal(manifest.mode), caseId: z.literal(scene.caseId),
    courseId: z.literal(scene.courseId), phaseKey: z.literal(scene.phaseKey), dataSource: z.literal("USER_PROVIDED_SNAPSHOT"),
    plan: supportPlanSchema, common: frozenCommonFeedbackSchema, sharedActionNotices: z.array(z.string()), profiles: z.array(z.unknown()).length(6), failures: z.array(z.unknown()).length(0).optional(),
    recommendation: z.object({ candidateId: z.string(), actionId: z.number(), targetId: z.string().nullable() }),
    calls: z.array(z.object({ stage: z.string(), model: z.string(), responseId: z.string() })),
  }).parse(JSON.parse(await readFile(path, "utf8")));
  const { recommendation, plan, calls, common, sharedActionNotices } = report;
  const approved = plan.approvedCandidates.map(c => c.candidateId);
  assert.deepEqual(approved, [recommendation.candidateId], "Replay needs the sole previously approved candidate");
  const candidate = availableFeedbackCandidates(scene.input).find(c => c.candidateId === recommendation.candidateId);
  assert.ok(candidate?.action.kind === "navigation", "Replay needs an available navigation action");
  assert.equal(candidate.action.actionId, recommendation.actionId, "Replay action no longer matches");
  assert.equal(candidate.action.targetId, recommendation.targetId, "Replay target no longer matches");
  assert.equal(calls.filter(c => c.stage === "support").length, 1, "Replay source was not a live plan");
  const fixedCommon = freezeCommon ? prepareFrozenCommonReplay(common) : undefined;
  const call: V2LlmCall = async (stage, prompt, schema) => stage === "support"
    ? { output: plan, model: "REPLAY_VALIDATED_PLAN", responseId: "qa-replay-plan", usage: null }
    : stage === "compose" && fixedCommon
      ? { output:fixedCommon, model:"REPLAY_VALIDATED_COMMON", responseId:"qa-replay-common", usage:null }
      : v2OpenAiCall(stage, prompt, schema);
  if (freezeCommon) assert.equal(calls.filter(c=>c.stage==="compose" && !c.model.startsWith("REPLAY_")).length, 1,
    "Common text source must have a live compose call");
  return { call, recommendation, common, sharedActionNotices };
}

async function main() {
  const args=process.argv.slice(2);
  if (args.includes("--help")) {
    console.log("feedback:matrix-exp2 -- [--cases=PRIVATE_JSON] [--fixture|--execute] [--limit=N] [--scene=SCENE_ID ...] [--out=PRIVATE_DIR] [--resume] [--replay-support=PRIOR_LIVE_REPORT|--diagnostic] [--invite-max=40|80]\n"+
      "Default preview: no provider calls. --fixture tests mechanics with scripted outputs, not language quality.\n"+
      "--execute requires explicit --limit (1–8), --out, OPENAI_API_KEY and OPENAI_MODEL. Each scene takes 9–15 provider calls (up to one framing retry per HEXAD type).\n"+
      "--cases optional: [{caseId,input}] for the eight BFS/DFS scene IDs. Use anonymized authorized snapshots only.\n"+
      "--scene limits this run to named scenes (e.g. --scene=bfs-phase-3 --scene=dfs-phase-5) without changing the resume manifest.\n"+
      "--replay-support is a one-scene regression check with a live compose/framing and a previous plan from the identical input/candidates. It does not count as a fresh plan in the full matrix.\n"+
      "--diagnostic runs one scene with a fresh plan and keeps generated rows even if another profile fails, in a separate non-final result.\n"+
      "--invite-max requires replay and also freezes the validated common text and notices; provider calls only render the seven framing variants.");
    return;
  }
  if (args.some(x=>!/^--(cases=.+|fixture|execute|limit=[0-9]+|scene=(?:bfs|dfs)-phase-[3567]|out=.+|resume|replay-support=.+|diagnostic|invite-max=(?:40|80))$/.test(x))) throw new Error("Invalid option. Use --help.");
  const option=(key:string)=>args.find(a=>a.startsWith(`--${key}=`))?.slice(key.length+3);
  const execute=args.includes("--execute"), fixture=args.includes("--fixture"), resume=args.includes("--resume");
  const limit=Number(option("limit") ?? (execute ? NaN : "8"));
  const dir=option("out");
  const replayPath=option("replay-support");
  const diagnostic=args.includes("--diagnostic");
  const inviteOption=option("invite-max");
  const inviteMaxChars=inviteOption === "40" ? 40 : inviteOption === "80" ? 80 : undefined;
  const freezeCommon=inviteMaxChars !== undefined;
  if (freezeCommon && !replayPath) throw new Error("--invite-max needs --replay-support to freeze common facts.");
  if (execute&&fixture || !Number.isInteger(limit)||limit<1||limit>8) throw new Error("Choose one mode and a scene limit from 1 to 8.");
  if (execute&&(!dir||!process.env.OPENAI_API_KEY?.trim()||!process.env.OPENAI_MODEL?.trim())) throw new Error("--execute requires --out, OPENAI_API_KEY and explicit OPENAI_MODEL.");
  if (resume&&!dir) throw new Error("--resume requires --out.");
  if (fixture&&option("cases")) throw new Error("--fixture must use simulated scenarios.");
  const loadedScenes=await loadScenes(option("cases"));
  const scenes=fixture ? loadedScenes.map(withScriptedMechanicsReward) : loadedScenes;
  const sceneIds=new Set(args.filter(a=>a.startsWith("--scene=")).map(a=>a.slice("--scene=".length)));
  const runScenes=sceneIds.size?scenes.filter(scene=>sceneIds.has(scene.caseId)):scenes;
  const runLimit=Math.min(limit,runScenes.length);
  if (replayPath && diagnostic) throw new Error("Choose --replay-support or --diagnostic, not both.");
  if ((replayPath || diagnostic) && (!execute || !option("cases") || resume || limit !== 1 || sceneIds.size !== 1 || runScenes.length !== 1)) {
    throw new Error("Diagnostic replay or fresh-plan check requires --execute, a provided snapshot, one explicit scene, --limit=1, and a fresh output directory.");
  }
  const replay = replayPath ? await loadSupportReplay(replayPath, runScenes[0], freezeCommon) : null;
  const replayStages=freezeCommon?2:replay?1:0;
  const mode=execute ? (freezeCommon ? "LIVE_PROVIDER_REPLAY_COMMON" : replay ? "LIVE_PROVIDER_REPLAY_PLAN" : diagnostic ? "LIVE_PROVIDER_DIAGNOSTIC" : "LIVE_PROVIDER") : fixture?"SCRIPTED_FIXTURE":"PREVIEW_NO_CALLS";
  const stamp={ mode, ...(inviteMaxChars ? { inviteMaxChars } : {}), stage1:FEEDBACK_V2_STAGE1_PROMPT_VERSION, stage2:FEEDBACK_V2_PROMPT_VERSION,
    model:execute?process.env.OPENAI_MODEL?.trim():null, variants:["STANDARD",...HEXAD_TYPES],
    scenes:scenes.map(({input,...scope})=>({...scope,planningKey:feedbackPlanningKey(input),candidateCount:availableFeedbackCandidates(input).length})) };
  console.log(JSON.stringify({...stamp, requestedScenes:runScenes.map(scene=>scene.caseId), maxNewScenes:runLimit, maxNewStimuli:runLimit*7, minCallsIfExecuted:runLimit*(9-replayStages), maxNewProviderCalls:execute?runLimit*(15-replayStages):0},null,2));
  if (!fixture&&!execute) return;
  if (dir) {
    await mkdir(dir,{recursive:true,mode:0o700});
    const manifest=join(dir,"manifest.json");
    const serialized=JSON.stringify(stamp,null,2)+"\n";
    if (resume) assert.equal(await readFile(manifest,"utf8"),serialized,"Resume inputs/model do not match manifest");
    else await writeFile(manifest,serialized,{flag:"wx",mode:0o600});
  }
  let generated=0, providerCalls=0, compared=0;
  for (const scene of runScenes) {
    const file=dir?join(dir,`${scene.caseId}.json`):null;
    if (resume&&file) {
      const prior=await readFile(file,"utf8").catch((e:NodeJS.ErrnoException)=>{if(e.code!=="ENOENT")throw e; return null;});
      if (prior) {
        const report = JSON.parse(prior) as { caseId?: string; mode?: string; profiles?: unknown[]; calls?: unknown[] };
        if (report.caseId !== scene.caseId || report.mode !== mode || report.profiles?.length !== 6 || !report.calls || report.calls.length < 9 || report.calls.length > 15)
          throw new Error(`Invalid existing scene output: ${scene.caseId}`);
        continue;
      }
    }
    if (generated>=runLimit) break;
    const result=await generateExperiment2Variants(scene.input,variants,replay?.call ?? (fixture?scriptCall(scene):v2OpenAiCall), !!replay || diagnostic, inviteMaxChars ? { inviteMaxChars } : undefined)
      .catch((error:unknown) => { throw new Error(`${scene.caseId}: ${error instanceof Error ? error.message : "UNKNOWN_EXPERIMENT2_SCENE_ERROR"}`); });
    const failures = result.failures ?? [];
    assert.equal(result.profiles.length + failures.length,6);
    assert.ok(result.calls.length >= 9 && result.calls.length <= 15);
    if (replay) {
      const { actionId, targetId } = result.recommendation;
      const candidateId = result.common.recommendations[0]?.candidateId;
      assert.deepEqual({ candidateId, actionId, targetId }, replay.recommendation, "Replay must use the prior recommendation");
      if (freezeCommon) {
        assert.deepEqual(commonFeedbackSchema.parse(result.common), commonFeedbackSchema.parse(replay.common), "Comparison must use the prior common text");
        assert.equal(selectMeaningAnchor(result.common),selectMeaningAnchor(replay.common), "Comparison must preserve the same meaning anchor");
        assert.deepEqual(result.sharedActionNotices, replay.sharedActionNotices, "Comparison must use the prior learner-visible notices");
      }
    }
    if (execute) providerCalls += result.calls.length - replayStages;
    assert.deepEqual(result.profiles.map(p=>p.selectedType),HEXAD_TYPES.filter(t=>!failures.some(f=>f.selectedType===t)));
    const { caseId, courseId, phase, phaseKey, eventKind, eventId, dataSource, materialVersions } = scene;
    const scope = { caseId, courseId, phase, phaseKey, eventKind, eventId, dataSource, materialVersions };
    const report=JSON.stringify({mode,...(inviteMaxChars ? { inviteMaxChars } : {}),...scope,...result},null,2)+"\n";
    const reportPath = file && failures.length ? join(dir!, `${scene.caseId}.incomplete.json`) : file;
    if (reportPath) await writeFile(reportPath,report,{flag:"wx",mode:0o600});
    else console.log(report);
    generated++;
    compared += result.profiles.length + 1;
    if (failures.length) {
      console.error("EQ_VARIANT_FAILURE " + JSON.stringify({ failures, sharedNoticeCount:result.sharedActionNotices.length }));
      process.exitCode = 1;
      continue;
    }
    console.log(`OK ${scene.caseId}: 7 displays, one plan and one common body (${mode})`);
  }
  console.log(JSON.stringify({mode, newScenes:generated, newComparisons:compared, providerCalls}));
}

if (require.main===module) void main().catch(e=>{
  console.error(e instanceof Error?e.message:"UNKNOWN_EXPERIMENT2_MATRIX_ERROR");process.exitCode=1;
});
