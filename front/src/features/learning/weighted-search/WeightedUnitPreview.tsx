"use client";
import { Alert, Box, Button, Typography, Stack, TextField, Dialog, DialogContent, DialogTitle } from "@mui/material";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentProps } from "react";
import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps, type UnitPhaseView } from "../unit/LearningUnitPreview";
import { weightedMaterials } from "./content";
import { WeightedQuestionFigure } from "./WeightedQuestionFigure";
import { WeightedCanvas, WeightedExecutionPreview, WeightedMappingCanvas, weightedContents } from "./WeightedExecutionPreview";
import { activeQuestion, advanceAssessment, answerQuestion, assessmentComplete, assessmentEvidence, createAssessmentState, type AssessmentAnswer, type AssessmentContent, type ParsonsQuestion } from "../assessment/assessment";
import { useAssessmentObservation } from "../instrumentation/useAssessmentObservation";
import { AnswerFeedbackNotice, useAssessmentFeedback } from "../assessment/AnswerFeedback";
import { LearningReviewDialog } from "../review/LearningReviewDialog";
import { ParsonsBoard } from "../bfs/consolidation/ParsonsBoard";
import { ImplementationLevelSelector } from "../implementation/ImplementationLevelSelector";
import { useImplementationInputLevel } from "../implementation/useImplementationInputLevel";
import { courseIdFromDraftKey, SOLUTION_REVEAL_FAILURE_THRESHOLD, type ImplementationClearRecord } from "../implementation/answerReveal";
import { checkUsedAiConsultation } from "../implementation/checkAiConsultation";
import { useSolutionRevealAttempt } from "../implementation/useSolutionRevealAttempt";
import { useUserSession } from "@/app/component/userSession";
import { implementationInputLevelText, isImplementationPlaceholderLine, type ImplementationInputLevel } from "../implementation/inputLevel";
import { SolutionRevealDialog, SolutionRevealValve } from "../implementation/SolutionReveal";
import { bridgeOptionalPhaseId, findOptionalPhase } from "../unit/optionalPhases";
import { OptionalPhaseNote } from "../unit/OptionalPhaseNote";
import { preparePyodide, runCourseMissionTests } from "../../../lib/pyodideRunner";
import { analyzeExecutionError } from "../../../lib/executionError";
import { weightedTests, weightedTemplates, validWeightedResult, weightedReferenceCode, weightedBridgeText } from "./implementation";
import type { WeightedSearchMode } from "../graphs/weightedSearch";
import { playerTokens } from "../player/player.tokens";
type PhaseProps=ComponentProps<UnitPhaseView>;
type Stage="check"|"codeCheck"|"consolidation";
const baseStyle={height:"100%",minHeight:0,overflow:"auto",p:2,color:playerTokens.text,display:"flex",flexDirection:"column",gap:1.5,alignItems:"center"} as const;
function Assessment({mode,stage,active=true,onLearningEvent,onComplete,advancePending}:PhaseProps & {mode:WeightedSearchMode;stage:Stage}) {
  const raw=weightedMaterials[mode][stage],content:AssessmentContent=raw;
  const [session,setSession]=useState(()=>createAssessmentState(content));
  const [review,setReview]=useState(false);
  const reported=useRef(false);
  const question=activeQuestion(content,session), complete=assessmentComplete(content,session);
  const record=question?session.records.find(row=>row.questionId===question.id):undefined;
  const current=record?.attempts.at(-1);
  useAssessmentObservation(content,session,onLearningEvent,active,review?question?.id:undefined);
  useAssessmentFeedback(content,session,active);
  useEffect(()=>{if(complete&&!reported.current&&active){reported.current=true;onComplete({firstAttemptCorrect:session.records.filter(r=>r.firstCorrect).length,totalQuestions:content.questions.length,assessmentEvidence:assessmentEvidence(content,session)});}if(!complete)reported.current=false;},[complete,active,content,session,onComplete]);
  const source=weightedContents[mode][stage==="check"?"execution":"mapping"];
  const answer=(answer:AssessmentAnswer)=>{if(question&&active&&!advancePending&&!record?.solved)setSession(s=>answerQuestion(content,s,question.id,answer));};
  if(!question)return <Box sx={baseStyle}><Typography variant="h6">確認問題が終わりました</Typography><Typography>初回正解：{session.records.filter(r=>r.firstCorrect).length} / {content.questions.length}</Typography><Button onClick={()=>setSession(createAssessmentState(content))} disabled={advancePending}>もう一度解く</Button></Box>;
  return <Box sx={baseStyle}>
    <Typography color="text.secondary">{(session.position??0)+1} / {content.questions.length}</Typography>
    <Typography component="h2" fontSize={20} fontWeight={700} textAlign="center">{question.prompt}</Typography>
    <WeightedQuestionFigure mode={mode} stage={stage} question={question} disabled={!!record?.solved||advancePending} onAnswer={answer}/>
    {"choices" in question&&<Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>{question.choices.map(c=><Button key={c.id} variant="outlined" disabled={!!record?.solved||advancePending} onClick={()=>answer({kind:"choice",choiceId:c.id})}>{c.text}</Button>)}</Stack>}
    {"nodeIds" in question&&<Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>{question.nodeIds.map(id=><Button key={id} variant="outlined" disabled={!!record?.solved||advancePending} onClick={()=>answer({kind:"node",nodeId:id})}>{id}</Button>)}</Stack>}
    <AnswerFeedbackNotice assessmentId={content.id}/>
    {current&&<Alert severity={current.correct?"success":"info"}>{current.correct?"正解です。":"もう一度考えるか、復習してから次に進めます。"}</Alert>}
    <Stack direction="row" gap={1} alignItems="center"><Button disabled={advancePending} onClick={()=>setReview(true)}>該当箇所を復習する</Button><Button variant="contained" disabled={!record?.attemptCount||advancePending} onClick={()=>setSession(s=>advanceAssessment(content,s,question.id))}>{(session.position??0)===content.questions.length-1?"結果を見る":"次の問題へ"}</Button></Stack>
    {review&&<LearningReviewDialog content={source} stepIds={question.reviewStepIds} renderCanvas={canvas=>stage==="check"?<WeightedCanvas canvas={canvas}/>:<WeightedMappingCanvas canvas={canvas}/>} onClose={()=>setReview(false)} onLearningEvent={onLearningEvent} active={active}/>}
  </Box>;
}
const hintTexts=["距離表g、前の場所parent、未選択の候補frontierを使います。","最小の候補を選び、ゴールであれば経路を復元し、そうでなければ隣のコストを比較します。","while frontier と if candidate < g.get(v, float('inf')) を使い、条件を満たすときだけ更新します。","経路の復元は、ゴールからparentを逆にたどります。基本のグラフでゴールFに着いたとき、たどる順は F → D → B → A です。まず path = [F] とし、先頭がスタートAになるまで、先頭の場所のparentをpathの先頭に足していくと、[F] → [D, F] → [B, D, F] → [A, B, D, F] と変わります。この最後のpathが、スタートからゴールまでの経路です。"];
/**
 * 橋渡しダイアログの「用意されている行／自分で書く行」の図。
 * BFS 等と同じ見た目で、行の有無は実際のテンプレート（プレースホルダ行）から決める。
 */
function WeightedLevelFillIllustration({template}:{template:string}) {
  const rows=template.split("\n").filter(line=>line.trim().length>0).slice(0,10).map(line=>({
    w:Math.min(0.95,Math.max(0.25,line.length/52)),
    write:isImplementationPlaceholderLine(line),
  }));
  const height=24+rows.length*11;
  return <svg viewBox={`0 0 300 ${height}`} aria-hidden style={{display:"block",width:"100%",height:"auto"}}>
    <rect x="1" y="1" width="298" height={height-2} rx="8" fill="#f8fafc" stroke="#dbe3ef" strokeWidth="2"/>
    {rows.map((row,i)=>row.write
      ? <rect key={i} x="16" y={12+i*11} width={268*row.w} height="7" rx="3.5" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="4 3"/>
      : <rect key={i} x="16" y={12+i*11} width={268*row.w} height="7" rx="3.5" fill="#94a3b8"/>)}
  </svg>;
}
function Implementation({mode,active=true,onLearningEvent,onComplete,onShowFinalResult,codeDraftBaseKey,onCodeDraftError,advancePending,onOptionalPhaseActive}:PhaseProps&{mode:WeightedSearchMode}){
  const templates=useMemo(()=>weightedTemplates(mode),[mode]),tests=useMemo(()=>weightedTests(mode),[mode]);
  const draftBaseKey=codeDraftBaseKey??"preview:"+mode;
  const {level,code,setCode,selectLevel}=useImplementationInputLevel({draftBaseKey,templates,onDraftError:onCodeDraftError});
  // 任意フェーズ6.5「実装の橋渡し」（BFS・DFS・二分探索と同じ型）。
  const [bridgeOpen,setBridgeOpen]=useState(false);
  const [solutionOpen,setSolutionOpen]=useState(false);
  const [bannerDismissed,setBannerDismissed]=useState(false);
  const {attempt,unlocked:solutionUnlocked,recordFailure,markViewedSolution,resetAttempt}=useSolutionRevealAttempt(draftBaseKey);
  const failedRuns=attempt.failedRuns;
  useEffect(()=>{onOptionalPhaseActive?.(bridgeOpen?bridgeOptionalPhaseId:null);},[bridgeOpen,onOptionalPhaseActive]);
  const bridgeOptionalPhase=findOptionalPhase(bridgeOptionalPhaseId);
  const openSolution=()=>{markViewedSolution();setSolutionOpen(true);};
  const changeLevel=(next:ImplementationInputLevel)=>{if(running||completed||next===level)return;onLearningEvent?.({eventType:"implementation_level_select",payload:{level:next,previousLevel:level}});selectLevel(next);setOutcomes([]);};
  const [running,setRunning]=useState(false),[ready,setReady]=useState<"loading"|"ready"|"error">("loading"),[outcomes,setOutcomes]=useState<{id:string;passed:boolean;actual?:unknown;error?:string}[]>([]),[runs,setRuns]=useState(0),[hints,setHints]=useState<number[]>([0,0,0,0,0]),[openHint,setOpenHint]=useState<number|null>(null),[passedCode,setPassedCode]=useState<string|null>(null);
  // 完了記録（clears）。バルブで解法例を見た場合は viewedSolution も含め、
  // ヒント・AI相談・書き方レベルを記録する（2026-11-28 の共通化で全単元に配線）。
  const attemptRef=useRef(attempt);attemptRef.current=attempt;
  const {firebaseUser}=useUserSession();
  const buildClearRecord=useCallback(async():Promise<ImplementationClearRecord>=>{
    const current=attemptRef.current;
    const usedAiConsultation=await checkUsedAiConsultation(async()=>{if(!firebaseUser)throw new Error("unauthenticated");return firebaseUser.getIdToken();},courseIdFromDraftKey(draftBaseKey),current.startedAt);
    return {completedAt:new Date().toISOString(),viewedSolution:current.viewedSolution,usedAiConsultation,usedHint:hints.some(count=>count>0),inputLevel:level};
  },[firebaseUser,draftBaseKey,hints,level]);
  const busy=useRef(false), mounted=useRef(true);
  const [loadRevision,setLoadRevision]=useState(0);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  useEffect(()=>{if(!active)return;let current=true;preparePyodide().then(()=>{if(current)setReady("ready");}).catch(()=>{if(current)setReady("error");});return()=>{current=false;};},[active,loadRevision]);
  const completed=passedCode===code;
  const run=async()=>{if(busy.current||!active||advancePending)return;busy.current=true;setRunning(true);setOutcomes([]);setPassedCode(null);const next=runs+1;setRuns(next);onLearningEvent?.({eventType:"implementation_run",payload:{kind:"test",count:next,code,level}});
    const rows:typeof outcomes=[];
    for(const test of tests){try{const response=await runCourseMissionTests(code,[test]);const result=response.results[0];rows.push({id:test.id,passed:!!result&&validWeightedResult(test,result.actual),...(test.visibility==="display"&&result?{actual:result.actual}:{})});}catch(error){rows.push({id:test.id,passed:false,error:analyzeExecutionError(error).kind});}if(!mounted.current)return;setOutcomes([...rows]);}
    const passed=rows.length===tests.length&&rows.every(r=>r.passed);
    onLearningEvent?.({eventType:"implementation_test_result",payload:{count:next,code,level,results:rows.map(r=>({id:r.id,passed:r.passed,error:r.error??(r.passed?null:"mismatch")}))}});
    setRunning(false);busy.current=false;
    if(!passed)recordFailure();
    if(passed){setPassedCode(code);onLearningEvent?.({eventType:"implementation_complete",payload:{testRuns:next,hintUsage:hints,code,level}});void (async()=>{const record=await buildClearRecord();onComplete({code,testRuns:next,hintUsage:hints,inputLevel:level,clears:[record]});resetAttempt();})();}
  };
  const hint=(n:number)=>{const next=hints.map((v,i)=>i===n?v+1:v);setHints(next);setOpenHint(n);onLearningEvent?.({eventType:"hint_open",payload:{level:n+1,count:next[n]}});};
  const p=weightedMaterials[mode].consolidation.questions.find(q=>q.kind==="parsons") as ParsonsQuestion|undefined;
  return <Box sx={baseStyle}>
    <Typography fontSize={20} fontWeight={700}>最小コストと経路を返すPython関数を完成させよう</Typography>
    <Typography>戻り値は (最小コスト, 経路リスト)、到達不能は (None, [])。</Typography>
    <ImplementationLevelSelector level={level} disabled={running||completed||advancePending} onChange={next=>{onLearningEvent?.({eventType:"implementation_level_select",payload:{level:next,previousLevel:level}});selectLevel(next);setOutcomes([]);}}/>
    {!completed&&<Stack direction="row" gap={1} alignItems="center" flexWrap="wrap" justifyContent="center">
      <Typography sx={{fontSize:14,fontWeight:700}}>{weightedBridgeText.bridgeLabel}：</Typography>
      {level==="full"
        ? <Button size="small" onClick={()=>setBridgeOpen(true)} sx={{minHeight:36,color:"#2563eb",fontWeight:700}}>{weightedBridgeText.bridgeButton}</Button>
        : <>
            <Button size="small" onClick={()=>changeLevel("full")} sx={{minHeight:36,color:"#2563eb",fontWeight:700}}>{weightedBridgeText.bridgeBackButton}</Button>
            <Button size="small" onClick={()=>setBridgeOpen(true)} sx={{minHeight:36,color:"#2563eb",fontWeight:700}}>{weightedBridgeText.bridgeChangeButton}</Button>
          </>}
    </Stack>}
    {/* 支援のエスカレーション：テストに2回つまずいたら、橋渡し（型）を一度だけ提案する（BFS 等と同じ）。 */}
    {!completed&&level==="full"&&failedRuns>=2&&!bannerDismissed&&(
      <Box role="status" sx={{display:"flex",alignItems:"center",gap:1.5,border:"2px solid #2563eb",borderRadius:2,bgcolor:"#fff",px:2,py:1,width:"100%",maxWidth:1000}}>
        <Typography component="p" sx={{fontSize:15,fontWeight:700,flex:1}}>{weightedBridgeText.bannerText}</Typography>
        <Button variant="contained" size="small" onClick={()=>setBridgeOpen(true)} sx={{minHeight:40,fontWeight:800,bgcolor:"#2563eb","&:hover":{bgcolor:"#1d4ed8"}}}>{weightedBridgeText.bridgeButton}</Button>
        <Button size="small" onClick={()=>setBannerDismissed(true)} sx={{minHeight:40,fontWeight:700}}>{weightedBridgeText.bannerDismiss}</Button>
      </Box>
    )}
    {!completed&&solutionUnlocked&&<SolutionRevealValve onOpen={openSolution}/>}
    <Box sx={{width:"100%",maxWidth:1000,display:"grid",gridTemplateColumns:{xs:"1fr",md:"1fr 1fr"},gap:2}}>
      <TextField multiline minRows={13} fullWidth label="Pythonコード" value={code} disabled={running||completed||advancePending} onChange={e=>{setCode(e.target.value);setOutcomes([]);}} slotProps={{input:{sx:{fontFamily:"monospace",fontSize:14}}}}/>
      <Stack gap={1}>
        {tests.map(test=>{const row=outcomes.find(r=>r.id===test.id);return <Box key={test.id} sx={{border:"1px solid #e5e7eb",borderRadius:1,p:1}}><Typography fontWeight={700}>{test.visibility==="judgement"?"判定用ケース "+test.id:test.label}：{row?row.passed?"通過":"未通過":"未実行"}</Typography>{test.visibility==="display"&&<Typography sx={{fontSize:13,overflowWrap:"anywhere"}}>入力：{JSON.stringify(test.args)}<br/>期待：{JSON.stringify(test.expected)}{row&&<><br/>実際：{JSON.stringify(row.actual)??"—"}</>}</Typography>}{row?.error&&<Typography color="error">実行エラー：{row.error==="timeout"?"タイムアウト":row.error==="syntax"?"文法":"実行時"}</Typography>}</Box>})}
      </Stack>
    </Box>
    {ready==="error"&&<Alert severity="error" action={<Button onClick={()=>{setReady("loading");setLoadRevision(x=>x+1);}}>再読込</Button>}>Python実行環境の読み込みに失敗しました。</Alert>}
    <Button variant="contained" disabled={ready!=="ready"||running||completed||advancePending} onClick={()=>void run()}>{running?"テストを実行中":ready==="loading"?"Pythonを読み込み中":"テストを実行する"}</Button>
    <Stack direction="row" flexWrap="wrap" gap={1}>{[0,1,2,3,4].map(n=><Button key={n} disabled={running||completed||(n>0&&hints[n-1]===0)} onClick={()=>hint(n)}>ヒント{n+1}</Button>)}</Stack>
    {openHint!==null&&<Box sx={{width:"100%",maxWidth:800,p:1,border:"1px solid #e5e7eb"}}>{openHint<4?<Typography>{hintTexts[openHint]}{mode==="astar"&&openHint===1?" 優先値はg+hです。":""}</Typography>:p&&<ParsonsBoard question={{...p,fixedLineIds:undefined}} code={weightedMaterials[mode].code} onAnswer={answer=>{setOpenHint(null);onLearningEvent?.({eventType:"hint_parsons_answer",payload:{correct:answer.lineIds.join()===p.correctAnswer.lineIds.join()}});}}/>}<Button onClick={()=>setOpenHint(null)}>閉じる</Button></Box>}
    {completed&&<Alert severity="success">すべてのテストを通過しました。</Alert>}
    {completed&&<Button variant="contained" disabled={advancePending} onClick={onShowFinalResult}>単元の結果を見る</Button>}
    {/* 任意フェーズ6.5「実装の橋渡し」。型のコードはレベル別の下書きに残る。 */}
    <Dialog open={bridgeOpen} onClose={()=>setBridgeOpen(false)} maxWidth="md" fullWidth>
      <DialogTitle sx={{fontSize:20,fontWeight:900}}>{weightedBridgeText.bridgeDialogTitle}</DialogTitle>
      <DialogContent>
        {bridgeOptionalPhase&&<Box sx={{mb:2}}><OptionalPhaseNote phase={bridgeOptionalPhase}/></Box>}
        <Typography component="p" sx={{fontSize:15,lineHeight:1.7,mb:2}}>{weightedBridgeText.bridgeDialogLead}</Typography>
        <Box sx={{display:"grid",gridTemplateColumns:{xs:"1fr",md:"repeat(2, minmax(0, 1fr))"},gap:2}}>
          {(["skeleton","fill-in"] as const).map(candidate=>(
            <Box key={candidate} sx={{border:"2px solid #dbe3ef",borderRadius:3,bgcolor:"#fff",p:2.5}}>
              <Typography component="p" sx={{fontSize:18,fontWeight:900,mb:1}}>{implementationInputLevelText.levels[candidate].label}</Typography>
              <Box sx={{mb:1.5}}><WeightedLevelFillIllustration template={templates[candidate]}/></Box>
              <Typography component="p" sx={{fontSize:14,lineHeight:1.7}}>{implementationInputLevelText.levels[candidate].description}</Typography>
              <Typography component="p" sx={{fontSize:14,fontWeight:700,mb:1.5}}>{implementationInputLevelText.levels[candidate].guide}</Typography>
              <Box component="pre" aria-hidden sx={{m:0,p:1.5,height:150,bgcolor:"#f8fafc",border:"1px solid #e5e7eb",borderRadius:1.5,fontFamily:"monospace",fontSize:12.5,lineHeight:1.65,whiteSpace:"pre",overflow:"hidden",WebkitMaskImage:"linear-gradient(to right, black 88%, transparent)",maskImage:"linear-gradient(to right, black 88%, transparent)"}}>
                {templates[candidate].split("\n").slice(0,7).join("\n")}
                {templates[candidate].split("\n").length>7?"\n…":""}
              </Box>
              <Box sx={{display:"flex",justifyContent:"flex-end",mt:1.5}}>
                <Button variant="contained" disabled={running||completed||level===candidate} onClick={()=>{changeLevel(candidate);setBridgeOpen(false);setBannerDismissed(true);}}
                  sx={{minHeight:44,px:2.5,fontWeight:800,bgcolor:"#2563eb","&:hover":{bgcolor:"#1d4ed8"}}}>
                  {level===candidate?"使用中":weightedBridgeText.bridgeUseButton}
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{display:"flex",gap:2.5,alignItems:"center",mt:2}}>
          <Box component="span" sx={{display:"inline-flex",alignItems:"center",gap:0.75,fontSize:14}}>
            <Box aria-hidden sx={{width:22,height:8,borderRadius:999,bgcolor:"#94a3b8"}}/>用意されている
          </Box>
          <Box component="span" sx={{display:"inline-flex",alignItems:"center",gap:0.75,fontSize:14}}>
            <Box aria-hidden sx={{width:22,height:8,borderRadius:999,bgcolor:"#fff",border:"1.6px dashed #2563eb"}}/>自分で書く
          </Box>
        </Box>
        <Box sx={{mt:3,borderTop:"1px solid #dbe3ef",pt:2}}>
          {solutionUnlocked
            ? <Button onClick={()=>{setBridgeOpen(false);openSolution();}} sx={{minHeight:44,fontWeight:800,color:"#2563eb"}}>{weightedBridgeText.exampleButton}</Button>
            : <Typography component="p" sx={{fontSize:14}}>解法例は、テストに{SOLUTION_REVEAL_FAILURE_THRESHOLD}回つまずくと見られるようになります（現在{failedRuns}回）。ヒントと橋渡しは、いつでも使えます。</Typography>}
        </Box>
        <Box sx={{display:"flex",justifyContent:"flex-end",mt:2.5}}>
          <Button onClick={()=>setBridgeOpen(false)} sx={{minHeight:44,fontWeight:700}}>閉じる</Button>
        </Box>
      </DialogContent>
    </Dialog>
    <SolutionRevealDialog open={solutionOpen} onClose={()=>setSolutionOpen(false)} title={weightedBridgeText.exampleTitle} note={weightedBridgeText.exampleNote} program={weightedReferenceCode(mode)}/>
  </Box>;
}
function makeUnit(mode:WeightedSearchMode):LearningUnitDefinition {
  const data=weightedMaterials[mode];
  const player=(stage:"motivation"|"execution"|"mapping"):UnitPhaseView=>function PlayerView(props){return <WeightedExecutionPreview {...props} mode={mode} stage={stage}/>;};
  const assessment=(stage:Stage):UnitPhaseView=>function AssessmentView(props){return <Assessment {...props} mode={mode} stage={stage}/>;};
  const implementation:UnitPhaseView=props=><Implementation {...props} mode={mode}/>;
  return {title:data.title,phases:data.phases,views:{[data.phases[0].id]:player("motivation"),[data.phases[1].id]:player("execution"),[data.phases[2].id]:assessment("check"),[data.phases[3].id]:player("mapping"),[data.phases[4].id]:assessment("codeCheck"),[data.phases[5].id]:assessment("consolidation"),[data.phases[6].id]:implementation},resultFigure:<Box sx={{height:240,width:"100%"}}><WeightedCanvas canvas={weightedContents[mode].execution.steps.at(-1)!.canvas}/></Box>,finalResult:{title:data.title+"を修得！",closing:"最短経路探索のコードを完成させ、すべてのテストを通過しました。"}};
}
const definitions={dijkstra:makeUnit("dijkstra"),astar:makeUnit("astar")};
export function WeightedUnitPreview({mode,...props}:LearningUnitPreviewProps&{mode:WeightedSearchMode}) {return <LearningUnitPreview {...props} unit={definitions[mode]}/>;}
