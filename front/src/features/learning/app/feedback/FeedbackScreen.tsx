"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BuildIcon from "@mui/icons-material/Build";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import FlagIcon from "@mui/icons-material/Flag";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import { Alert, Box, Button, Stack, Typography } from "@mui/material";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import {
  EXPLAIN_CAPABILITY_ID,
  FeedbackObservation,
  FeedbackCandidates,
  logFeedbackV1Interaction,
  openConsultationWithTopic,
  useFeedbackV1,
  type FeedbackV1Kind,
} from "@/app/component/feedbackV1";
import { SegmentDwellTracker } from "./segmentDwell";
import { feedbackCandidates, type FeedbackGenerationStage } from "@/api/feedbackV1.api";
import { RobotFigure, type RobotState } from "@/app/component/robotFigure";
import { WaitingTipCard } from "./WaitingTipCard";
import { ExplanationChat, usePendingExplanations } from "./ExplanationChat";
import { renderCodeHighlights } from "./codeHighlights";
import { AldoThinking } from "../AldoChat";
import { playerTokens } from "../../player/player.tokens";
import { findUnitMission } from "../missionRegistry";
import { missionThumbnailFor } from "../MissionThumbnail";
import { wavePath, wavePoint } from "../unitPathGeometry";

/**
 * 段階表示（小出し）の制御。instant=true の区切りでは、区切り内の全要素が
 * 演出なしで即時に表示される。instant になるのは次のいずれか：
 * - 同じフィードバックの再表示（localStorage の訪問フラグで判定）
 * - 学習者がその区切りをタップした（先を読みたい意思として、その区切りだけ即時表示）
 * 動きを減らす設定（useReducedMotion）も各部品側で同じ「即時表示」に合流する。
 */
const StagingContext = createContext<{ instant: boolean }>({ instant: false });

const GREEN = "#16a34a";

/**
 * アルドの入り口台詞（表示側テンプレート。LLM 生成はしない）。
 * アルドの役割は「読みの入り口」：学習者と同じ側で一緒に読む仲間として、
 * 問いと注意の誘導だけを語る。学習者への評価（「よくできた」等）と本文の
 * 要約・言い換えは入れない——言った瞬間にアルドが採点者の立場に戻って
 * しまう、というのがこの設計の核（2026-12-01 夜の所有者判断）。
 * フィードバック本文（生成文）は「指導者の文書」としてカードで出し、
 * アルドの吹き出しには一切入れない。フレーミングの文章（意味づけ・誘い）
 * も文書側の提示とする。
 * 台詞は箇所ごとに複数本を用意し、結果 id から決定的に1本選ぶ（実験条件に
 * 依存しない選び方で、再表示でも同じ1本になる）。
 * 文面の全本は docs/feedback-screen-fix3-trial-2026-12-01.md に列挙する。
 */
function pickGuideLine(lines: readonly string[], seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return lines[h % lines.length];
}

/** 区切り1「今回の結果」の入り口。結果を一緒に見にいく誘い。 */
const GUIDE_LINES_RESULT: readonly string[] = [
  "結果が出たよ。僕と一緒に、最初から見ていこう。",
  "おつかれさま。今回の結果が届いたよ。一緒に見よう。",
  "さあ、結果を見てみよう。キミの取り組み、どう記録されてるかな？",
];

/** 区切り2「ゴールと現在地」の入り口。現在地への注意の誘導。 */
const GUIDE_LINES_FEEDUP: readonly string[] = [
  "ゴールはあの旗のところ。キミが今いる場所は、どこかな？",
  "キミの現在地、地図の上で確かめてみよう。",
  "あの旗まで、あとどれくらいかな。僕と一緒に見てみよう。",
];

/** 区切り3「できていること・直すところ」の入り口。記録を一緒に読む誘い。 */
const GUIDE_LINES_FEEDBACK: readonly string[] = [
  "記録には何て書いてあるかな。僕と1つずつ読んでいこう。",
  "キミの答えと記録を、並べて読んでみよう。",
  "どこが合ってて、どこがずれたのかな。記録で確かめよう。",
];

/** 区切り4「次にやること」の入り口。bridge の代わりに、学習者側の問いの形で
 *  改善のパートから次の一歩へ渡す。 */
const GUIDE_LINES_FEEDFORWARD: readonly string[] = [
  "じゃあ、この次は何をやってみようか？",
  "ここから先、キミはどう進みたい？用意されてる一歩を見てみよう。",
  "次の一歩って、どんなのかな。僕と一緒に見よう。",
];

const headingSx = {
  color: playerTokens.text, fontWeight: 700, textAlign: "center",
  fontSize: "clamp(20px, 1.8vw, 32px)", outline: "none",
} as const;

const primaryButtonSx = {
  minHeight: 48, px: 3, fontSize: 16, fontWeight: 700, whiteSpace: "nowrap",
  bgcolor: playerTokens.focus, color: playerTokens.surface,
  "&:hover": { bgcolor: playerTokens.states.processing.stroke },
} as const;

/**
 * フィードバック画面（Issue #369、#299 の実装を 2026-11-23 に再設計）。
 * フェーズのフィードバックは、ページ遷移なしの2段構成にする：
 * 第1段は称賛だけ（呼び出し側が header に渡す。終わりました＋正解数＋
 * マスコットの反応）、アニメーションを挟んで第2段のフィードバックへ進む。
 * 自動で進むのが基本で、ボタンでも進める。動きを減らす設定では自動で
 * 進まず、ボタンで進む。
 * 第2段は 2026-12-01 の seg5 試作（ブランチ feat/feedback-screen-order-trial）で
 * 分節表示（1要素1画面のスナップスクロール）に置き換えた。設計の正本は
 * brushup サンドボックスの unit-feedback-segmented。区切りは Hattie &
 * Timperley の連鎖（目標→現在地→差→行動）を学習者が辿れる形：
 *   区切り1「今回の結果」（結果＋意味づけ。praise は指導者の文書として
 *           カードで出す。適応箇所①）
 *   区切り2「ゴールと現在地」（単元ミッション＋波マップ＋現在地）
 *   区切り3「できていること・直すところ」（強み＋改善＋直すところの名指し）
 *   区切り4「次にやること」（受け直し＋次の一歩。nextGoal は「ここまで
 *           できるようになる」として行動と対でここに置く。ただし
 *           feedback-result-v4 の保存結果では生成側でゴールと指針が統合
 *           され、nextGoal は返らないため、統合欄と理由だけの表示になる。
 *           feedback-result-v5 では分離が戻り、帯も表示に戻る）
 *   区切り5 解放通知（children）＋締め
 * 区切りの見出しは目次として、内容を一目で示す名詞＋アイコン＋大きな文字に
 * する（2026-12-01 夜の所有者レビュー）。フィールド対応は
 * docs/feedback-screen-seg5-trial-2026-12-01.md を参照。
 * 区切り3の締め帯と区切り4の冒頭（bridge）の文は、生成文ではなく表示側の
 * テンプレート合成（定型文）である。学習者向けの画面文言に設計側の用語
 * （ギャップ等）は使わない。
 * 2026-12-01 の fix3（docs/feedback-screen-fix3-trial-2026-12-01.md）：
 * フィードバック本文は「指導者の文書」とし、生成文はアルドの吹き出しに
 * 一切入れない（意味づけ＝praise、誘い＝主役候補の nextStep 等のフレーミング
 * の文章も文書側の提示にする）。アルドの役割は「読みの入り口」に限定する：
 * 各区切りの入り口で、学習者と同じ側で一緒に読む仲間として、問いと注意の
 * 誘導だけを語る。台詞は表示側のテンプレート（LLM 生成はしない）で、
 * 学習者への評価と本文の要約・言い換えは入れない——言った瞬間にアルドが
 * 採点者の立場に戻ってしまうため（所有者の判断で確定した形）。台詞は
 * 箇所ごとに複数本を用意し、結果 id から決定的に1本選ぶ。
 * 演出は「目を引くこと」と「小出しにして一度に出る量を制限すること」のため。
 * 提示の間隔は、要素を1つずつ読んで認識できるペース（拍ごとに約0.8〜1.4秒、
 * 文章は文単位で文の長さに応じる）に広げ、切り替わりも緩やかにした
 * （2026-12-01 夜の所有者レビューで、約2秒/区切りは速すぎると判断）。
 * タップで即時表示、再表示では演出なしにする（StagingContext）。
 * 区切り3の証拠図は、当初 BFS の場面再生（BfsFeedbackReplay）を置いたが、
 * 本文が言及するコードが図に無く文章と一致しないため撤去し、演出は文章の
 * 段階提示（文単位の出現＋コード断片のハイライト）に振った。呼び出し側の
 * scene（記録場面）がある場合だけ、従来どおり静止図として出す。
 * 画面下部の固定バーに、常に2つのルートを並べる（2026-12-03 所有者
 * レビューで確定。従来の「推薦先が次のフェーズなら出口を出さない」
 * 「推薦以外ではバーを出さない」はこの決定で上書き）：
 * (1) 提案された方法を試す（主役候補の行動ボタン。推薦先が次のフェーズ
 * そのものの場合もこれが主ボタン）、(2) 提案を無視して次へ進む
 * （proceedLabel は呼び出し側が「{次のフェーズ名}に進む」を渡す）。
 * 候補カード内には行動ボタンを重ねて出さない。生成中・失敗時はバーが
 * 無いため、従来どおり下部に進むボタンだけを置く（生成中は非アクティブ、
 * 2026-12-02 所有者決定）。
 * フィードバックが適用されない学習者（割り当てなし等）では、
 * 称賛の段が終わるのを待ってから onUnavailable で本来の導線へ進める。
 * 2026-12-01 の fix4（docs/feedback-screen-fix4-trial-2026-12-01.md）：
 * 所有者の追加指摘への対応。文字サイズの監査（アルドの入り口台詞を本文より
 * 大きい 18px に統一、「次のパートへ」ピルの 13px をポリシー下限の 14px に、
 * 達成の条件の 14px を本文と同格の 16px に）と、文字色の監査（読ませる文字は
 * 黒に統一。text.secondary のグレー文字を撤去）。待ち時間中の表示（生成中・
 * 受け渡し）を確定した配役に揃え、生成中はアルドが一緒に待つ形で段階の台詞を
 * 出す。ホイール移動は、区切り内は原生の読みスクロール、端からはボタン移動と
 * 同じ速さで1区切りだけ進める形に調整。「自分の言葉で説明・整理する」種の
 * 推薦は、相談パネル（アルド）への接続ボタンにし、題材を文脈として渡す。
 * 2026-12-04（所有者指示）：フェーズ3・5・6では、称賛の段とフィードバックの段の
 * 間に「アルドに説明してみよう」の段（ExplanationChat）を挟む。アルドの固定の
 * 問いに答え終える（各問いで説明・分からない・あとで答えるのどれかを選ぶ）まで
 * フィードバックの生成を始めない（useFeedbackV1 の enabled）。問いが無い・
 * 取得できない場合は段を飛ばし、従来どおり称賛の段の間に生成を始める。
 */
export function FeedbackScreen({ kind, eventId, heading, header, summary, scene, nextPhaseKey, onAction, onProceed, proceedLabel, onUnavailable, children, courseId, phaseNames, phaseIndex, closingContentAvailable, explanationPhaseKey, explanationPhaseLabel }: {
  kind: Extract<FeedbackV1Kind, "phase" | "unit">;
  eventId: string;
  heading: string;
  /** 称賛ブロック。ある場合は見出しの代わりに画面の頭になる。 */
  header?: ReactNode;
  /** 第1段の結果の要約。第2段の頭に小さく引き継ぐ（連続性）。 */
  summary?: ReactNode;
  /** ログと結び付けた学習場面（呼び出し側が記録から組み立てる）。できていることの証拠として中に入る。 */
  scene?: ReactNode;
  /** 次のフェーズのキー。推薦先がこれと一致する場合は「選択」ではなく次そのものとして出す。 */
  nextPhaseKey?: string | null;
  // Called when the recommended action is clicked. Return true to handle the
  // navigation in-app (e.g. moving between phases) instead of following the link.
  onAction?: (href: string | null) => boolean;
  onProceed: () => void;
  proceedLabel: string;
  onUnavailable: () => void;
  /** 達成した大目標への次の目標の提案など、画面後段への差し込み。 */
  children?: ReactNode;
  /** 単元ミッション（区切り2の目標パネルと波マップ）を引くためのコース ID。 */
  courseId?: string;
  /** 波マップのノードラベル（フェーズ名の並び）。 */
  phaseNames?: readonly string[];
  /** フェーズフィードバックでの現在地（phaseNames と同じ添字）。単元では未指定。 */
  phaseIndex?: number;
  /** 区切り5（children）を出すかどうか。未指定なら children があれば出す。 */
  closingContentAvailable?: boolean;
  /** アルドへの説明をたずねるフェーズ（フェーズのフィードバックだけ）。問いが無ければ段を飛ばす。 */
  explanationPhaseKey?: string;
  /** 説明の段の札に出すフェーズ名。 */
  explanationPhaseLabel?: string | null;
}) {
  const pendingExplanations = usePendingExplanations(kind === "phase" ? courseId : undefined, kind === "phase" ? explanationPhaseKey : undefined);
  const [explanationDone, setExplanationDone] = useState(false);
  const explanationNeeded = !explanationDone && (pendingExplanations.status === "loading" || pendingExplanations.prompts.length > 0);
  const explanationNeededRef = useRef(explanationNeeded);
  explanationNeededRef.current = explanationNeeded;
  const { result, error, unavailable, retry, retrying } = useFeedbackV1(kind, eventId, !explanationNeeded);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  // ホイールでの区切り移動の制御（fix4）。現在位置は state の写しを ref で持ち、
  // 移動直後のクールダウンと直近のホイール時刻で「1ジェスチャ1区切り」を守る。
  const activeSectionRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const lastWheelAtRef = useRef(0);
  const proceededRef = useRef(false);
  // 区切りごとの滞在時間の記録（下の useEffect 群を参照）。
  const dwellRef = useRef<SegmentDwellTracker | null>(null);
  const sectionKeysRef = useRef<string[]>([]);
  const unavailableRef = useRef(false);
  unavailableRef.current = unavailable;
  const reduce = useReducedMotion();
  // ページ遷移なしの2段構成（header がある場合のみ）：称賛の段 → フィードバックの段。
  // 説明の段（explanation）は称賛の段の後、フィードバックの段の前。
  const [stage, setStage] = useState<"celebration" | "explanation" | "feedback">(header ? "celebration" : explanationNeeded ? "explanation" : "feedback");
  // 分節表示：画面中央の帯を横切った区切りを「見た」と記録し、現在位置にする。
  const [activeSection, setActiveSection] = useState(0);
  const [seenSections, setSeenSections] = useState<ReadonlySet<number>>(() => new Set([0]));
  // 段階表示の即時化：再表示（訪問フラグあり）では全区切りを即時表示にし、
  // タップされた区切りはその区切りだけ即時表示にする（先読みの意思表示）。
  const [revisit, setRevisit] = useState(false);
  const [rushedSections, setRushedSections] = useState<ReadonlySet<number>>(() => new Set());
  const rushSection = useCallback((idx: number) => {
    setRushedSections((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
  }, []);

  const advance = useCallback(() => {
    // フィードバックが無い場合は、称賛の段を終えてから本来の導線へ進める。
    if (unavailableRef.current) {
      if (!proceededRef.current) {
        proceededRef.current = true;
        onUnavailable();
      }
      return;
    }
    setStage(explanationNeededRef.current ? "explanation" : "feedback");
  }, [onUnavailable]);
  // 問いの読み込みが終わって問いが無かった（または答え終えた）ら、説明の段を抜ける。
  useEffect(() => {
    if (stage === "explanation" && !explanationNeeded) setStage("feedback");
  }, [stage, explanationNeeded]);
  const finishExplanation = useCallback(() => setExplanationDone(true), []);
  useEffect(() => {
    if (!header || stage !== "celebration" || reduce) return;
    // 称賛の順序演出（✓描画→成績の点灯→マスコットの反応、約2.2秒）が
    // 済んで、眺める間を置いてから進む。
    const timer = setTimeout(advance, 3400);
    return () => clearTimeout(timer);
  }, [header, stage, reduce, advance]);
  useEffect(() => {
    // header が無い従来形では、従来どおり即時に進める。
    if (unavailable && !header && !proceededRef.current) {
      proceededRef.current = true;
      onUnavailable();
    }
  }, [unavailable, header, onUnavailable]);
  useEffect(() => {
    if (stage === "feedback") {
      // 祝福の紙吹雪は段の切り替わりで収束させる（第2段は振り返りの場で、
      // 紙吹雪を持ち越すと演出の切り替わりが曖昧になる。GPT レビュー §4）。
      // header 無し（単元フィードバック）でも同じ：最終結果画面の紙吹雪が
      // 振り返りの画面に残るため、入った時点で収束させる。
      confetti.reset();
      scrollRef.current?.scrollTo({ top: 0 });
      headingRef.current?.focus();
    }
  }, [stage, header]);
  const f = result?.feedback;
  const failed = error || result?.status === "FAILED";
  // 生成中かどうか（出口ボタンの有効・無効の切り替えに使う）。結果がまだ
  // 無く、失敗も確定しておらず、受け渡し不可でも再生成中でもない間。
  // 再生成中は「一度失敗した後」なので、出口は有効なままにする
  // （2026-12-02 所有者決定）。
  const generating = !f && !failed && !unavailable && !retrying;
  const praise = f?.praise ?? null;
  // 推薦先が次のフェーズそのものなら、それは「選べる候補」ではなく次の学習
  // そのもの（GPT レビュー §5）。選択の体裁と二重の進むボタンをやめる。
  const actionPhase = f?.actionHref ? new URL(f.actionHref, "http://localhost").searchParams.get("phase") : null;
  const actionIsNext = !!actionPhase && !!nextPhaseKey && actionPhase === nextPhaseKey;
  const topCandidate = f ? feedbackCandidates(f)[0] : undefined;
  // 候補の「種」（capabilityId）は、表示用に整形された recommendations には無く、
  // REST 応答の recommendation（選択結果の写し）にだけ残る。recommendations と
  // 同じ添字で対応させる。推薦の選択・順序そのものは変えず、出し分け
  // （自分の言葉で説明する種の相談接続・fix4）にだけ使う。
  const selection = result?.recommendation ?? null;
  const candidateCapabilities: (string | null)[] = (f ? feedbackCandidates(f) : []).map((_, index) =>
    f?.recommendations ? selection?.candidates?.[index]?.capabilityId ?? null : selection?.capabilityId ?? null);
  // 下部の固定バー（2026-12-03 所有者レビューで再確定）：フィードバックが
  // ある間は常時出し、主役候補の行動（試す）と進む（無視して進む）の2ルートを
  // 並べる。候補カード内の行動ボタンはバーと重ねない（hideFirstAction）。
  // 「自分の言葉で説明する」種の候補は遷移先が無いため、バーの主ボタンは
  // 相談パネルへの接続にする。
  const showBottomBar = stage === "feedback" && !!f && !unavailable;
  const leadIsExplain = candidateCapabilities[0] === EXPLAIN_CAPABILITY_ID;

  // 区切りの組み立て（seg5）。出る区切りはデータの形で決まる。
  const mission = courseId ? findUnitMission(courseId) : undefined;
  const missionScene = courseId ? missionThumbnailFor(courseId) : null;
  const hasJourney = !!phaseNames && phaseNames.length >= 2;
  const showFeedUp = !!f && (!!mission || !!f.currentState);
  // children（区切り5：解放通知など）はフィードバック到着後の締めの区切り
  // だけで出す。生成待ちの間に出すと、結果画面とフィードバックの間に
  // 解放画面が一瞬見えてしまう（2026-12-03 所有者レビュー）。
  const showClosing = !!children && closingContentAvailable !== false;
  // 区切り3の証拠図は、呼び出し側の scene（学習者の記録場面）だけを使う。
  // 場面が無ければ図なしで、文章の段階提示だけで成立させる。
  const sections: { key: string; maxWidth: number; render: (active: boolean, instant: boolean) => ReactNode }[] = f ? [
    {
      key: "result",
      maxWidth: 760,
      render: (active) => (<>
        <SectionHeading icon={<EmojiEventsIcon sx={{ fontSize: 30, color: playerTokens.focus }} />}>今回の結果</SectionHeading>
        {header && !unavailable && <Box sx={{ textAlign: "center", mb: 2 }}>
          <Typography ref={headingRef} component="h2" tabIndex={-1} sx={{ fontSize: 18, fontWeight: 900, outline: "none" }}>あなたへの学習フィードバック</Typography>
          <Typography sx={{ fontSize: 14, mt: 0.5, color: playerTokens.text }}>今回の取り組みをもとに作成されました。</Typography>
        </Box>}
        {summary && !unavailable && <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>{summary}</Box>}
        {praise ? (<>
          <Rise active={active} delay={0.1}>
            <AldoGuide state="point">
              <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{pickGuideLine(GUIDE_LINES_RESULT, `${result?.id ?? eventId}:result`)}</Typography>
            </AldoGuide>
          </Rise>
          {/* 意味づけ（適応箇所①）は指導者の文書としてカードで出す。
              アルドの吹き出しには入れない（fix3）。feedback-result-v3 では
              意味づけは生成フィールド meaningText として称賛とは別の段落で
              カード内に出す。v2 以前の結果には無いため、その場合は段落自体を
              出さず従来どおりの表示になる。 */}
          <Rise active={active} delay={1.2}>
            <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
              {f.praiseHeadline && <Typography sx={{ fontSize: 22, fontWeight: 900, lineHeight: 1.5, mb: 1, color: playerTokens.text }}>{f.praiseHeadline}</Typography>}
              <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{praise}</Typography>
              {f.meaningText && <Typography data-feedback-framing-slot="meaning" sx={{ fontSize: 18, lineHeight: 1.8, mt: 1.5, fontWeight: 700, color: playerTokens.text }}>{f.meaningText}</Typography>}
            </Box>
          </Rise>
        </>) : (
          <Rise active={active} delay={0.15}>
            <FeedbackDelivery />
          </Rise>
        )}
      </>),
    },
    ...(showFeedUp ? [{
      key: "feedup",
      maxWidth: 960,
      render: (active: boolean) => (<>
        <SectionHeading icon={<FlagIcon sx={{ fontSize: 30, color: playerTokens.focus }} />}>ゴールと現在地</SectionHeading>
        <Rise active={active} delay={0.1}>
          <AldoGuide state="point">
            <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{pickGuideLine(GUIDE_LINES_FEEDUP, `${result?.id ?? eventId}:feedup`)}</Typography>
          </AldoGuide>
        </Rise>
        {mission && <Rise active={active} delay={1.1}><Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", overflow: "hidden", mb: 2 }}>
          {missionScene && (
            <Box sx={{ width: { xs: "100%", sm: 300 }, flexShrink: 0, height: { xs: 150, sm: "auto" }, minHeight: { sm: 176 }, overflow: "hidden", "& svg": { width: "100%", height: "100%", display: "block" } }} aria-hidden>
              {missionScene}
            </Box>
          )}
          <Box sx={{ flex: 1, minWidth: 0, px: 2.75, py: 2.25 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FlagIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
              <Typography sx={{ fontSize: 14, fontWeight: 800 }}>目標｜この単元のミッション</Typography>
            </Box>
            <Typography component="h3" sx={{ fontSize: 20, fontWeight: 900, mt: 0.75, color: playerTokens.text }}>{mission.title}</Typography>
            <Typography sx={{ fontSize: 16, lineHeight: 1.8, mt: 0.5, color: playerTokens.text }}>{mission.description}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1.5, flexWrap: "wrap" }}>
              <Typography sx={{ fontSize: 16, fontWeight: 700 }}>達成の条件：{mission.successCondition}</Typography>
              {kind === "unit" && <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, bgcolor: GREEN, color: "#fff", borderRadius: 999, px: 1.5, py: 0.5 }}>
                <CheckCircleIcon sx={{ fontSize: 18, color: "#fff" }} />
                <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>到達しました</Typography>
              </Box>}
            </Box>
          </Box>
        </Box></Rise>}
        {hasJourney && <Rise active={active} delay={2.2}><JourneyMap active={active} phaseNames={phaseNames} phaseIndex={kind === "unit" ? undefined : phaseIndex} isUnit={kind === "unit"} /></Rise>}
        {f.currentState && <Rise active={active} delay={4.4} sx={{ mt: 2 }}>
          <FeedbackCard label="現在地" body={f.currentState} />
        </Rise>}
      </>),
    }] : []),
    {
      key: "feedback",
      maxWidth: 760,
      render: (active) => {
        // 拍の積み上げ（区切りがアクティブになってからの秒数）。アルドの台詞 →
        // 強みの見出し → 強みの本文（文単位）→ 改善の見出し → 改善の本文
        // （文単位）→ 締めの帯、の順に、1つずつ読んで認識できる間隔で出す。
        // 本文の文単位の間隔は stagedDuration と同じ規則で数える。
        const strengthHeadAt = 1.2;
        const strengthBodyAt = scene ? strengthHeadAt + 2.2 : strengthHeadAt + 1.1;
        const strengthEnd = strengthBodyAt + stagedDuration(f.strength ?? "");
        const impHeadAt = f.strength ? strengthEnd + 0.9 : 1.2;
        const impBodyAt = impHeadAt + 1.1;
        const impEnd = impBodyAt + stagedDuration(f.improvement ?? "");
        const bandAt = f.improvement ? impEnd + 0.9 : strengthEnd + 0.9;
        // 入り口台詞の候補：改善の見出しがある場合は、その見出しをそのまま
        // 差し込む本も候補に加える（テンプレート合成。生成文の要約ではなく、
        // 見出しの引用として「見る場所」を暗示する）。
        const feedbackGuideLines = f.improvementHeadline
          ? [...GUIDE_LINES_FEEDBACK, `記録の『${f.improvementHeadline}』ってところ、僕も気になるな。一緒に見よう。`]
          : GUIDE_LINES_FEEDBACK;
        return (<>
        <SectionHeading icon={<FactCheckIcon sx={{ fontSize: 30, color: playerTokens.focus }} />}>できていること・直すところ</SectionHeading>
        <Rise active={active} delay={0.1}>
          {/* この区切りの入り口も笑顔系（cheer）にする。真顔（thinking）は
              使わない（2026-12-03 所有者レビュー）。 */}
          <AldoGuide state="cheer">
            <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{pickGuideLine(feedbackGuideLines, `${result?.id ?? eventId}:feedback`)}</Typography>
          </AldoGuide>
        </Rise>
        {f.strength ? (
          <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
            <Rise active={active} delay={strengthHeadAt}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CheckCircleIcon sx={{ fontSize: 20, color: GREEN }} />
                <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>できていること</Typography>
              </Box>
              {f.strengthHeadline && <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, mt: 0.75, color: playerTokens.text }}>{f.strengthHeadline}</Typography>}
            </Rise>
            {scene && <Rise active={active} delay={strengthHeadAt + 1.1} sx={{ mt: 1.5 }}>{scene}</Rise>}
            <StagedText active={active} baseDelay={strengthBodyAt} text={f.strength} sx={{ fontSize: 16, lineHeight: 1.8, mt: scene ? 1.5 : 1 }} />
          </Box>
        ) : f.explanation ? (<>
          {scene && <Rise active={active} delay={1.2} sx={{ mb: 2 }}>{scene}</Rise>}
          <Rise active={active} delay={2.2}>
            <FeedbackCard label="フィードバック" body={f.explanation} />
          </Rise>
        </>) : null}
        {f.improvement && (
          <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25, mt: 2 }}>
            <Rise active={active} delay={impHeadAt}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <BuildIcon sx={{ fontSize: 20, color: "#64748b" }} />
                <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>直すところ</Typography>
              </Box>
              {f.improvementHeadline && <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, mt: 0.75, color: playerTokens.text }}>{f.improvementHeadline}</Typography>}
            </Rise>
            <StagedText active={active} baseDelay={impBodyAt} text={f.improvement} sx={{ fontSize: 16, lineHeight: 1.8, mt: 1 }} />
          </Box>
        )}
        {/* 締めの帯：以下の文は生成文ではなく表示側のテンプレート合成（定型文）。
            名指しする点には生成側の improvementHeadline をそのまま使う。
            学習者向けの言葉にし、設計側の用語は画面に出さない。 */}
        {f.improvement && f.improvementHeadline ? (
          <Rise active={active} delay={bandAt} sx={{ mt: 2 }}><Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: "#fff", border: `2px solid ${playerTokens.focus}`, borderRadius: "16px", px: 2.75, py: 2 }}>
            <BuildIcon sx={{ fontSize: 24, color: playerTokens.focus, flexShrink: 0 }} />
            <Box>
              <Typography sx={{ fontSize: 14, fontWeight: 800, color: playerTokens.text }}>ここが、次に直すところ</Typography>
              <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, color: playerTokens.text }}>{f.improvementHeadline}</Typography>
            </Box>
          </Box></Rise>
        ) : !f.improvement && (praise || f.strength) ? (
          <Rise active={active} delay={bandAt} sx={{ mt: 2 }}><Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: playerTokens.text }}>今回は、直すところは見つかりませんでした</Typography>
          </Box></Rise>
        ) : null}
        </>);
      },
    },
    {
      key: "feedforward",
      maxWidth: 760,
      render: (active, instant) => {
        // 誘い（適応箇所②の提示位置）：主役候補の見出しは指導者の文書として
        // FeedbackCandidates の見出し位置に出す（fix3。アルドの吹き出しには
        // 入れない）。feedback-result-v3 では見出しは生成フィールド
        // inviteText が担い、nextStep（行動文）はカード内に出す。v2 以前の
        // 結果では inviteText が無いため、従来どおり nextStep が見出しになる。
        // 行動ボタンは下部の固定バーが担うため、カード内には出さない
        // （hideFirstAction はバーが出る間つねに true。2026-12-03 B4）。
        return (<>
        <SectionHeading icon={<DirectionsRunIcon sx={{ fontSize: 30, color: playerTokens.focus }} />}>次にやること</SectionHeading>
        {/* 入り口の台詞（bridge の置き換え）：区切り3から次の一歩へ渡す接続は、
            アルドの断定文ではなく、学習者と同じ側に立つ問いとして置く
            （表示側テンプレート。評価・要約は入れない）。 */}
        {(praise || f.strength) && <Rise active={active} delay={0.1}>
          <AldoGuide state="point">
            <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{pickGuideLine(GUIDE_LINES_FEEDFORWARD, `${result?.id ?? eventId}:feedforward`)}</Typography>
          </AldoGuide>
        </Rise>}
        {/* 区切り4も区切り3と同じ段階表示にする（2026-12-03 所有者レビュー
            B5）：見出しラベルを先に出し、候補の中身（案内→見出し→到達点の
            帯→行動文→理由文を文単位）は FeedbackCandidates 側の段階表示で
            読み順に出す。 */}
        <Rise active={active} delay={0.6}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
            <ArrowForwardIcon sx={{ fontSize: 20, color: playerTokens.focus }} />
            <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>次の一歩</Typography>
          </Box>
        </Rise>
        <FeedbackCandidates candidates={feedbackCandidates(f)} onAction={onAction} framing={actionIsNext ? "next" : "choice"} hideFirstAction={showBottomBar} presentation="lead" destination={f.nextGoal} inviteText={f.inviteText ?? null} candidateCapabilities={candidateCapabilities} feedbackResultId={result?.id ?? null} staged stagedActive={active} stagedInstant={instant} />
        </>);
      },
    },
    ...(showClosing ? [{
      key: "closing",
      maxWidth: 760,
      render: (active: boolean) => <ClosingReveal active={active}>{children}</ClosingReveal>,
    }] : []),
  ] : [];

  const sectionCount = sections.length;
  // 行動のボタン（推薦の行動・進む）は、最後の「次の一歩」のパートまで進むまで押せない
  // （2026-12-10 所有者指示：途中で押し間違えて、フィードバックを読まずに離れるのを防ぐ）。
  // 同じフィードバックを開き直したとき（revisit）は、最初から押せる。両条件で同じ。
  const feedforwardIndex = sections.findIndex((section) => section.key === "feedforward");
  const actionsUnlocked = revisit || feedforwardIndex < 0 || [...seenSections].some((index) => index >= feedforwardIndex);
  sectionKeysRef.current = sections.map((s) => s.key);
  const sectionKeysSignature = sectionKeysRef.current.join(",");
  useEffect(() => {
    // 新しいフィードバックが来たら、見た記録と現在位置を先頭に戻す。
    setActiveSection(0);
    setSeenSections(new Set([0]));
    setRushedSections(new Set());
    // 再表示の判定：同じ結果を一度でも表示したら訪問フラグを立て、次回からは
    // 段階表示をせず全表示にする（開き直すたびに演出を繰り返さない）。
    if (!result?.id) {
      setRevisit(false);
      return;
    }
    const key = `eq-feedback-staged-v1:${result.id}`;
    let seen = false;
    try {
      seen = window.localStorage.getItem(key) === "1";
      if (!seen) window.localStorage.setItem(key, "1");
    } catch {
      // localStorage が使えない環境では初回表示として扱う。
    }
    setRevisit(seen);
    // sectionRefs はここで消さない：ref コールバックはコミット時に添字ごとに
    // 上書きされ、直後の IntersectionObserver effect がその要素を観測する。
  }, [result?.id]);
  useEffect(() => {
    if (stage !== "feedback" || sectionCount === 0) return;
    const root = scrollRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.index ?? 0);
          setActiveSection(idx);
          setSeenSections((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
        }
      },
      // 区切りがビューポートより長い場合でも検出できるよう、画面中央の細い帯を
      // 横切った区切りを「見た／現在位置」とする（brushup seg5 と同じ方式）。
      { root, threshold: 0, rootMargin: "-45% 0px -45% 0px" },
    );
    sectionRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [stage, sectionCount, result?.id]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  /**
   * 区切りごとの滞在時間の記録（2026-12-02 所有者決定）。
   * 実験の解釈可能性のため、「どの区切りまで到達し、各区切りにどれだけ
   * 滞在したか」を FeedbackV1Interaction（type=VISIBLE_DURATION、
   * data.scope="segment"）に残す。表示・生成・条件には一切影響しない。
   * - 閲覧（viewId）ごとに集計し、flush のたびにその区切りの累計を送る。
   *   受け側は作成のみで上書きしないため、分析では (viewId, segment)
   *   ごとの最大値がその区切りの滞在時間になる（segmentDwell.ts 参照）。
   * - 計時の信号は、既存の現在位置（activeSection＝画面中央の帯を
   *   横切った区切り）をそのまま使う。生成中は区切りが無いので記録しない。
   * - flush は、区切りの切り替わり・タブが隠れたとき・ページを離れる
   *   とき・下の出口ボタンを押したとき（ボタンの onClick 側）。
   */
  useEffect(() => {
    if (!result?.id || !f) return;
    const feedbackId = result.id;
    const tracker = new SegmentDwellTracker(crypto.randomUUID(), () => performance.now(), (record) => {
      void logFeedbackV1Interaction(feedbackId, "VISIBLE_DURATION", { scope: "segment", ...record });
    });
    dwellRef.current = tracker;
    return () => {
      tracker.flushAll();
      if (dwellRef.current === tracker) dwellRef.current = null;
    };
  }, [result?.id, f]);
  useEffect(() => {
    const tracker = dwellRef.current;
    if (!tracker) return;
    if (stage !== "feedback" || !f || sectionCount === 0) {
      tracker.leave();
      return;
    }
    const keys = sectionKeysRef.current;
    const idx = Math.min(Math.max(activeSection, 0), keys.length - 1);
    const key = keys[idx];
    if (key) tracker.enter(key, idx, document.visibilityState === "visible");
    // sectionKeysSignature は区切りの並びが変わったときに追随するための依存。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, activeSection, sectionCount, sectionKeysSignature, result?.id]);
  useEffect(() => {
    const onVisibility = () => dwellRef.current?.setVisible(document.visibilityState === "visible");
    const onPageHide = () => dwellRef.current?.flushAll();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  /**
   * ホイールでの移動量の調整（fix4。所有者の実機レビュー：ボタン移動の速さは
   * 良いが、マウスホイールでは移動しすぎる、への対処）。
   * - 区切りの内側にまだ読み進める余地がある間は、原生のスクロールに任せる
   *   （1093×614 では区切りがビューポートより高い前提。通常の読みを妨げない）。
   * - 区切りの端に達した後のホイールは、原生の大きな移動量で飛ばさず、
   *   ボタン移動と同じ scrollIntoView（smooth）で次の区切りへ1つだけ進める。
   * - 連続ノッチやトラックパッドの惰性で多段スキップしないよう、移動には
   *   クールダウン（1秒）を置き、その間のホイールは飲み込む。新しい移動は
   *   直前のホイールから 200ms 以上空いた「新しいジェスチャ」でだけ始める。
   * - トラックパッドの滑らかなスクロール自体には介入しない（端に来るまでは
   *   preventDefault しない）。ピンチズーム（ctrlKey）と横方向は対象外。
   */
  useEffect(() => {
    if (stage !== "feedback" || sectionCount < 2) return;
    const root = scrollRef.current;
    if (!root) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const prevWheelAt = lastWheelAtRef.current;
      lastWheelAtRef.current = now;
      if (now < wheelLockUntilRef.current) {
        // 移動の演出中はホイールを飲み込み、原生の移動で先へ飛ばさない。
        e.preventDefault();
        return;
      }
      const idx = activeSectionRef.current;
      const el = sectionRefs.current[idx];
      if (!el) return;
      const rootRect = root.getBoundingClientRect();
      const sectionTop = el.getBoundingClientRect().top - rootRect.top + root.scrollTop;
      const sectionBottom = sectionTop + el.offsetHeight;
      const viewTop = root.scrollTop;
      const viewBottom = viewTop + root.clientHeight;
      const EPS = 2;
      const down = e.deltaY > 0;
      const atEdge = down ? viewBottom >= sectionBottom - EPS : viewTop <= sectionTop + EPS;
      if (!atEdge) return;
      const target = down ? idx + 1 : idx - 1;
      if (target < 0 || target >= sectionCount) return;
      // 端にいる間は原生の移動を止める（スナップの暴走防止）。ただし実際に
      // 進めるのは、ホイールの間隔が空いた新しいジェスチャのときだけ。
      e.preventDefault();
      if (now - prevWheelAt < 200) return;
      wheelLockUntilRef.current = now + 1000;
      sectionRefs.current[target]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [stage, sectionCount, result?.id, reduce]);

  const goToSection = (idx: number) => {
    sectionRefs.current[idx]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return <Box component="section" data-feedback-scope aria-label={heading}
    sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, p: 2, width: "100%" }}>
    <AnimatePresence mode="popLayout" initial={false}>
    {stage === "celebration" ? (
      <motion.div key="celebration" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
        {header}
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 2.6, duration: 0.4 }} style={{ display: "flex" }}>
          {/* 第1段の出口は画面の主CTAにする（GPT レビュー §1①）。自動遷移の先回り用でもある */}
          <Button variant="contained" onClick={advance} sx={primaryButtonSx}>
            今回の学びを振り返る
          </Button>
        </motion.div>
      </motion.div>
    ) : stage === "explanation" ? (
      <motion.div key="explanation" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }} transition={{ duration: 0.45 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {pendingExplanations.status === "ready" && courseId && explanationPhaseKey
          ? <ExplanationChat courseId={courseId} phaseKey={explanationPhaseKey} phaseLabel={explanationPhaseLabel}
              prompts={pendingExplanations.prompts} maxChars={pendingExplanations.maxChars} onDone={finishExplanation} />
          : <Box sx={{ width: "100%", maxWidth: 760, py: 2 }}><AldoThinking label="アルドが問いを用意しているよ。" /></Box>}
      </motion.div>
    ) : (
      <motion.div key="feedback" initial={header && !reduce ? { opacity: 0, y: 24 } : false} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, position: "relative" }}>
        {!header && <Typography ref={headingRef} component="h2" tabIndex={-1} sx={headingSx}>{heading}</Typography>}
        <Box sx={{ position: "relative", flex: 1, minHeight: 0, width: "100%" }}>
          <Box ref={scrollRef} sx={{ height: "100%", overflowY: "auto", scrollSnapType: f ? "y mandatory" : undefined, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, width: "100%" }}>
          {unavailable ? <Typography role="status">フィードバックはありません。次へ進みます。</Typography>
            : failed && !retrying ? <Stack spacing={1.5} sx={{ width: "100%", maxWidth: 640, mx: "auto" }}>
                <Alert severity="warning">フィードバックを生成できませんでした。学習は続けられます。</Alert>
                <Button variant="outlined" onClick={retry} disabled={retrying} sx={{ alignSelf: "center", minHeight: 44 }}>再生成</Button>
              </Stack>
            : !f ? <Box sx={{ display: "flex", justifyContent: "center" }}><FeedbackGenerating stage={result?.stage ?? null} /></Box>
            : <>
                <FeedbackObservation id={result.id} href={f.actionHref} candidates={feedbackCandidates(f)} />
                {sections.map((section, i) => (
                  <Box key={section.key} component="section" data-index={i}
                    ref={(el: HTMLElement | null) => { sectionRefs.current[i] = el; }}
                    onPointerDown={() => rushSection(i)}
                    sx={{ minHeight: "100%", flexShrink: 0, scrollSnapAlign: "start", scrollSnapStop: "always", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", px: 2, py: 4, position: "relative" }}>
                    <Box sx={{ width: "100%", maxWidth: section.maxWidth }}>
                      <StagingContext.Provider value={{ instant: revisit || rushedSections.has(i) }}>
                        {section.render(seenSections.has(i), revisit || rushedSections.has(i))}
                      </StagingContext.Provider>
                    </Box>
                    {i < sectionCount - 1 && (
                      <motion.div
                        animate={reduce ? undefined : { y: [0, 5, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                        style={{ position: "absolute", bottom: 14, left: 0, right: 0, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
                        {/* 次の区切りへ実際にスクロールするボタン（装飾ではない）。
                            ラベルを併記し、役割が一目で分かる形にする。 */}
                        <Box component="button" type="button" onClick={() => goToSection(i + 1)} aria-label="次のパートへ進む"
                          sx={{ display: "flex", alignItems: "center", gap: 0.25, bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: 999, pl: 1.75, pr: 1.25, py: 0.75, cursor: "pointer", pointerEvents: "auto", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.10)", "&:hover": { bgcolor: "#eef4ff" } }}>
                          <Typography sx={{ fontSize: 14, fontWeight: 800, color: playerTokens.focus }}>次のパートへ</Typography>
                          <KeyboardArrowDownIcon sx={{ fontSize: 22, color: playerTokens.focus }} />
                        </Box>
                      </motion.div>
                    )}
                  </Box>
                ))}
              </>}
          </Box>
          {f && sectionCount > 1 && (
            <Box sx={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 1.25 }}>
              {sections.map((section, i) => (
                <Box key={section.key} component="button" aria-label={`${i + 1}番目のパートへ`} onClick={() => goToSection(i)}
                  sx={{ width: i === activeSection ? 12 : 9, height: i === activeSection ? 12 : 9, borderRadius: "50%", border: "none", cursor: "pointer", p: 0,
                    bgcolor: i === activeSection ? playerTokens.focus : "#c7d3e6", transition: "all 0.25s" }} />
              ))}
            </Box>
          )}
        </Box>
        {showBottomBar && <Box sx={{ height: (f?.actionNotices?.length ? 160 : 92) + (actionsUnlocked ? 0 : 30), flexShrink: 0 }} />}
      </motion.div>
    )}
    </AnimatePresence>
    {showBottomBar && <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : 0.35, duration: 0.35 }}
      style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, backgroundColor: "#fff", borderTop: "1px solid #dbe3ef", boxShadow: "0 -4px 16px rgba(15, 23, 42, 0.06)" }}>
      {!!f?.actionNotices?.length && <Box id="feedback-common-action-notices" sx={{ maxWidth: 1060, mx: "auto", px: 2, pt: 1, maxHeight: "25vh", overflowY: "auto" }}>
        {f.actionNotices.map(notice => <Typography key={notice} sx={{ fontSize: 13, color: playerTokens.text, lineHeight: 1.45 }}>{notice}</Typography>)}
      </Box>}
      {!actionsUnlocked && <Typography data-feedback-actions-locked sx={{ maxWidth: 1060, mx: "auto", px: 2, pt: 1, fontSize: 14, fontWeight: 700, color: playerTokens.text, textAlign: "center" }}>
        最後のパート「次の一歩」まで進むと、下のボタンを押せるようになります。
      </Typography>}
      <Box sx={{ maxWidth: 1060, mx: "auto", px: 2, py: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
        {topCandidate?.actionHref ? (
          <Button variant="contained" disabled={!actionsUnlocked} sx={{ ...primaryButtonSx, flex: 1, minHeight: 52, maxWidth: 760 }}
            data-feedback-href={topCandidate.actionHref} data-feedback-candidate-id={topCandidate.candidateId} data-feedback-recommendation-cta
            aria-describedby={f?.actionNotices?.length ? "feedback-common-action-notices" : undefined}
            onClick={() => { dwellRef.current?.flushAll(); if (!onAction?.(topCandidate.actionHref) && topCandidate.actionHref) window.location.href = topCandidate.actionHref; }}>
            {topCandidate.actionLabel}
          </Button>
        ) : leadIsExplain && topCandidate ? (
          <Button variant="contained" disabled={!actionsUnlocked} sx={{ ...primaryButtonSx, flex: 1, minHeight: 52, maxWidth: 760 }}
            data-feedback-capability="explain-reasoning" data-feedback-candidate-id={topCandidate.candidateId} data-feedback-recommendation-cta
            aria-describedby={f?.actionNotices?.length ? "feedback-common-action-notices" : undefined}
            onClick={() => { dwellRef.current?.flushAll(); openConsultationWithTopic(topCandidate.nextStep, { capabilityId: candidateCapabilities[0], feedbackResultId: result?.id ?? null }); }}>
            アルドに相談する
          </Button>
        ) : null}
        <Button data-feedback-skip variant="outlined" disabled={!actionsUnlocked} onClick={() => { dwellRef.current?.flushAll(); onProceed(); }}
          sx={{ minHeight: 52, px: 2.5, fontSize: 16, fontWeight: 700, flexShrink: 0, color: playerTokens.text, borderColor: playerTokens.control }}>
          {proceedLabel}
        </Button>
      </Box>
    </motion.div>}
    {!showBottomBar && stage === "feedback" && <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ justifyContent: "center", mt: 1, flexShrink: 0 }}>
      <Button data-feedback-skip variant={f?.actionHref ? "text" : "contained"} onClick={() => { dwellRef.current?.flushAll(); onProceed(); }} disabled={generating}
        sx={f?.actionHref ? { minHeight: 48, px: 2, fontSize: 16, fontWeight: 700, color: playerTokens.control } : primaryButtonSx}>
        {proceedLabel}
      </Button>
    </Stack>}
  </Box>;
}

/**
 * 区切り内の段階表示（brushup seg5 の Rise と同じ方式）。区切りが見えたら
 * 要素ごとに間隔をあけて順に出す。間隔は「1つずつ読んで認識できる」ペース
 * （拍ごとに約0.8〜1.4秒。呼び出し側の delay の置き方で決まる）で、出現の
 * 動き自体も 0.7 秒かけて緩やかにする。一度見たら表示したまま。本文の表示に
 * タップや待機は要求しない。
 * StagingContext の instant（再表示／その区切りをタップ）と、動きを減らす
 * 設定では、最初から静止表示する。
 */
function Rise({ active, delay = 0, children, sx }: { active: boolean; delay?: number; children: ReactNode; sx?: object }) {
  const reduce = useReducedMotion();
  const { instant } = useContext(StagingContext);
  const still = reduce || instant;
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 14 }}
      animate={active || still ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: still ? 0 : 0.7, delay: still ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: "100%" }}>
      <Box sx={sx}>{children}</Box>
    </motion.div>
  );
}

/** 本文を文に分ける（「。」は前の文の末尾に残す）。 */
function splitSentences(text: string): string[] {
  return text.split(/(?<=。)/).map((s) => s.trim()).filter((s) => s.length > 0);
}

/** 次の文を出すまでの間隔（秒）。文の長さに応じて 0.8〜1.4 秒にする。 */
function sentenceBeatSec(sentence: string): number {
  return Math.min(1.4, Math.max(0.8, 0.5 + sentence.length / 75));
}

/** 文単位の段階提示で、最初の文が出てから最後の文までが出そろう時間（秒）。 */
function stagedDuration(text: string): number {
  return splitSentences(text).reduce((acc, s) => acc + sentenceBeatSec(s), 0);
}


/**
 * 本文の段階提示（文単位）。見出しの後に、本文を1文ずつ、文の長さに応じた
 * 間隔で出す。図に頼らず文章そのものの見せ方で pacing を作る（コード断片の
 * ハイライトもここで行う）。instant と動きを減らす設定では全表示。
 */
function StagedText({ active, baseDelay, text, sx }: { active: boolean; baseDelay: number; text: string; sx?: object }) {
  const reduce = useReducedMotion();
  const { instant } = useContext(StagingContext);
  const still = reduce || instant;
  const sentences = splitSentences(text);
  let cursor = baseDelay;
  const starts = sentences.map((sentence) => {
    const at = cursor;
    cursor += sentenceBeatSec(sentence);
    return at;
  });
  return (
    <Typography sx={{ overflowWrap: "anywhere", color: playerTokens.text, ...sx }}>
      {sentences.map((sentence, i) => (
        <motion.span key={i}
          initial={still ? false : { opacity: 0 }}
          animate={active || still ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : starts[i], ease: "easeOut" }}
          style={{ display: "inline" }}>
          {renderCodeHighlights(sentence)}
        </motion.span>
      ))}
    </Typography>
  );
}

/**
 * アルドの入り口台詞（各区切りの入り口）。学習者と同じ側で一緒に読む仲間
 * として、問いと注意の誘導だけを語る（pickGuideLine のテンプレート文）。
 * フィードバック本文（生成文）は指導者の文書としてカードで出し、この
 * 吹き出しには一切入れない。ポーズは入り口ごとに変えるが、評価の文脈に
 * 読める使い方はしない。
 */
function AldoGuide({ state, children }: { state: RobotState; children: ReactNode }) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2 }}>
      <RobotFigure alt="アルド" size="M" state={state} motion="float" grounding="shadow" />
      <Box sx={{ flex: 1, minWidth: 0, bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "14px", px: 2, py: 1.5 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 800, color: playerTokens.control, mb: 0.25 }}>アルド</Typography>
        {children}
      </Box>
    </Box>
  );
}

/** 区切り5の解放演出：区切りに入ったとき、通知全体がグレースケールから色づく。 */
function ClosingReveal({ active, children }: { active?: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { instant } = useContext(StagingContext);
  const still = reduce || instant;
  const seen = active ?? true;
  return (
    <motion.div
      initial={still ? false : { filter: "grayscale(1)", opacity: 0.35, y: 16 }}
      animate={seen || still ? { filter: "grayscale(0)", opacity: 1, y: 0 } : { filter: "grayscale(1)", opacity: 0.35, y: 16 }}
      transition={{ duration: still ? 0 : 0.9, delay: still ? 0 : 0.15, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/**
 * 波マップ（区切り2）。単元画面と同じ波形（unitPathGeometry）で、目標
 * （単元ミッションの旗）に対する現在地を描く。到達した道とフェーズは緑、
 * 未到達は下地＋番号、現在地は青い点線リング＋ラベル。
 * 単元フィードバックでは終点まで到達済み、フェーズでは phaseIndex の
 * ノードまで到達済みとして描く。
 */
function JourneyMap({ active, phaseNames, phaseIndex, isUnit }: { active: boolean; phaseNames: readonly string[]; phaseIndex?: number; isUnit: boolean }) {
  const reduce = useReducedMotion();
  const { instant } = useContext(StagingContext);
  const still = reduce || instant;
  const n = phaseNames.length;
  const END_T = 0.82;
  const points = phaseNames.map((_, i) => wavePoint((i / (n - 1)) * END_T));
  const first = points[0];
  const goal = wavePoint(1);
  const reachedThrough = isUnit ? n - 1 : Math.min(phaseIndex ?? -1, n - 1);
  const reachedT = reachedThrough >= 0 ? (reachedThrough / (n - 1)) * END_T : 0;
  const currentPoint = isUnit ? goal : reachedThrough >= 0 ? points[reachedThrough] : null;
  const lit = (delay: number) => ({
    initial: still ? (false as const) : { opacity: 0, scale: 0.4 },
    animate: active || still ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 },
    transition: { duration: still ? 0 : 0.5, delay: still ? 0 : delay, ease: "easeOut" as const },
  });
  const ariaLabel = isUnit
    ? `単元の道：${n}つのフェーズをすべて終え、終点の単元ミッションの旗に到達。現在地はその旗の位置`
    : `単元の道：${n}つのフェーズのうち${reachedThrough + 1}つ目まで到達。現在地は「${reachedThrough >= 0 ? phaseNames[reachedThrough] : ""}」の位置で、終点は単元ミッションの旗`;
  return (
    <Box sx={{ width: "100%" }}>
      <svg viewBox="0 20 1200 400" width="100%" role="img" aria-label={ariaLabel} style={{ display: "block" }}>
        {/* 下地の道 */}
        <path d={wavePath(1)} fill="none" stroke="#c3d4ec" strokeWidth={9} strokeLinecap="round" />
        {/* 到達した道：緑の線が到達点まで伸びる */}
        {reachedThrough >= 0 && <motion.path d={wavePath(isUnit ? 1 : reachedT)} fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round"
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: active || still ? 1 : 0 }}
          transition={{ duration: still ? 0 : 1.5, delay: still ? 0 : 0.1, ease: "easeInOut" }} />}
        {/* スタートの旗（控えめなグレー。主役の旗と取り違えない） */}
        <g opacity={0.75}>
          <line x1={first.x} y1={first.y} x2={first.x} y2={first.y - 46} stroke="#64748b" strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${first.x},${first.y - 46} ${first.x},${first.y - 22} ${first.x + 28},${first.y - 34}`} fill="#94a3b8" />
          <text x={first.x - 6} y={first.y - 56} fontSize={24} fontWeight={700} fill={playerTokens.text}
            stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>スタート</text>
        </g>
        {points.map((point, i) => {
          const reached = i <= reachedThrough;
          return (
            <g key={i}>
              <circle cx={point.x} cy={point.y} r={40} fill={playerTokens.surface} stroke="#c3d4ec" strokeWidth={5} />
              <text x={point.x} y={point.y} textAnchor="middle" dominantBaseline="central" fontSize={28} fontWeight={800}
                fill="#64748b">{i + 1}</text>
              {reached && <motion.g {...lit(0.35 + i * 0.22)} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <circle cx={point.x} cy={point.y} r={40} fill={GREEN} stroke={playerTokens.surface} strokeWidth={5} />
                <path d={`M ${point.x - 14} ${point.y} l 9 9 l 19 -21`} fill="none" stroke={playerTokens.surface}
                  strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>}
              <motion.text x={point.x} y={point.y + 72} textAnchor="middle" fontSize={21} fontWeight={700}
                fill={playerTokens.text} stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}
                initial={still ? false : { opacity: 0 }} animate={{ opacity: active || still ? 1 : 0 }}
                transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 0.35 + i * 0.22 }}>
                {phaseNames[i]}
              </motion.text>
              {!isUnit && phaseIndex === i && (
                <motion.g initial={still ? false : { opacity: 0 }} animate={{ opacity: active || still ? 1 : 0 }}
                  transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 2.1 }}>
                  <circle cx={point.x} cy={point.y} r={52} fill="none" stroke={playerTokens.focus} strokeWidth={3} strokeDasharray="6 5" />
                  <text x={point.x} y={point.y - 68} textAnchor="middle" fontSize={24} fontWeight={900} fill={playerTokens.focus}
                    stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>現在地</text>
                </motion.g>
              )}
            </g>
          );
        })}
        {/* 終点：単元ミッションの旗 */}
        <motion.g initial={still ? false : { opacity: 0, y: 8 }} animate={active || still ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: still ? 0 : 0.5, delay: still ? 0 : 1.9, ease: "easeOut" }}>
          <line x1={goal.x} y1={goal.y} x2={goal.x} y2={goal.y - 56} stroke="#475569" strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${goal.x},${goal.y - 56} ${goal.x},${goal.y - 28} ${goal.x - 32},${goal.y - 42}`} fill={playerTokens.focus} />
          <text x={goal.x + 8} y={goal.y - 68} textAnchor="end" fontSize={24} fontWeight={900} fill={playerTokens.focus}
            stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>単元ミッション</text>
        </motion.g>
        {isUnit && currentPoint && (
          <motion.g initial={still ? false : { opacity: 0 }} animate={{ opacity: active || still ? 1 : 0 }}
            transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 2.2 }}>
            <circle cx={currentPoint.x} cy={currentPoint.y} r={30} fill="none" stroke={playerTokens.focus} strokeWidth={3} strokeDasharray="6 5" />
            <text x={currentPoint.x} y={currentPoint.y + 52} textAnchor="middle" fontSize={24} fontWeight={900} fill={playerTokens.focus}
              stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>現在地</text>
          </motion.g>
        )}
      </svg>
    </Box>
  );
}

/**
 * フィードバックの受け渡し（praise が無い旧形式データ等の受け皿）。
 * フィードバック本文は指導者の文書であり、アルドはそれを「届ける」側に徹する
 * （fix3 で確定した配役）。この一文は生成文ではなく受け渡しの定型文＝アルド
 * 自身の台詞で、入り口台詞と同じ吹き出しの形（AldoGuide）で出す。本文には
 * 一切触れない。
 */
function FeedbackDelivery({ state = "point" }: { state?: "point" | "celebrate" | "thinking" }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.35 }} style={{ width: "100%" }}>
    <AldoGuide state={state}>
      <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>フィードバック、持ってきたよ。</Typography>
    </AldoGuide>
  </motion.div>;
}

/**
 * 生成待ちのアルドの台詞（表示側テンプレート。fix4 で見直し）。
 * フィードバックを作るのは指導者側で、アルドは学習者と一緒に待つ仲間として、
 * いま何が起きているかを段階で伝える（「〜してもらっている」はその役割分担の
 * 表現）。中身（評価・推薦）には先触れしない。
 * 段階はサーバーの実段階（ポーリング応答の stage）に連動する（2026-12-02
 * 所有者指示で、従来のタイマー式から変更）。stage は生成側の呼び出し記録
 * （完了した呼び出し）から導かれるため、「いまその段階の真っ最中」ではなく
 * 「直近に終わった段階」の表示になる。自動リトライで段階が巻き戻れば、
 * 台詞も正直に追随する（単調なクランプはしない）。
 * 時間ベースで残すのは長待ちの声かけだけ：同じ段階が約60秒続いたら出す。
 */
const GENERATING_LINE_BY_STAGE: Record<FeedbackGenerationStage, string> = {
  preparing: "待っててね。今、キミの学習の記録を確認してもらっているよ。",
  analysis: "待っててね。今、キミの学習の記録を確認してもらっているよ。",
  selection: "もう少しだよ。記録に合わせて、文章を整えてもらっているよ。",
  validation: "あと少しだよ。できた文章に間違いがないか、最後の確認をしてもらっているよ。",
};
const GENERATING_LONG_WAIT_LINE = "少し時間がかかっているね。準備ができたら、僕が持ってくるよ。";
const GENERATING_LONG_WAIT_MS = 60_000;

function FeedbackGenerating({ stage }: { stage: FeedbackGenerationStage | null }) {
  const effectiveStage: FeedbackGenerationStage = stage ?? "preparing";
  const [longWait, setLongWait] = useState(false);
  useEffect(() => {
    setLongWait(false);
    const t = setTimeout(() => setLongWait(true), GENERATING_LONG_WAIT_MS);
    return () => clearTimeout(t);
  }, [effectiveStage]);
  const line = longWait ? GENERATING_LONG_WAIT_LINE : GENERATING_LINE_BY_STAGE[effectiveStage];
  return <Box role="status" sx={{ width: "100%", maxWidth: 640, py: 2 }}>
    {/* 待ち時間のアルドは真顔（thinking）ではなく、わくわくした表情
        （celebrate）で一緒に待つ（2026-12-03 所有者レビュー）。 */}
    <AldoGuide state="celebrate">
      <motion.div key={line} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <Typography sx={{ fontSize: 18, lineHeight: 1.8, color: playerTokens.text }}>{line}</Typography>
      </motion.div>
    </AldoGuide>
    {/* 待ち時間の読み物（2026-12-02）：出典つきの IT の小ネタ。待ち台詞の
        下に同じ列（最大幅 640）で置く。生成が終われば待ち表示ごと消える。 */}
    <Box sx={{ mt: 2.5 }}>
      <WaitingTipCard />
    </Box>
  </Box>;
}

/** 節ごとのアイコン（役割の見分け。色は意味の統一に従う：緑=できている、青=現在地）。 */
const SECTION_ICONS: Record<string, ReactNode> = {
  "現在地": <MyLocationIcon sx={{ fontSize: 20, color: playerTokens.focus }} />,
  "できていること": <CheckCircleIcon sx={{ fontSize: 20, color: "#16a34a" }} />,
  "直すところ": <BuildIcon sx={{ fontSize: 20, color: "#64748b" }} />,
};

/** 区切りの見出し（目次）。このパートが何の話かを、内容を示す名詞とアイコンで
 *  一目で分かるようにする。本文より明確に大きい文字にする。 */
function SectionHeading({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2.5 }}>
    <Box sx={{ display: "flex", flexShrink: 0 }} aria-hidden>{icon}</Box>
    <Typography component="h3" sx={{ fontSize: "clamp(21px, 2vw, 26px)", fontWeight: 900, color: playerTokens.text, lineHeight: 1.4 }}>{children}</Typography>
  </Box>;
}

/** フィードバック本文のカード。文章の役割（節）ごとに1枚にし、本文の受け皿を広く取る。
 *  headline（生成側の要点文）は節の入口の1文として置き、本文は畳まずに続けて出す。 */
function FeedbackCard({ label, body, headline }: { label: string; body: string; headline?: string | null }) {
  const icon = SECTION_ICONS[label];
  return <Box sx={{ bgcolor: "#fff", border: "1px solid #dbe3ef", borderRadius: "16px", px: 2.75, py: 2.25 }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
      {icon}
      <Typography sx={{ fontSize: 16, fontWeight: 800, color: playerTokens.control }}>{label}</Typography>
    </Box>
    {headline && <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, mb: 0.5, color: playerTokens.text }}>{headline}</Typography>}
    <Typography sx={{ fontSize: 16, lineHeight: 1.8, overflowWrap: "anywhere", color: playerTokens.text }}>{body}</Typography>
  </Box>;
}
