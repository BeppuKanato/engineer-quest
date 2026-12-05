/** 所有者限定クエリと両実験条件の共通入力をメモリfixtureで検証する。 */
import { sceneGuidance, unitRoute } from "../service/feedbackGuidance";
import assert from "node:assert/strict";
import { prisma } from "../lib/prisma";
import { buildFeedbackV1Context } from "../service/feedbackV1.context";
import { conceptDefinitions } from "../service/feedbackConcepts";
import { analysisPrompt, selectionPrompt, validateAnalysis, type Analysis } from "../service/feedbackV1.engine";
import * as achievements from "../service/achievement.service";
import * as goals from "../service/bigGoal.service";
async function main() {
  const db = prisma as unknown as Record<string, unknown>;
  const courseId="course-algorithm-breadth-first-search-v1";
  let condition="STANDARD";
  let assigned=true;
  let evidence:"wrong"|"recovered"|"failed" = "wrong";
  let postsAvailable = true;
  const phaseRows=[{id:"progress",phaseKey:"bfs-check",courseId,status:"COMPLETED",summary:{firstAttemptCorrect:1,totalQuestions:2},startedAt:new Date(),completedAt:new Date()}];
  const user={id:"owner",firebaseUid:"uid",experience:0,selectedTargetAchievementId:null,hexadResponse:{questionnaireVersion:"hexad-test",philanthropistScore:4,socialiserScore:8,freeSpiritScore:12,achieverScore:16,disruptorScore:20,playerScore:24}};
  db.user={findUnique:async()=>({...user,experimentAssignments:assigned?[{condition,assignedAt:new Date(0)}]:[]})};
  db.course={findUnique:async()=>({id:courseId,title:"幅優先探索"}),findMany:async()=>[{id:courseId,title:"幅優先探索"}]};
  let unitStatus = "IN_PROGRESS";
  db.unitLearningProgress={findUnique:async({where}:{where:{userId_courseId:{userId:string}}})=>{ assert.equal(where.userId_courseId.userId,"owner"); return {status:unitStatus,completedAt:new Date()}; },findMany:async()=>[]};
  db.phaseLearningProgress={findMany:async({where}:{where:{userId:string}})=>{assert.equal(where.userId,"owner");return phaseRows;}};
  db.learningEvent={findMany:async({where}:{where:{userId:string;courseId:string}})=>{
    assert.equal(where.userId,"owner");
    if(where.courseId!==courseId) {
      assert.equal(where.courseId,"course-algorithm-depth-first-search-v1");
      const q=conceptDefinitions[1].concepts.find(c=>c.conceptId==="dfs:discovered")!.questions[0];
      return [{id:"related-answer",courseId:where.courseId,phaseKey:q.phaseKey,targetId:q.questionId,sessionId:"related-tab",eventType:"answer_attempt",clientTimestamp:new Date(500),serverTimestamp:new Date(500),
        payload:{correct:false,attempt:1,assessmentId:q.assessmentId,assessmentSessionId:"related-session",assessmentStartedAt:1}}];
    }
    const wrong={id:"answer",courseId,phaseKey:"bfs-check",targetId:"take-next",sessionId:"tab",eventType:"answer_attempt",clientTimestamp:new Date(1000),serverTimestamp:new Date(1000),
      payload:{correct:false,attempt:1,assessmentId:"bfs-check",assessmentSessionId:"s",assessmentStartedAt:1}};
    if (evidence === "wrong") return [wrong];
    const correct={...wrong,id:"answer-correct",serverTimestamp:new Date(1700),payload:{...wrong.payload,correct:true,attempt:2}};
    const fail={...wrong,id:"proof-failure",eventType:"implementation_test_result",payload:{results:[{passed:false}]}};
    const good={...fail,id:"proof-success",serverTimestamp:new Date(2000),payload:{results:[{passed:true}]}};
    return evidence === "failed" ? [fail, correct, wrong] : [good, correct, wrong, fail];
  }};
  for (const name of ["createQuest","knowledgeCard","achievement","questPost","feedbackV1","createQuestFeedback","aiConsultation","explanationResponse"]) db[name]={findMany:async()=>[]}; db.practiceSet={findUnique:async()=>null,create:async()=>{throw new Error("no practice set expected");}}; db.practiceSetItem={findMany:async()=>[]};
  let postQueries=0;
  db.questPost={findMany:async({where}:{where:{visibility:string;courseId:string;createdAt:{lte:Date}}})=>{
    postQueries++;assert.equal(where.visibility,"PUBLIC");assert.equal(where.courseId,courseId);assert(where.createdAt.lte instanceof Date);
    const relevant={id:"public-reference",courseId,userId:"peer",category:"MEMO",visibility:"PUBLIC",title:"幅優先探索：キューの見直し方",body:"REFERENCE_BODY",code:null,comments:[{body:"REFERENCE_COMMENT"}]};
    return [...(postsAvailable ? [relevant] : []),
      {...relevant,id:"tombstone",title:"この投稿は削除されました",body:"この投稿は削除されました"},
      {...relevant,id:"unrelated",title:"昼休みの予定",body:"昼食の相談"},
      {...relevant,id:"private",visibility:"PRIVATE"}];
  }};
  (achievements as {getAchievementsByUser:unknown}).getAchievementsByUser=async()=>({groups:[]});
  (goals as {getActiveBigGoal:unknown}).getActiveBigGoal=async(userId:string)=>{
    assert.equal(userId,"owner");
    return {id:"owned-goal",userId,type:"UNIT_COMPLETION",params:{courseId},displayText:"単元を完了する",status:"ACTIVE",confirmedAt:null};
  };
  (goals as {loadBigGoalFacts:unknown}).loadBigGoalFacts=async(userId:string)=>{
    assert.equal(userId,"owner");return {unitStatus,phases:phaseRows};
  };
  // 直近で達成した大目標の照会もDBを使わないfixtureに差し替える。
  let recentlyClosed = false;
  db.bigGoal={findFirst:async({where}:{where:{userId:string}})=>{
    assert.equal(where.userId,"owner");
    return recentlyClosed ? {id:"closed-goal",userId:where.userId,type:"UNIT_COMPLETION",params:{courseId},displayText:"単元を完了する",status:"ACHIEVED",confirmedAt:null} : null;
  }};
  const standard=await buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-code-mapping`);
  const materialLearning=standard.input.learning as {materialContext:{phases:unknown[]};relatedConceptHistory:unknown[];referencePosts:unknown[]};
  assert.equal(postQueries,1,"phase feedback fetches course-scoped public posts");
  assert.equal(materialLearning.materialContext.phases.length,7);
  assert.equal(materialLearning.relatedConceptHistory.length,1);
  assert.ok(!("aiConsultations" in materialLearning),"no consultations means the field itself is absent (input unchanged)");
  assert.equal(materialLearning.referencePosts.length,1);
  assert.deepEqual(standard.input.targets[17].map(t=>t.id), ["public-reference"]);
  assert.deepEqual(standard.input.targets[22].map(t=>t.id), ["public-reference"]);
  assert.equal(standard.input.targets[19].length,0,"no implementation error support without failed tests");
  assert.ok(!standard.input.actions.some(a=>a.id===15));
  assert(standard.input.evidenceSources?.some(e=>e.sourceId==="related-answer"));
  condition="PERSONALIZED";
  const personalized=await buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-code-mapping`);
  assert.equal(standard.input.bigGoal?.sourceId,"goal:owned-goal");
  assert.ok(standard.input.evidenceSources?.some(e=>e.sourceId==="answer" && e.kind==="assessment"));
  assert.ok(standard.input.evidenceSources?.some(e=>e.sourceId==="goal:owned-goal" && e.path==="bigGoal"));
  assert.equal(standard.input.hexad,null); assert.ok(personalized.input.hexad);
  // 要求ごとの不変スナップショットIDだけは異なる。内容と分析条件は同じ。
  const normalize=(input:unknown)=>JSON.stringify(input).replace(/"id":"[a-f0-9-]{36}"/g,'"id":"snapshot"').replace(/"capturedAt":"[^"]+"/g,'"capturedAt":"capture-time"');
  assert.equal(normalize(standard.input.learning),normalize(personalized.input.learning));
  assert.equal(normalize(analysisPrompt(standard.input)),normalize(analysisPrompt({...standard.input,hexad:personalized.input.hexad})));
  assert.deepEqual(standard.input.actions,personalized.input.actions);
  assert.deepEqual(standard.input.stageGoals,personalized.input.stageGoals);
  const analysis:Analysis={currentState:"回答を記録しました",conceptClaims:[],understood:[],needsImprovement:[],uncertain:[],evidence:[{sourceId:"answer",fact:"記録",inference:false}]};
  const prompt=selectionPrompt(standard.input,analysis);
  const selectionInput=JSON.parse(prompt.slice(prompt.lastIndexOf("\n")+1));
  assert.deepEqual(selectionInput.stageGoals,{current:{phaseKey:"bfs-check",goal:"動きの確認問題",...(()=>{const g=sceneGuidance("course-algorithm-breadth-first-search-v1","bfs-check")!;return {objective:g.objective,allowedLevels:g.allowedLevels,levelRationale:g.levelRationale,guidanceVersion:g.version};})()},next:{phaseKey:"bfs-code-mapping",goal:"動きとコードの対応"},unit:unitRoute("course-algorithm-breadth-first-search-v1","bfs-check")!});
  assert.equal(analysisPrompt(standard.input),analysisPrompt({...standard.input,stageGoals:null}),"selection-only structure does not change analysis input");
  const learning=standard.input.learning as {conceptSnapshot:{concepts:{state:string}[]}};
  assert.equal(learning.conceptSnapshot.concepts[0].state,"needs_check");
  assert.ok(standard.input.targets[23].some(t=>t.id==="bfs-code-mapping"));
  await assert.rejects(buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-implementation`),/Invalid next phase/);
  unitStatus="COMPLETED";recentlyClosed=true;
  const completed=await buildFeedbackV1Context("uid","unit",courseId);
  assert.equal(postQueries,3);
  assert(JSON.stringify(completed.input.learning).includes("REFERENCE_BODY"));
  assert(completed.input.evidenceSources?.some(e=>e.sourceId==="reference-post:public-reference"));
  assert.equal(completed.input.bigGoal?.sourceId,"goal:closed-goal");
  assert.equal(completed.input.bigGoal?.status,"ACHIEVED");
  assert.ok(!completed.input.evidenceSources?.some(e=>e.sourceId==="goal:owned-goal"));
  assert.throws(()=>validateAnalysis(completed.input,{...analysis,evidence:[{sourceId:"goal:other-learner",fact:"記録",inference:false}]}),/UNKNOWN_EVIDENCE_SOURCE/);
  postsAvailable=false;
  condition="ROULETTE";
  const noPublicPosts=await buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-code-mapping`);
  assert.equal(noPublicPosts.input.targets[17].length,0);
  assert.equal(noPublicPosts.input.targets[22].length,0);
  assert.equal(noPublicPosts.input.targets[18].length,1,"question opportunity does not depend on existing posts");
  assert.equal(noPublicPosts.input.targets[20].length,0,"no shared memo without grounding");
  evidence="recovered";
  const passedLatest=await buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-code-mapping`);
  assert.equal(passedLatest.input.targets[18].length,0,"corrected attempt does not establish a current doubt");
  assert.equal(passedLatest.input.targets[19].length,0,"newest passing test suppresses stale failed test");
  evidence="failed";
  const failedLatest=await buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check:bfs-code-mapping`);
  assert.equal(failedLatest.input.targets[19].length,1,"observed current failed test makes the error form available");
  assigned=false;
  await assert.rejects(buildFeedbackV1Context("uid","phase",`${courseId}:bfs-check`),/Experiment assignment/);
  console.log("PASS: owner-scoped evidence, immutable common snapshot, STANDARD/PERSONALIZED parity, HEXAD isolation, allowed next phase, assignment guard");
}
void main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
