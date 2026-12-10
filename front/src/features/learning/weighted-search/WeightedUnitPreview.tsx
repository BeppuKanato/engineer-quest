"use client";
import { Box} from "@mui/material";
import type { ComponentProps} from "react";
import { LearningUnitPreview, type LearningUnitDefinition, type LearningUnitPreviewProps, type UnitPhaseView} from "../unit/LearningUnitPreview";
import { weightedMaterials} from "./content";
import { WeightedConsolidationFigure} from "./WeightedQuestionFigure";
import { WeightedCanvas, WeightedExecutionPreview, WeightedMappingCanvas, weightedContents} from "./WeightedExecutionPreview";
import { WeightedCheckPreview} from "./WeightedCheckPreview";
import { WeightedCodeCheckPreview} from "./WeightedCodeCheckPreview";
import { WeightedImplementationPreview} from "./program/WeightedImplementationPreview";
import { assessmentEvidence, type AssessmentContent} from "../assessment/assessment";
import { ConsolidationShell, type ConsolidationShellConfig} from "../consolidation/ConsolidationShell";
import type { UnitPhaseSummary} from "../unit/unit.types";
import type { WeightedSearchMode} from "../graphs/weightedSearch";
type PhaseProps=ComponentProps<UnitPhaseView>;
type WeightedQuestion=AssessmentContent["questions"][number];
type MappingCanvas=Parameters<typeof WeightedMappingCanvas>[0]["canvas"];

/**
* フェーズ6（応用問題）は他単元と同じ共通シェル（ConsolidationShell）へ寄せた
* （2026-12-03 G3/G5/G7）。独自実装だった画面（ボタン配置・小さい図・
* 「正解です。」の二重表示・独自の終了画面）を廃し、器は共通、差は
* 題材データと設問図（WeightedConsolidationFigure）だけにする。
* 復習教材はフェーズ4（対応づけ）の再生で、従来どおり。
*/
function WeightedConsolidationView({mode,...props}:PhaseProps & {mode:WeightedSearchMode}) {
const raw=weightedMaterials[mode].consolidation;
const content={...raw,
reviewLabel:"💡 基本例の動き・コードをもう一度見る",
completion:"理解の状況が確認できました。それではに進み、自分の手でコードを完成させましょう！"};
const config:ConsolidationShellConfig<typeof content,WeightedQuestion,UnitPhaseSummary,MappingCanvas>={
content,
sectionLabel:`${weightedMaterials[mode].title}の応用問題`,
Figure:({question})=><WeightedConsolidationFigure mode={mode} question={question}/>,
reviewContent:weightedContents[mode].mapping,
renderReviewCanvas:canvas=><WeightedMappingCanvas canvas={canvas}/>,
buildSummary:(diagnosis,session)=>({
assessmentEvidence:assessmentEvidence(content,session),
firstAttemptCorrect:diagnosis.correct,
totalQuestions:diagnosis.total,
}),
};
return <ConsolidationShell config={config} {...props}/>;
}
function makeUnit(mode:WeightedSearchMode):LearningUnitDefinition {
const data=weightedMaterials[mode];
const player=(stage:"motivation"|"execution"|"mapping"):UnitPhaseView=>function PlayerView(props){return <WeightedExecutionPreview {...props} mode={mode} stage={stage}/>;};
const checkView:UnitPhaseView=function CheckView(props){return <WeightedCheckPreview {...props} mode={mode}/>};
const codeCheckView:UnitPhaseView=function CodeCheckView(props){return <WeightedCodeCheckPreview {...props} mode={mode}/>};
const consolidationView:UnitPhaseView=function ConsolidationView(props){return <WeightedConsolidationView {...props} mode={mode}/>;};
const implementation:UnitPhaseView=props=><WeightedImplementationPreview {...props} mode={mode}/>;
return {title:data.title,phases:data.phases,views:{[data.phases[0].id]:player("motivation"),[data.phases[1].id]:player("execution"),[data.phases[2].id]:checkView,[data.phases[3].id]:player("mapping"),[data.phases[4].id]:codeCheckView,[data.phases[5].id]:consolidationView,[data.phases[6].id]:implementation},resultFigure:<Box sx={{height:240,width:"100%"}}><WeightedCanvas canvas={weightedContents[mode].execution.steps.at(-1)!.canvas}/></Box>,finalResult:{title:data.title+"を修得！",closing:"最短経路探索のコードを完成させ、すべてのテストを通過しました。"}};
}
const definitions={dijkstra:makeUnit("dijkstra"),astar:makeUnit("astar")};
export function WeightedUnitPreview({mode,...props}:LearningUnitPreviewProps&{mode:WeightedSearchMode}) {return <LearningUnitPreview {...props} unit={definitions[mode]}/>;}
