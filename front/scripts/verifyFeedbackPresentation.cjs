const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const ts = require('typescript');
const feedback = { achievementMeaning: '成果の意味づけ', achievementMeaningHeadline: '意味づけ見出し', praise: '具体的な称賛', praiseHeadline: '成果見出し', strength: '根拠ある理解', strengthHeadline: '理解見出し', improvement: '見直す点', currentState: '現在の事実', nextGoal: '次の到達点', invitationHeadline: '誘い見出し', invitation: '次の学びへの誘い', actionHref: '/learn?phase=next', recommendations: [{ candidateId: 'C1', nextStep: '承認された行動', reason: '教育的理由', actionLabel: '学習へ進む', actionHref: '/learn?phase=next' }] };
let state = { result: { id: 'fixture', feedback }, unavailable: false };
const rowInitials = [];
const wrapper = tag => function MotionStub({ children, initial, animate, transition, exit, ...props }) {
  void animate; void transition; void exit;
  if (tag === 'div' && props.style?.paddingBottom) rowInitials.push(initial);
  return React.createElement(tag, props, children);
};
function load(file, extra = {}) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(__dirname, '../src/features/learning/app/feedback', file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText, { exports, URL, setTimeout, clearTimeout, require: name => {
    if (name in extra) return extra[name];
    if (name === 'framer-motion') return { motion: { div: wrapper('div') }, AnimatePresence: ({children}) => children, useReducedMotion: () => false };
    if (name === 'canvas-confetti') return { __esModule: true, default: { reset() {} } };
    if (name === '@/app/component/robotFigure') return { RobotFigure: ({alt}) => React.createElement('span', null, alt) };
    if (name === '../../player/player.tokens') return { playerTokens: { text: '#111', focus: '#2563eb', control: '#111', surface: '#fff', states: { processing: { stroke: '#123' } } } };
    if (name === '@/api/feedbackV1.api') return { feedbackCandidates: f => f.recommendations ?? [] };
    if (name === '@/app/component/feedbackV1') return { useFeedbackV1: () => state, FeedbackObservation: () => null, FeedbackCandidates: ({ candidates, hideFirstAction }) => React.createElement('article', null, candidates[0]?.nextStep, candidates[0]?.reason, !hideFirstAction && React.createElement('button', null, candidates[0]?.actionLabel)) };
    return require(name);
  } });
  return exports;
}
const { FeedbackEvidence } = load('FeedbackEvidence.tsx');
const { FeedbackScreen } = load('FeedbackScreen.tsx', { './FeedbackEvidence': { FeedbackEvidence } });
const props = { kind: 'unit', eventId: 'unit', heading: '振り返り', onProceed() {}, onUnavailable() {}, proceedLabel: '結果に戻る', summary: React.createElement('span', null, '正解数') };
const render = more => renderToStaticMarkup(React.createElement(FeedbackScreen, {...props, ...more}));
const html = render();
const order = ['成果の意味づけ', '具体的な称賛', '正解数', '現在の事実', '根拠ある理解', '見直す点', '次の到達点', '次の学びへの誘い', '承認された行動', '学習へ進む'];
for (let i=1; i<order.length; i++) assert(html.indexOf(order[i-1]) < html.indexOf(order[i]), order.join(' → '));
assert(rowInitials.every(initial => initial.opacity === undefined), 'row content is never hidden while animation waits');
assert.equal((html.match(/アルド ·/g) || []).length, 2);
assert.equal((render({ kind: 'phase', nextPhaseKey: 'next' }).match(/学習へ進む/g) || []).length, 1, 'fixed action bar must not duplicate CTA');
state = { result: { id: 'legacy', feedback: { ...feedback, praise: undefined, achievementMeaning: undefined, achievementMeaningHeadline: undefined, strength: undefined, improvement: undefined, currentState: null, invitation: undefined, explanation: '旧フィードバック' } } };
assert(render().includes('旧フィードバック'));
state = { result: null };
assert(render().includes('フィードバックを準備しています'));
assert(render().includes('結果に戻る'));
state = { result: null, error: true };
assert(render().includes('再生成'));
assert(render().includes('結果に戻る'));
state = { result: null, unavailable: true };
assert(render().includes('次へ進みます'));
state = { result: { id: 'fixture', feedback } };
assert(render({ header: React.createElement('div', null, '既存の祝福') }).includes('今回の学びを振り返る'));
const snapshot = { concepts: [{ label: '概念', evidence: [
  { phaseKey: 'one', assessmentId: 'check', questionId: 'q1', questionLabel: '記録された問題', retried: true, first: {correct:false}, latest: {correct:true} },
  { phaseKey: 'two', assessmentId: 'check', questionId: 'q2', questionLabel: '別フェーズ', retried: false, first: null, latest: {correct:false} },
  { phaseKey: 'one', questionId: 'unknown', latest: null },
] }] };
const evidence = renderToStaticMarkup(React.createElement(FeedbackEvidence, {snapshot, phaseKey:'one'}));
assert(evidence.includes('初回：不正解 →'));
assert(evidence.includes('直近の解答：正解'));
assert(!evidence.includes('別フェーズ'));
assert.equal(renderToStaticMarkup(React.createElement(FeedbackEvidence, {snapshot:null})), '');
console.log('PASS: feedback reading order, two Aldo comments, visible content, one next-phase CTA, legacy/loading/error/unavailable/celebration states, phase-scoped recorded evidence');
