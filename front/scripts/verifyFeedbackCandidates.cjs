const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const ts=require('typescript'), React=require('react'), {renderToStaticMarkup}=require('react-dom/server');
const source=fs.readFileSync(path.resolve(__dirname,'../src/app/component/feedbackV1.tsx'),'utf8');
const records=[], effects=[], listeners=new Map(), storage=new Map();
const candidates=[{candidateId:'candidate-1',nextStep:'図で追う',reason:'順序を確かめるため',actionLabel:'図を見る',actionHref:'/learn?phase=one'},
  {candidateId:'candidate-2',nextStep:'別の図で追う',reason:'違いを確かめるため',actionLabel:'別の図を見る',actionHref:'/learn?phase=two'},
  {candidateId:'candidate-3',nextStep:'理由を頭の中で整理する',reason:'規則を結びつけるため',actionLabel:'整理する',actionHref:null}];
const nodes=candidates.map(c=>({getAttribute:()=>c.candidateId}));
const scope={querySelectorAll:selector=>selector.startsWith("[data-feedback-candidate-id]") ? nodes : []};
const marker={closest:()=>scope};
let mockHooks=false, observer;
const exportsObject={};
const auth={currentUser:{getIdToken:async()=>'fixture-token'}};
const document={visibilityState:'visible',addEventListener:(name,fn)=>listeners.set(name,fn),removeEventListener:()=>{}};
const window={addEventListener(){},removeEventListener(){},location:{origin:'https://fixture.invalid',href:'https://fixture.invalid/learn',search:''}};
const sessionStorage={setItem:(key,value)=>storage.set(key,value),getItem:key=>storage.get(key)||null,removeItem:key=>storage.delete(key)};
vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText,{
  exports:exportsObject, document, window, sessionStorage, URL, URLSearchParams, performance, crypto:require('node:crypto').webcrypto,
  IntersectionObserver:class {constructor(callback){observer={callback};}observe(){}disconnect(){}},
  require:name=>{
    if(name==='react')return {...React,
      useRef:value=>{const reference=mockHooks ? ()=>({current:value===null?marker:value}) : React.useRef;return reference(value);},
      useEffect:fn=>{const effect=mockHooks ? callback=>effects.push(callback) : React.useEffect;return effect(fn);},
    };
    if(name==='@/lib/firebase')return {auth};
    if(name==='firebase/auth')return {};
    if(name==='@/lib/fetcher')return {fetcher:async(url,options)=>{records.push(JSON.parse(options.body));}};
    if(name==='@/api/feedbackV1.api')return {};
    // 任意フェーズのカタログ引き（2026-11-28）はフィクスチャの対象キーでは該当なしとして扱う。
    if(name==='@/features/learning/unit/optionalPhases')return {findOptionalPhase:()=>undefined};
    if(name==='@/features/learning/unit/OptionalPhaseNote')return {OptionalPhaseNote:()=>null,OptionalPhaseChip:()=>null};
    if(name==='next/link')return {__esModule:true,default:({children,...props})=>React.createElement('a',props,children)};
    return require(name);
  },
});
async function main(){
  for(const n of [1,2,3]){
    const html=renderToStaticMarkup(React.createElement(exportsObject.FeedbackCandidates,{candidates:candidates.slice(0,n)}));
    assert.ok(html.includes('取り組むかどうかは自分で選べます。'));
    assert.equal((html.match(/<article/g)||[]).length,n);
    assert.equal((html.match(/<a /g)||[]).length,Math.min(n,2),'offline suggestion is useful text, no fake button/link');
  }
  candidates[1].actionHref=candidates[0].actionHref; // 同じ遷移先でも選んだ候補IDを区別する。
  mockHooks=true;
  exportsObject.FeedbackObservation({id:'feedback',href:candidates[0].actionHref,candidates});effects.shift()();
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(records.filter(r=>r.type==='PRESENTED').map(r=>r.data.candidateId),candidates.map(c=>c.candidateId));
  observer.callback([{target:nodes[1],isIntersecting:true}]);
  const anchor={getAttribute:name=>name==='href'?candidates[1].actionHref:null,hasAttribute:()=>false,closest:()=>({getAttribute:()=>candidates[1].candidateId})};
  listeners.get('click')({target:{closest:()=>anchor}});
  await new Promise(resolve=>setImmediate(resolve));
  const clicked=records.find(r=>r.type==='CLICKED');
  assert.equal(clicked.data.candidateId,'candidate-2');
  assert.equal(clicked.data.expected,'/learn?phase=one','shared routes keep the selected candidate identity');
  assert.deepEqual(clicked.data.notSelectedCandidateIds,['candidate-1','candidate-3']);
  assert.equal(JSON.parse(storage.get('feedback-v1-pending')).candidateId,'candidate-2');
  const external={getAttribute:name=>name==='href'?candidates[0].actionHref:null,hasAttribute:()=>false,closest:()=>null};
  listeners.get('click')({target:{closest:()=>external}});
  await new Promise(resolve=>setImmediate(resolve));
  const ambiguous=records.find(r=>r.type==='NAVIGATION_SELECTED' && !r.data.skipped);
  assert.equal(ambiguous.data.candidateId,null,'a shared URL without candidate ID must not be assigned to the first candidate');
  assert.equal(ambiguous.data.notSelectedCandidateIds.length,0,'unknown candidate choice is not explicit non-selection');
  const skip={getAttribute:()=>null,hasAttribute:name=>name==='data-feedback-skip',closest:()=>null};
  listeners.get('click')({target:{closest:()=>skip}});
  await new Promise(resolve=>setImmediate(resolve));
  const skipped=records.find(r=>r.type==='NAVIGATION_SELECTED' && r.data.skipped);
  assert.equal(skipped.data.skipped,true);assert.equal(skipped.data.notSelectedCandidateIds.length,3);
  exportsObject.FeedbackDestination({ready:true,targetId:'two',actualRoute:'/learn?phase=one'});effects.shift()();effects.shift()();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(records.find(r=>r.type==='ARRIVED').data.candidateId,'candidate-2');
  assert.equal(storage.has('feedback-v1-pending'),false);
  assert.deepEqual(records.filter(r=>r.type==='VIEWED').map(r=>r.data.candidateId),['candidate-2'],'offscreen candidates are not viewport-observed');
  const route='/quest-board/post-1?returnCourse=course-origin#reply';
  const candidate={...candidates[0],candidateId:'C8',actionId:22,actionHref:route};
  const recommendationButton={getAttribute:name=>name==='data-feedback-href'?route:null,
    hasAttribute:name=>name==='data-feedback-recommendation-cta',closest:()=>({getAttribute:()=>candidate.candidateId})};
  const arrive = () => {
    listeners.get('click')({target:{closest:()=>recommendationButton}});
    window.location.href='https://fixture.invalid'+route;
    window.location.search='?returnCourse=course-origin';
    exportsObject.FeedbackDestination({ready:true,targetId:'post-1'});
    const cleanup=effects.shift()(); effects.shift()(); return cleanup;
  };
  exportsObject.FeedbackObservation({id:'experiment2',href:route,candidates:[candidate]});effects.shift()();
  let leave=arrive();
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(records.some(r=>r.type==='CLICKED'&&r.data.explicitRecommendationCta&&r.data.candidateId==='C8'));
  assert.equal(records.filter(r=>r.type==='ACTION_STARTED').length,0,'arrival is not a reply draft');
  leave();
  window.location.href='https://fixture.invalid/quest-board/post-1#reply';window.location.search='';
  exportsObject.recordFeedbackActionStarted('board-reply-draft',{actionIds:[22],targetId:'post-1'});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(records.filter(r=>r.type==='ACTION_STARTED').length,0,'ordinary return to the same post is not attributed');
  leave=arrive();
  exportsObject.recordFeedbackActionStarted('board-reply-draft',{actionIds:[22],targetId:'post-2'});
  exportsObject.recordFeedbackActionStarted('board-reply-draft',{actionIds:[22],targetId:'post-1'});
  exportsObject.recordFeedbackActionStarted('board-reply-draft',{actionIds:[22],targetId:'post-1'});
  await new Promise(resolve=>setImmediate(resolve));
  const started=records.filter(r=>r.type==='ACTION_STARTED');
  assert.equal(started.length,1,'the first observed action, never a mismatched target or duplicate');
  assert.ok(records.some(r=>r.type==='CLICKED'&&r.data.choiceId===started[0].data.choiceId));
  leave();
  // 価値づけ2枠の表示時間（2026-12-08）：前後の tick の両方で読めた区間だけを数え、
  // 止まっていた時計・pause をまたぐ区間は数えない。送るのは (viewId, slot) の累計。
  let clock=0; const sent=[];
  const dwell=new exportsObject.FramingDwellTracker('view-1',()=>clock,record=>sent.push({...record}));
  const at=(ms,slots)=>{clock=ms;dwell.tick(new Set(slots));};
  at(0,['meaning']); at(150,['meaning']); at(300,['meaning','invite']); at(450,['invite']);
  assert.deepEqual(sent,[{viewId:'view-1',slot:'meaning',durationMs:300}],'meaning counts only intervals readable at both ends and is sent when it leaves');
  at(600,['invite']); dwell.pause(); clock=60_000; dwell.tick(new Set(['invite'])); at(60_150,['invite']);
  at(70_150,['invite']);
  dwell.flush();
  assert.deepEqual(sent.at(-1),{viewId:'view-1',slot:'invite',durationMs:1450},'pause restarts the clock and a stalled timer adds at most 1s');
  const before=sent.length; dwell.flush();
  assert.equal(sent.length,before,'flush without new time sends nothing');
  console.log('PASS: candidate SSR, presentation/click/arrival/start separation, same route identity, and no stale start attribution');
}
void main().catch(e=>{console.error(e);process.exitCode=1;});
