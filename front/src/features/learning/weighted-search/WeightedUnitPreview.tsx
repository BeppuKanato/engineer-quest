"use client";
import { Alert, Box, Button, Typography, Stack } from "@mui/material";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps, type UnitPhaseView } from "../unit/LearningUnitPreview";
import { weightedMaterials } from "./content";
import { WeightedQuestionFigure } from "./WeightedQuestionFigure";
import { WeightedCanvas, WeightedExecutionPreview, WeightedMappingCanvas, weightedContents } from "./WeightedExecutionPreview";
import { WeightedCheckPreview } from "./WeightedCheckPreview";
import { WeightedCodeCheckPreview } from "./WeightedCodeCheckPreview";
import { WeightedImplementationPreview } from "./program/WeightedImplementationPreview";
import { activeQuestion, advanceAssessment, answerQuestion, assessmentComplete, assessmentEvidence, createAssessmentState, type AssessmentAnswer, type AssessmentContent } from "../assessment/assessment";
import { useAssessmentObservation } from "../instrumentation/useAssessmentObservation";
import { AnswerFeedbackNotice, useAssessmentFeedback } from "../assessment/AnswerFeedback";
import { LearningReviewDialog } from "../review/LearningReviewDialog";
import type { WeightedSearchMode } from "../graphs/weightedSearch";
import { playerTokens } from "../player/player.tokens";
type PhaseProps=ComponentProps<UnitPhaseView>;
/** フェーズ3・5は共通シェル（CheckPhaseShell / CodeCheckPhaseShell）へ移行済み。ここに残るのはフェーズ6専用の組み立て。 */
type Stage="consolidation";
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
  const source=weightedContents[mode].mapping;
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
    {review&&<LearningReviewDialog content={source} stepIds={question.reviewStepIds} renderCanvas={canvas=><WeightedMappingCanvas canvas={canvas}/>} onClose={()=>setReview(false)} onLearningEvent={onLearningEvent} active={active}/>}
  </Box>;
}
function makeUnit(mode:WeightedSearchMode):LearningUnitDefinition {
  const data=weightedMaterials[mode];
  const player=(stage:"motivation"|"execution"|"mapping"):UnitPhaseView=>function PlayerView(props){return <WeightedExecutionPreview {...props} mode={mode} stage={stage}/>;};
  const checkView:UnitPhaseView=function CheckView(props){return <WeightedCheckPreview {...props} mode={mode}/>};
  const codeCheckView:UnitPhaseView=function CodeCheckView(props){return <WeightedCodeCheckPreview {...props} mode={mode}/>};
  const assessment=(stage:Stage):UnitPhaseView=>function AssessmentView(props){return <Assessment {...props} mode={mode} stage={stage}/>;};
  const implementation:UnitPhaseView=props=><WeightedImplementationPreview {...props} mode={mode}/>;
  return {title:data.title,phases:data.phases,views:{[data.phases[0].id]:player("motivation"),[data.phases[1].id]:player("execution"),[data.phases[2].id]:checkView,[data.phases[3].id]:player("mapping"),[data.phases[4].id]:codeCheckView,[data.phases[5].id]:assessment("consolidation"),[data.phases[6].id]:implementation},resultFigure:<Box sx={{height:240,width:"100%"}}><WeightedCanvas canvas={weightedContents[mode].execution.steps.at(-1)!.canvas}/></Box>,finalResult:{title:data.title+"を修得！",closing:"最短経路探索のコードを完成させ、すべてのテストを通過しました。"}};
}
const definitions={dijkstra:makeUnit("dijkstra"),astar:makeUnit("astar")};
export function WeightedUnitPreview({mode,...props}:LearningUnitPreviewProps&{mode:WeightedSearchMode}) {return <LearningUnitPreview {...props} unit={definitions[mode]}/>;}
