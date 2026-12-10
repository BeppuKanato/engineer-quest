"use client";
import { useEffect, useState, useRef } from "react";
import { Alert, Box, Button, Paper, Stack, Typography } from "@mui/material";
import FlagIcon from "@mui/icons-material/Flag";
import Link from "next/link";
import { findOptionalPhase } from "@/features/learning/unit/optionalPhases";
import { OptionalPhaseNote } from "@/features/learning/unit/OptionalPhaseNote";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getFeedbackV1, retryFeedbackV1, feedbackCandidates, type FeedbackCandidate, type FeedbackV1Result } from "@/api/feedbackV1.api";
export type { FeedbackV1Result } from "@/api/feedbackV1.api";
import { ApiError, fetcher } from "@/lib/fetcher";

// Keep target/state identifiers, never copy shared code/body or arbitrary query text into telemetry.
function canonicalRoute(route: string) {
  const url = new URL(route, window.location.origin);
  if (url.origin !== window.location.origin) return url.origin;
  const params = new URLSearchParams();
  for (const key of ["cardId", "focus", "category", "missionId", "courseId", "phase", "review", "targetId", "new", "returnCourse", "returnPhase"]) {
    const value = url.searchParams.get(key); if (value !== null) params.set(key, value);
  }
  return url.pathname + (params.size ? `?${params.toString()}` : "") + url.hash;
}

type Result = FeedbackV1Result;
export type FeedbackV1Kind = "mission" | "create" | "phase" | "unit";

/**
 * 試作用の表示確認フィクスチャ（ブランチ feat/feedback-screen-order-trial 専用の足場）。
 * 環境変数 NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE のときだけ、認証と API を経由せず
 * feedback-result-v2 の構造化セクションを持つ固定結果を返す。実画面で新しい並びを
 * 確認するためのもので、本採用の際はこの節ごと取り除く。
 * モードは4つ：
 *   "1"      改善点あり（誤答を含むケース。文面は brushup サンドボックスの
 *            BFS 単元フィクスチャと同一にし、表示だけを比較できるようにする）
 *   "no-gap" 改善点なし（improvement / improvementHeadline が null。全問初回正解の
 *            ケースとして praise / strength を書き、推薦は次の到達点へ進む行動にする。
 *            seg5 試作のギャップなし表示を確認するため）
 *   "generating" 生成中（status=GENERATING、feedback=null。待ち時間中の表示を
 *            確認するため。stage は analysis＝記録の確認の台詞）
 *   "generating-selection" 生成中・stage=selection（文章の整えの台詞）
 *   "generating-validation" 生成中・stage=validation（最後の確認の台詞）
 *   "explain" 主役候補が「自分の言葉で説明・整理する」種（capabilityId=
 *            explain-reasoning の self_action。actionHref は null）のケース。
 *            相談パネルへの接続（fix4）を確認するため、recommendation に
 *            capabilityId の並びも持たせる
 *   "v3"     feedback-result-v3 のケース。"1" と同じ本文に、2スロット
 *            （meaningText=意味づけ／inviteText=誘い）を持たせる。区切り1の
 *            意味づけ段落と区切り4の誘い見出しの表示確認用。それ以外の
 *            モードは v2 形式（両スロット無し）のまま、従来表示の確認に使う
 */
const TRIAL_FIXTURE_MODE = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE : undefined;
const TRIAL_FIXTURE_ENABLED = TRIAL_FIXTURE_MODE === "1" || TRIAL_FIXTURE_MODE === "no-gap" || TRIAL_FIXTURE_MODE === "generating" || TRIAL_FIXTURE_MODE === "generating-selection" || TRIAL_FIXTURE_MODE === "generating-validation" || TRIAL_FIXTURE_MODE === "explain" || TRIAL_FIXTURE_MODE === "v3";
const TRIAL_FIXTURE_RESULT: FeedbackV1Result = (() => {
  const learnBase = "/courses/roadmap/course-algorithm-breadth-first-search-v1/learn";
  const candidate1 = {
    candidateId: "candidate-1",
    nextStep: "動きの確認問題を開いて、「Cを取り出して調べたあと、キューに新しく入るのはどれ？」をもう一度解く",
    reason: "間違えた問題そのものです。見つけた場所はその場で記録する、と決めてから解くと、タイミングの判断が合っているか、その場で確かめられます。",
    actionLabel: "動きの確認問題をもう一度解く",
    actionHref: `${learnBase}?phase=bfs-check`,
  };
  const candidate2 = {
    candidateId: "candidate-2",
    nextStep: "応用問題を開いて、別のグラフで探索の順番をもう一度追う",
    reason: "場面が変わっても同じ判断ができるかの確認です。記録のタイミングを迷わなければ、実装で起きた二重数えは起きません。",
    actionLabel: "応用問題をもう一度解く",
    actionHref: `${learnBase}?phase=bfs-consolidation`,
  };
  return {
    id: "trial-feedback-unit-bfs", status: "COMPLETED", goalSnapshot: null, conceptSnapshot: null,
    feedback: {
      currentState: "幅優先探索（BFS）の単元を、最後の実装まで終えました。近い場所から順に広げていく探索の進め方は、図の問題でもコードでも追えています。",
      praise: "動きの確認では、7問のうち2問を取り違えました。でも、その2問とも、答えを見る前に自分で考え直して、正しく直せています。とくに「Cを取り出したあと」の問題は、間違えた理由に自分で気づいて直しました。この立て直し方は、最後の実装でも同じように働いていました。",
      praiseHeadline: "取り違えた2問を、どちらも自分で見直して直し切った",
      strength: "土台になる動きは、もう固まっています。キューから次に取り出す場所と、新しく見つけた場所を末尾へ入れる判断は、確認問題の初回から全問合っていました。コードの確認でも、行の意味を初回で全問正しく選べています。",
      strengthHeadline: "取り出す順番と、末尾へ入れる判断は、初回からそろっている",
      improvement: "では、取り違えた2問に目を向けます。「Cを取り出したあと」では、もう記録済みのEを、もう一度キューに入れようとしました。「Fまでの歩数」では、記録の数え方がずれて、1歩少なく答えています。どちらも原因は同じで、見つけた場所をその場で記録する、という決め方が場面によってぶれています。実装の1回目のテストで同じ場所を二重に数えたのも、このためでした。だから、次の一歩では、この1点だけを確かめます。",
      improvementHeadline: "ぶれているのは「記録するタイミング」だけ",
      nextGoal: "初めて見るグラフでも、「見つけた場所をその場で記録する」判断を迷わずできるようになる",
      nextStep: candidate1.nextStep, reason: candidate1.reason, actionLabel: candidate1.actionLabel, actionHref: candidate1.actionHref,
      recommendations: [candidate1, candidate2],
    },
  };
})();

/**
 * feedback-result-v3 の試作用フィクスチャ。"1" と同じ本文・推薦に、
 * 2スロット（意味づけ meaningText／誘い inviteText）だけを足したもの。
 * スロット文は表示確認用の文面（Achiever の言い回しに寄せた）。
 */
const TRIAL_FIXTURE_V3_RESULT: FeedbackV1Result = {
  ...TRIAL_FIXTURE_RESULT,
  id: "trial-feedback-unit-bfs-v3",
  feedback: TRIAL_FIXTURE_RESULT.feedback && {
    ...TRIAL_FIXTURE_RESULT.feedback,
    meaningText: "取り違えた2問を自分で直し切ったことで、残る課題は「記録するタイミング」をそろえることだけになりました。",
    inviteText: "残る一点を確かめれば、判断のぶれは消えます。",
  },
};

/** 改善点なし（ギャップなし）の試作用フィクスチャ。全問初回正解のケース。 */
const TRIAL_FIXTURE_NO_GAP_RESULT: FeedbackV1Result = (() => {
  const learnBase = "/courses/roadmap/course-algorithm-breadth-first-search-v1/learn";
  const candidate1 = {
    candidateId: "candidate-1",
    nextStep: "発展ミッション「ダンジョンの最短脱出」に挑戦する",
    reason: "単元で身につけた探索を、初めて見るダンジョンでそのまま使えるか確かめる挑戦です。見つけた場所をその場で記録する進め方は、単元で初回からできていました。",
    actionLabel: "発展ミッションに挑戦する",
    actionHref: "/missions",
  };
  const candidate2 = {
    candidateId: "candidate-2",
    nextStep: "動きの確認問題を開いて、探索の順番を見返す",
    reason: "全問初回で正解しています。見返しは定着の確認で、迷った場面があったところだけ目を通せば十分です。",
    actionLabel: "動きの確認問題を見返す",
    actionHref: `${learnBase}?phase=bfs-check`,
  };
  return {
    id: "trial-feedback-unit-bfs-no-gap", status: "COMPLETED", goalSnapshot: null, conceptSnapshot: null,
    feedback: {
      currentState: "幅優先探索（BFS）の単元を、最後の実装まで終えました。確認問題は全問、初回の解答で正解しています。",
      praise: "動きの確認では、7問すべてを初回の解答で正しく答えました。取り違えて直す場面が一度もなく、近い場所から順に広げていく進め方が、図の問題でもコードでもぶれていません。最後の実装も、テストを1回目で通過しました。",
      praiseHeadline: "全問を初回の解答で正解し、実装も1回で通過した",
      strength: "土台になる動きは、もう固まっています。キューから次に取り出す場所と、新しく見つけた場所を末尾へ入れる判断は、確認問題の初回から全問合っていました。見つけた場所をその場で記録する決め方も、場面が変わってもぶれていません。",
      strengthHeadline: "取り出す順番と、記録するタイミングは、初回からそろっている",
      improvement: null,
      improvementHeadline: null,
      nextGoal: "初めて見るダンジョンでも、最短の脱出経路を迷わず求められるようになる",
      nextStep: candidate1.nextStep, reason: candidate1.reason, actionLabel: candidate1.actionLabel, actionHref: candidate1.actionHref,
      recommendations: [candidate1, candidate2],
    },
  };
})();

/** 生成中の試作用フィクスチャ。feedback は null で、画面は生成待ち表示になる。
 *  基準の段階は analysis（記録の確認）。selection / validation はモード側で差し替える。 */
const TRIAL_FIXTURE_GENERATING_RESULT: FeedbackV1Result = {
  id: "trial-feedback-generating", status: "GENERATING", stage: "analysis", goalSnapshot: null, conceptSnapshot: null, feedback: null,
};

/**
 * 「自分の言葉で説明・整理する」種が主役候補の試作用フィクスチャ。
 * 候補1は capabilityId=explain-reasoning の self_action（画面遷移なしで実行できる
 * 種）で、実生成では actionLabel が「この方法を試す」になり actionHref は null。
 * 推薦の題材と理由は、所有者が実機で受けた実生成の文面に寄せた（fix4 の発端）。
 * recommendation は実応答と同じく選択結果の写しで、候補の種はここにだけ残る。
 */
const TRIAL_FIXTURE_EXPLAIN_RESULT: FeedbackV1Result = (() => {
  const learnBase = "/courses/roadmap/course-algorithm-breadth-first-search-v1/learn";
  const candidate1 = {
    candidateId: "candidate-1",
    nextStep: "既習のBFSコードを題材に、初期化から結果の返却までの流れと、隣の反復・未発見判定・距離記録・キュー追加の関係を、自分の言葉で整理する",
    reason: "処理の役割と依存関係を言葉にすると、並べ替えで確認したい順序を実装前に振り返れます。",
    actionLabel: "この方法を試す",
    actionHref: null,
  };
  const candidate2 = {
    candidateId: "candidate-2",
    nextStep: "次の「自分で実装」でBFSのコードを書き、実行結果をテストして確認・修正する",
    reason: "コードを書いて実行結果を確かめることで、整理した処理順がキューや距離の更新にどう表れるか確認できます。",
    actionLabel: "自分で実装に進む",
    actionHref: `${learnBase}?phase=bfs-implementation`,
  };
  return {
    id: "trial-feedback-unit-bfs-explain", status: "COMPLETED", goalSnapshot: null, conceptSnapshot: null,
    recommendation: { capabilityId: "explain-reasoning", candidates: [{ capabilityId: "explain-reasoning" }, { capabilityId: null }] },
    feedback: {
      currentState: "幅優先探索（BFS）の単元を、最後の実装まで終えました。近い場所から順に広げていく探索の進め方は、図の問題でもコードでも追えています。",
      praise: "動きの確認では、7問のうち2問を取り違えました。でも、その2問とも、答えを見る前に自分で考え直して、正しく直せています。とくに「Cを取り出したあと」の問題は、間違えた理由に自分で気づいて直しました。この立て直し方は、最後の実装でも同じように働いていました。",
      praiseHeadline: "取り違えた2問を、どちらも自分で見直して直し切った",
      strength: "土台になる動きは、もう固まっています。キューから次に取り出す場所と、新しく見つけた場所を末尾へ入れる判断は、確認問題の初回から全問合っていました。コードの確認でも、行の意味を初回で全問正しく選べています。",
      strengthHeadline: "取り出す順番と、末尾へ入れる判断は、初回からそろっている",
      improvement: "では、取り違えた2問に目を向けます。「Cを取り出したあと」では、もう記録済みのEを、もう一度キューに入れようとしました。「Fまでの歩数」では、記録の数え方がずれて、1歩少なく答えています。どちらも原因は同じで、見つけた場所をその場で記録する、という決め方が場面によってぶれています。実装の1回目のテストで同じ場所を二重に数えたのも、このためでした。だから、次の一歩では、この1点だけを確かめます。",
      improvementHeadline: "ぶれているのは「記録するタイミング」だけ",
      nextGoal: "BFSの各処理の順序とつながりを説明し、自分でコードを書いて動作を確かめられるようになる",
      nextStep: candidate1.nextStep, reason: candidate1.reason, actionLabel: candidate1.actionLabel, actionHref: candidate1.actionHref,
      recommendations: [candidate1, candidate2],
    },
  };
})();

/**
 * フィードバック v1 の取得と生成待ちポーリング（#202）。
 * 依頼（POST）は冪等で、先行生成済みなら即返る。生成中は1.5秒間隔で読み直す。
 * 実験割り当てなし（409）は適用外として即座に unavailable。
 * 完了イベントがまだ見えない 404 は、保存直後の競合でありうるため（#321）、
 * 少し待って依頼し直してから unavailable と判断する。
 * enabled=false の間は依頼も読み込みもしない（アルドへの説明が済むまで生成を
 * 始めないため。2026-12-04）。
 */
export function useFeedbackV1(kind: FeedbackV1Kind, eventId: string, enabled = true) {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [retryRequest, setRetryRequest] = useState<{ target: string; attempt: number; mode: "RETRY" | "POST" } | null>(null);
  const target = `${kind}:${eventId}`;
  const retry = () => {
    if (retrying || unavailable || result?.status === "GENERATING" || result?.status === "COMPLETED") return;
    setRetrying(true);
    setError(false);
    const mode = result?.status === "FAILED" ? "RETRY" : "POST";
    setRetryRequest(current => ({ target, attempt: (current?.attempt ?? 0) + 1, mode }));
  };
  // No experiment assignment (409) or no such completion event (404): feedback
  // simply does not apply to this user/event.
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    setResult(null); setError(false); setUnavailable(false);
    if (!enabled) return;
    // 試作用フィクスチャ（上の TRIAL_FIXTURE_RESULT の節を参照）。通常経路では通らない。
    if (TRIAL_FIXTURE_ENABLED) {
      setResult(TRIAL_FIXTURE_MODE === "no-gap" ? TRIAL_FIXTURE_NO_GAP_RESULT
        : TRIAL_FIXTURE_MODE === "generating" ? TRIAL_FIXTURE_GENERATING_RESULT
        : TRIAL_FIXTURE_MODE === "generating-selection" ? { ...TRIAL_FIXTURE_GENERATING_RESULT, stage: "selection" as const }
        : TRIAL_FIXTURE_MODE === "generating-validation" ? { ...TRIAL_FIXTURE_GENERATING_RESULT, stage: "validation" as const }
        : TRIAL_FIXTURE_MODE === "explain" ? TRIAL_FIXTURE_EXPLAIN_RESULT
        : TRIAL_FIXTURE_MODE === "v3" ? TRIAL_FIXTURE_V3_RESULT
        : TRIAL_FIXTURE_RESULT);
      return;
    }
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let notFoundRetries = 0;
    const initialMethod = retryRequest?.target === `${kind}:${eventId}` ? retryRequest.mode : "POST";
    const unsubscribe = onAuthStateChanged(auth, async user => {
      if (!user) return;
      const token = await user.getIdToken();
      const load = async (method: string) => {
        try {
          const data = method === "RETRY"
            ? await retryFeedbackV1(token, kind, eventId)
            : await getFeedbackV1(token, kind, eventId, method);
          if (stopped) return;
          notFoundRetries = 0;
          setResult(data);
          setRetrying(false);
          setError(false);
          if (data.status === "GENERATING") timer = setTimeout(() => void load("GET"), 1500);
        } catch (e) {
          if (stopped) return;
          setRetrying(false);
          if (e instanceof ApiError && e.status === 409) { setUnavailable(true); return; }
          if (e instanceof ApiError && e.status === 404) {
            if (method === "POST" && notFoundRetries < 2) { notFoundRetries += 1; timer = setTimeout(() => void load("POST"), 1500); return; }
            setUnavailable(true); return;
          }
          setError(true);
        }
      };
      void load(initialMethod);
    });
    return () => { stopped = true; clearTimeout(timer); unsubscribe(); };
  }, [eventId, kind, retryRequest, enabled]);
  return { result, error, unavailable, retry, retrying };
}

export function FeedbackV1({ kind, eventId, onAction }: {
  kind: FeedbackV1Kind;
  eventId: string;
  // Called when the recommended action is clicked. Return true to handle the
  // navigation in-app (e.g. moving between phases) instead of following the link.
  onAction?: (href: string | null) => boolean;
}) {
  const { result, error, unavailable, retry, retrying } = useFeedbackV1(kind, eventId);
  const f = result?.feedback;
  if (unavailable) return null;
  return <Paper data-feedback-scope variant="outlined" sx={{ p: 3, my: 2 }}>
    {(error || result?.status === "FAILED") && !retrying
      ? <Stack spacing={1}><Alert severity="warning">フィードバックを生成できませんでした。学習は続けられます。</Alert>
          <Button onClick={retry} disabled={retrying} variant="outlined">再生成</Button>
        </Stack> : !f ? <Alert severity="info">フィードバックを準備しています。</Alert> : <Stack spacing={2}>
      <FeedbackObservation id={result.id} href={f.actionHref} candidates={feedbackCandidates(f)} />
      {([["現在の状態", f.currentState], ...(f.explanation ? [["フィードバック", f.explanation] as const] : []), ...(f.nextGoal ? [["次の目標", f.nextGoal] as const] : [])] as const).map(([label, body]) => <div key={label}><Typography fontWeight={900} sx={{ color: "#111827" }}>{label}</Typography><Typography sx={{ color: "#111827" }}>{body}</Typography></div>)}
      <FeedbackCandidates candidates={feedbackCandidates(f)} onAction={onAction} feedbackResultId={result.id} />
    </Stack>}
  </Paper>;
}

/**
 * 「自分の言葉で説明・整理する」種の capabilityId（サーバ側 learningCapabilities の
 * 正本は back/src/service/feedbackV1.engine.ts の explain-reasoning）。
 * この種は画面遷移先が無く（self_action）、文面だけでは「何をすればいいか」が
 * 伝わらないため、表示側でアルドへの相談パネルに接続して具体的な行動にする
 * （2026-12-01 夜の所有者判断・fix4）。推薦の選択・順序は変えず、条件間で
 * 同一の仕組みにする（刺激統制）。
 */
export const EXPLAIN_CAPABILITY_ID = "explain-reasoning";
/**
 * 相談パネル（AiConsultationPanel）へ「題材付きで開いてほしい」を伝える窓口
 * イベント名。パネルはプレイヤーの殻に常駐し、フィードバック画面とは兄弟の
 * 関係にあるため、props ではなくこのイベントで橋渡しする。パネル側も同じ
 * 文字列で受ける（向こうの定義箇所にも同じ注記がある）。
 * detail には題材に加えて出所（source、capabilityId とフィードバック結果
 * id）も渡す。これは相談記録にだけ残す情報で、表示にも応答生成にも使わない
 * （推薦→相談・小ネタ→相談のつながりを分析で辿るため）。source を渡さない
 * 場合は従来どおりフィードバックの推薦からの相談として扱う。
 */
export const CONSULTATION_OPEN_EVENT = "eq:ai-consultation-open";

export type ConsultationProvenance = {
  source?: "feedback-recommendation" | "waiting-tip";
  capabilityId?: string | null;
  feedbackResultId?: string | null;
};

export function openConsultationWithTopic(topic: string, provenance?: ConsultationProvenance) {
  window.dispatchEvent(new CustomEvent(CONSULTATION_OPEN_EVENT, {
    detail: {
      topic,
      source: provenance?.source ?? undefined,
      capabilityId: provenance?.capabilityId ?? undefined,
      feedbackResultId: provenance?.feedbackResultId ?? undefined,
    },
  }));
}

/** 相談接続の案内文（行き先のある行動として読めるようにする表示側の担保）。 */
const CONSULTATION_GUIDE_TEXT = "ボタンを押すと、アルドへの相談パネルが開きます。説明する題材は、下書きに入ります。";

/**
 * 区切り4（次にやること）の段階表示（2026-12-03 所有者レビュー B5）。
 * 区切り3（できていること・直すところ）と同じ方式に揃える：要素を読み順に
 * 1つずつ出し（0.7秒かけて浮き上がる）、本文は文単位で順に出す（間隔は
 * 文の長さに応じて 0.8〜1.4 秒）。遅延・文分割・間隔の規則は FeedbackScreen
 * の Rise / StagedText と同一にする。instant（再表示・タップで即時表示）や
 * 動きを減らす設定では最初から全表示する。
 * このファイルは verify:feedback-candidates の VM 実行対象で新規 import を
 * 足せないため、framer-motion ではなく CSS 遷移で同じ動きを再現する。
 */
const sentenceBeatSec = (sentence: string): number => Math.min(1.4, Math.max(0.8, 0.5 + sentence.length / 75));
const splitSentences = (text: string): string[] => text.split(/(?<=。)/).map((s) => s.trim()).filter((s) => s.length > 0);

function StageReveal({ enabled, active, instant, delay, inline = false, children }: {
  enabled: boolean; active: boolean; instant: boolean; delay: number; inline?: boolean; children: React.ReactNode;
}) {
  const [shown, setShown] = useState(instant || !enabled);
  useEffect(() => {
    if (!enabled || instant) { setShown(true); return; }
    if (!active) return;
    if (typeof window !== "undefined" && typeof window.matchMedia === "function"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const timer = setTimeout(() => setShown(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [enabled, active, instant, delay]);
  if (!enabled) return <>{children}</>;
  // 文単位の表示（inline）は StagedText と同じく透明度だけで切り替える
  // （地の文の流れを崩さないため、ブロック化も移動もしない）。
  if (inline) return <Box component="span" sx={{ display: "inline", opacity: shown ? 1 : 0,
    transition: "opacity 0.6s ease-out" }}>{children}</Box>;
  return <Box sx={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(14px)",
    transition: "opacity 0.7s ease-out, transform 0.7s ease-out" }}>{children}</Box>;
}

/** 理由文の文単位表示（StagedText と同じ規則）。enabled でない場合は地の文で出す。 */
function StagedReasonText({ text, enabled, active, instant, baseDelay }: {
  text: string; enabled: boolean; active: boolean; instant: boolean; baseDelay: number;
}) {
  const sentences = splitSentences(text);
  let cursor = baseDelay;
  const starts = sentences.map((sentence) => { const at = cursor; cursor += sentenceBeatSec(sentence); return at; });
  return <Typography sx={{ fontSize: 16, lineHeight: 1.8, mt: 0.75, overflowWrap: "anywhere", color: "#111827" }}>
    {enabled ? sentences.map((sentence, i) => (
      <StageReveal key={i} enabled={enabled} active={active} instant={instant} delay={starts[i]} inline>
        {sentence}
      </StageReveal>
    )) : text}
  </Typography>;
}

export function FeedbackCandidates({ candidates, onAction, framing = "choice", hideFirstAction = false, presentation = "cards", destination, inviteText, candidateCapabilities, feedbackResultId, staged = false, stagedActive = false, stagedInstant = false }: { candidates: FeedbackCandidate[]; onAction?: (href: string | null) => boolean; framing?: "choice" | "next"; hideFirstAction?: boolean; presentation?: "cards" | "lead"; destination?: string | null; inviteText?: string | null; candidateCapabilities?: (string | null)[]; feedbackResultId?: string | null; staged?: boolean; stagedActive?: boolean; stagedInstant?: boolean }) {
  // 試行形（2026-12-01、フィードバック画面の原典順試作）：主役1つに絞る。
  // 候補1だけが見出し・理由・行動ボタンを持つ主役で、同格のカード並列をやめ、
  // 「次にすること」の答えが画面上で1つに定まるようにする。推薦に専用の
  // 見出しフィールドは無いため、主役の見出し位置には nextStep（行動文）自体を
  // 大きく置く——特性信号を載せる見出しの器は、この位置になる。
  // （2026-12-02 追記：feedback-result-v3 で専用の見出しフィールド
  // inviteText ができたため、この位置は誘いが担うようになった。下の
  // lead 分岐の注記を参照。v2 以前の結果では従来どおり nextStep が出る。）
  // 候補2以降（旧「ほかの進み方」）は fix4（2026-12-01 夜の所有者判断）で
  // 表示から外した。今の出し方では不要という判断で、生成・データ側は変えない
  // （観測の PRESENTED は従来どおり全候補を記録する）。表示だけの決定であり、
  // 条件間で共通。
  // 主役が「自分の言葉で説明・整理する」種（explain-reasoning）の場合は、
  // 遷移先が無い代わりに相談パネルへの接続ボタンを出す（fix4）。
  if (presentation === "lead") {
    const [lead] = candidates;
    if (!lead) return null;
    // feedback-result-v3 の誘い（inviteText）がある場合、主役候補の見出し位置は
    // 誘いが担い、行動文（nextStep）はカード内に行動の見出しとして出す。
    // v2 以前の結果では inviteText が無いため、従来どおり nextStep が
    // 見出し位置にそのまま出る（表示は完全に同じ）。
    const invite = inviteText && inviteText.trim().length > 0 ? inviteText : null;
    const headline = invite ?? lead.nextStep;
    const leadIsExplain = candidateCapabilities?.[0] === EXPLAIN_CAPABILITY_ID;
    const leadOptionalPhase = findOptionalPhase(lead.actionHref ? new URL(lead.actionHref, "http://localhost").searchParams.get("phase") : null);
    // 段階表示の拍（B5）：案内 → 見出し → カード（到達点の帯）→ 行動文 →
    // 理由文（文単位）→ 任意フェーズの注記・相談接続、の読み順で出す。
    const reasonBaseDelay = destination ? 3.2 : 2.5;
    const reasonEndDelay = reasonBaseDelay + splitSentences(lead.reason).reduce((sum, s) => sum + sentenceBeatSec(s), 0);
    return <Stack spacing={1.5} aria-label={framing === "next" ? "次の学習" : "次の学習候補（実行は任意）"}>
      <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={0.5}>
        <Typography sx={{ fontSize: 14, color: "#111827" }}>{framing === "next"
          ? "次の学習では、この内容に進みます。"
          : "取り組むかどうかは自分で選べます。やらずに進むこともできます。"}</Typography>
      </StageReveal>
      {/* seg5 試作（2026-12-01）：destination（旧 nextGoal）がある場合、主役候補の
          nextStep をカードの外（上）に見出しとして出し（適応箇所②の提示位置）、カードの
          先頭に「ここまでできるようになる」の帯を置いて、行動と到達点を対で提示する。
          destination が無い場合は従来の lead 表示と完全に同じ。帯のラベルは学習者の
          言葉にする（2026-12-01 夜の所有者レビュー。「到達点」は設計側の用語）。 */}
      {/* feedback-result-v4（2026-12-03 統合）：生成側でゴールと指針が
          nextActionText に統合されたため、API は v4 の結果では nextGoal を
          null で返す（destination 無し）。この分岐では見出し（誘い）の下に
          統合欄（nextStep＝行動＋到達点）と理由がそのまま並び、ゴールの帯は
          出ない。feedback-result-v5（同日、適応の置き場の修正）ではゴールと
          指針が再び分離され、nextGoal が返るため帯も表示に戻る（v4 の保存
          結果だけが帯なしのまま）。理由文は単一の地の文として出し、後半の
          特性文だけを太字等で強調しない（条件間の差を文面だけに保つための
          表示方針）。 */}
      {/* fix3（2026-12-01）：nextStep（誘い）は指導者の文書として、常に見出し
          として出す。アルドの吹き出しへ差し込む仕組み（旧 leadHeading）は廃止。 */}
      {destination && <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={1.3}>
        <Typography component="h3" data-feedback-framing-slot={invite ? "invite" : undefined} sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1.6, overflowWrap: "anywhere", color: "#111827" }}>{headline}</Typography>
      </StageReveal>}
      <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={destination ? 2.0 : 1.3}>
      <Paper component="article" variant="outlined" data-feedback-candidate-id={lead.candidateId} sx={{ p: 2, borderRadius: 2 }}>
        {destination && <Box sx={{ bgcolor: "#f3f4f6", borderRadius: "12px", px: 2, py: 1.75, mb: 1.5 }}>
          {/* 下地は playerTokens.layers.layer0（#f3f4f6）、旗は focus（#2563eb）。
              このファイルは verify:feedback-candidates の VM 実行対象で新規 import を
              足せないため、トークン値を直接書く（従来節の注記と同じ制約）。
              本文色 #111827（playerTokens.text）も同じ理由で直接書く。 */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FlagIcon sx={{ fontSize: 18, color: "#2563eb" }} />
            <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#111827" }}>ここまでできるようになる</Typography>
          </Box>
          <Typography sx={{ fontSize: 16, fontWeight: 700, lineHeight: 1.6, mt: 0.5, overflowWrap: "anywhere", color: "#111827" }}>{destination}</Typography>
        </Box>}
        {!destination && <Typography component="h3" data-feedback-framing-slot={invite ? "invite" : undefined} sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1.6, overflowWrap: "anywhere", color: "#111827" }}>{headline}</Typography>}
        {/* 誘いが見出しを担う場合だけ、行動文をカード内に行動の見出しとして
            続ける（到達点の帯がある場合はその下、無い場合は誘いの直下）。
            誘いが無い場合はこの行自体が出ない。 */}
        {invite && <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={destination ? 2.6 : 1.9}>
          <Typography sx={destination
            ? { fontSize: 18, fontWeight: 800, lineHeight: 1.6, overflowWrap: "anywhere", color: "#111827" }
            : { fontSize: 16, fontWeight: 700, lineHeight: 1.6, mt: 0.5, overflowWrap: "anywhere", color: "#111827" }}>{lead.nextStep}</Typography>
        </StageReveal>}
        <StagedReasonText text={lead.reason} enabled={staged} active={stagedActive} instant={stagedInstant} baseDelay={reasonBaseDelay} />
        {leadOptionalPhase && <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={reasonEndDelay + 0.3}>
          <Box sx={{ mt: 1 }}><OptionalPhaseNote phase={leadOptionalPhase} /></Box>
        </StageReveal>}
        {leadIsExplain ? (!hideFirstAction && <StageReveal enabled={staged} active={stagedActive} instant={stagedInstant} delay={reasonEndDelay + 0.3}>
          <Typography sx={{ fontSize: 14, mt: 1.5, color: "#111827" }}>{CONSULTATION_GUIDE_TEXT}</Typography>
          <Button variant="contained"
            sx={{ mt: 1, minHeight: 52, width: "100%", maxWidth: "100%", overflowWrap: "anywhere" }}
            onClick={() => openConsultationWithTopic(lead.nextStep, { capabilityId: candidateCapabilities?.[0], feedbackResultId })}>アルドに説明してみる</Button>
        </StageReveal>) : (lead.actionHref && !hideFirstAction && <Button component={Link} href={lead.actionHref} variant="contained"
          sx={{ mt: 1.5, minHeight: 52, width: "100%", maxWidth: "100%", overflowWrap: "anywhere" }} onClick={event=>{if(onAction?.(lead.actionHref)) event.preventDefault();}}>{lead.actionLabel}</Button>)}
      </Paper>
      </StageReveal>
    </Stack>;
  }
  return <Stack spacing={1.5} aria-label={framing === "next" ? "次の学習" : "次の学習候補（実行は任意）"}>
    <Typography sx={{ fontSize: 14, color: "#111827" }}>{framing === "next"
      ? "次の学習では、この内容に進みます。"
      : "取り組むかどうかは自分で選べます。やらずに進むこともできます。"}</Typography>
    {candidates.map((candidate,index)=>{const optionalPhase = findOptionalPhase(candidate.actionHref ? new URL(candidate.actionHref, "http://localhost").searchParams.get("phase") : null); return <Paper component="article" variant="outlined" key={candidate.candidateId} data-feedback-candidate-id={candidate.candidateId} sx={{ p: 1.5, borderRadius: 2 }}>
      <Typography fontWeight={700} sx={{ overflowWrap: "anywhere", color: "#111827" }}>{index+1}. {candidate.nextStep}</Typography>
      {/* 理由文は「次に何をするかの判断の根拠」で節の本文と同格（2026-11-27 配置変更・案A）。
          画面で最も小さい body2（14px）から、節の本文と同じ 16px に上げる。 */}
      <Typography sx={{ fontSize: 16, lineHeight: 1.8, mt: 0.5, overflowWrap: "anywhere", color: "#111827" }}>{candidate.reason}</Typography>
      {/* 推薦先が任意フェーズなら、定義カタログを引いてその旨をその場で出す
          （任意であること・位置・進捗に数えないこと。2026-11-28）。 */}
      {optionalPhase && <Box sx={{ mt: 1 }}><OptionalPhaseNote phase={optionalPhase} /></Box>}
      {candidateCapabilities?.[index] === EXPLAIN_CAPABILITY_ID ? (!(hideFirstAction && index === 0) && <>
        <Typography sx={{ fontSize: 14, mt: 1, color: "#111827" }}>{CONSULTATION_GUIDE_TEXT}</Typography>
        <Button variant={index === 0 ? "contained" : "outlined"}
          sx={{ mt: 1, minHeight: 44, maxWidth: "100%", overflowWrap: "anywhere" }}
          onClick={() => openConsultationWithTopic(candidate.nextStep, { capabilityId: candidateCapabilities?.[index], feedbackResultId })}>アルドに説明してみる</Button>
      </>) : (candidate.actionHref && !(hideFirstAction && index === 0) && <Button component={Link} href={candidate.actionHref} variant={index === 0 ? "contained" : "outlined"}
        sx={{ mt: 1, minHeight: framing === "next" && index === 0 ? 52 : 44, width: framing === "next" && index === 0 ? "100%" : undefined, maxWidth: "100%", overflowWrap: "anywhere" }} onClick={event=>{if(onAction?.(candidate.actionHref)) event.preventDefault();}}>{candidate.actionLabel}</Button>)}
    </Paper>;})}
  </Stack>;
}

export type FeedbackV1InteractionType = "PRESENTED" | "VIEWED" | "CLICKED" | "VISIBLE_DURATION" | "REUSED" | "NAVIGATION_SELECTED" | "ARRIVED" | "ARRIVAL_FAILED" | "ACTION_STARTED" | "FRAMING_VIEWPORT";

/**
 * フィードバックへのインタラクション記録（既存の /interactions/log 経路。
 * FeedbackObservation の内部 log と同じ形）。記録の失敗で画面は止めない。
 * 未ログイン（試作用ハーネス等）では何もしない。
 */
export async function logFeedbackV1Interaction(id: string, type: FeedbackV1InteractionType, data: Record<string, unknown> = {}) {
  const user = auth.currentUser;
  if (!user) return;
  await fetcher(`/feedback-v1/${encodeURIComponent(id)}/interactions/log`, { method: "POST", token: await user.getIdToken(), body: JSON.stringify({ id: crypto.randomUUID(), type, data: { occurredAt: new Date().toISOString(), ...data } }) }).catch(() => {});
}

type FeedbackChoice = {
  id: string; href: string | null; expected: string | null; selectedAt: string; choiceId: string;
  candidateId: string | null; actionId?: number | null; capabilityId?: string | null; explicitRecommendationCta?: boolean;
};
const ACTION_SCOPE = "feedback-v1-action-scope";
function choiceFromStorage(key: string): FeedbackChoice | null {
  try {
    const item = JSON.parse(sessionStorage.getItem(key) ?? "null") as FeedbackChoice | null;
    return item && item.candidateId && Math.abs(Date.now() - Date.parse(item.selectedAt)) <= 30 * 60_000 ? item : null;
  } catch { return null; }
}

/** Track only a meaningful user action, not mounting, viewport or navigation. */
export function recordFeedbackActionStarted(start: "board-draft" | "board-reply-draft" | "achievement-target-saved" | "aldo-consultation-sent" | "practice-answer-saved", options: {
  actionIds?: readonly number[]; targetId?: string; feedbackId?: string; evidenceId?: string;
} = {}) {
  const choice = choiceFromStorage(ACTION_SCOPE);
  if (!choice?.explicitRecommendationCta) return;
  if (start === "aldo-consultation-sent") {
    if (choice.capabilityId !== "explain-reasoning" || choice.id !== options.feedbackId) return;
  } else if (choice.href !== canonicalRoute(window.location.href) || !choice.actionId || !options.actionIds?.includes(choice.actionId)) return;
  const url = new URL(window.location.href);
  if (options.targetId && options.targetId !== url.searchParams.get("focus") && options.targetId !== decodeURIComponent(url.pathname.split("/").at(-1) ?? "")) return;
  sessionStorage.removeItem(ACTION_SCOPE);
  void logFeedbackV1Interaction(choice.id, "ACTION_STARTED", {
    candidateId: choice.candidateId, choiceId: choice.choiceId, actionId: choice.actionId ?? null, capabilityId: choice.capabilityId ?? null,
    evidence: start, evidenceId: options.evidenceId ?? null, ruleVersion: "user-action-v1",
  });
}

type FramingSlot = "meaning" | "invite";
export type FramingDwellRecord = { viewId: string; slot: FramingSlot; durationMs: number };
/** 時計が止まっていた間（タイマーの間引き・スリープ）を表示時間に数えないための上限。 */
const FRAMING_MAX_TICK_GAP_MS = 1000;

/**
 * 価値づけ2枠が読める状態で画面にあった時間の累計（計測専用）。
 * - tick には、その時点で読める枠の集合を渡す。前回の tick と今回の tick の
 *   両方で読めた枠にだけ、その間の経過時間を足す（片方だけなら数えない）。
 * - pause は計時の区切り（タブが隠れた・枠が画面から外れた）。次の tick は
 *   経過を足さずに起点だけを取り直す。
 * - 送るのは (viewId, slot) ごとの「この閲覧での累計」。読めなくなった枠は
 *   その時点で送り、flush では未送信の増分がある枠をすべて送る。
 */
export class FramingDwellTracker {
  private totals = new Map<FramingSlot, { ms: number; flushedMs: number }>();
  private lastTick: number | null = null;
  private lastReadable = new Set<FramingSlot>();

  constructor(readonly viewId: string, private now: () => number, private send: (record: FramingDwellRecord) => void) {}

  tick(readable: ReadonlySet<FramingSlot>) {
    const now = this.now();
    if (this.lastTick !== null) {
      const elapsed = Math.min(Math.max(now - this.lastTick, 0), FRAMING_MAX_TICK_GAP_MS);
      for (const slot of readable) {
        if (!this.lastReadable.has(slot)) continue;
        const total = this.totals.get(slot) ?? { ms: 0, flushedMs: 0 };
        total.ms += elapsed;
        this.totals.set(slot, total);
      }
    }
    for (const slot of this.lastReadable) if (!readable.has(slot)) this.flushSlot(slot);
    this.lastTick = now;
    this.lastReadable = new Set(readable);
  }

  pause() {
    this.lastTick = null;
    this.lastReadable = new Set();
  }

  flush() {
    for (const slot of this.totals.keys()) this.flushSlot(slot);
  }

  private flushSlot(slot: FramingSlot) {
    const total = this.totals.get(slot);
    if (!total || Math.round(total.ms) <= Math.round(total.flushedMs)) return;
    total.flushedMs = total.ms;
    this.send({ viewId: this.viewId, slot, durationMs: Math.round(total.ms) });
  }
}

export function FeedbackObservation({ id, href, candidates }: { id: string; href?: string | null; candidates?: FeedbackCandidate[] }) {
  const marker = useRef<HTMLSpanElement>(null);
  const serialized = JSON.stringify(candidates ?? [{candidateId:"candidate-1",actionHref:href ?? null}]);
  useEffect(() => {
    const items = JSON.parse(serialized) as {candidateId:string;actionHref:string|null;actionId?:number|null}[];
    const scope = marker.current?.closest("[data-feedback-scope]") ?? marker.current?.parentElement;
    const log = async (type: string, data: Record<string, unknown> = {}) => {
      const user = auth.currentUser;
      if (!user) return;
      await fetcher(`/feedback-v1/${encodeURIComponent(id)}/interactions/log`, { method: "POST", token: await user.getIdToken(), body: JSON.stringify({ id: crypto.randomUUID(), type, data: { occurredAt: new Date().toISOString(), ...data } }) }).catch(() => {});
    };
    const presented = items.map((item,index)=>({candidateId:item.candidateId,actionId:item.actionId??null,order:index+1,href:item.actionHref ? canonicalRoute(item.actionHref) : null}));
    for (const item of presented) void log("PRESENTED", item);
    sessionStorage.setItem("feedback-v1-active", JSON.stringify({ id, expected: href ? canonicalRoute(href) : null, candidates:presented }));
    sessionStorage.removeItem("feedback-v1-pending");
    sessionStorage.removeItem(ACTION_SCOPE);
    const viewed = new Set<string>();
    const visibleFrames = new Map<Element, FramingSlot>();
    const shownFrames = new Set<string>();
    // 価値づけ2枠（意味づけ・誘い）が「読める状態で画面にあった時間」の累計
    // （2026-12-08 所有者決定、実験2 RQ2 の主指標）。読めるかの判定は
    // FRAMING_VIEWPORT と同じ。表示・生成・条件には影響しない計測専用。
    // 受け側は作成のみなので、flush のたびに (viewId, slot) の累計を送り、
    // 分析では最大値を取る（segmentDwell.ts と同じ規則）。
    const framingDwell = new FramingDwellTracker(crypto.randomUUID(), () => performance.now(), record =>
      void log("VISIBLE_DURATION", { scope: "framing", ...record, candidateId: presented[0]?.candidateId ?? null, definition: "readable_viewport_dwell_not_read_confirmation" }));
    function frameIsReadable(node: Element) {
      const rect = node.getBoundingClientRect();
      const visible = rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
      if (!visible) return false;
      // Staged sections can intersect while still transparent. Check all
      // ancestors and exclude content obscured by the fixed controls.
      for (let current: Element | null = node; current; current = current.parentElement) {
        const style = window.getComputedStyle(current);
        if (Number(style.opacity) < 0.9 || style.visibility !== "visible" || style.display === "none") return false;
      }
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return !!hit && node.contains(hit);
    }
    function checkVisibleFrames() {
      if (document.visibilityState !== "visible") { framingDwell.pause(); return; }
      const readable = new Set<FramingSlot>();
      for (const [node, slot] of visibleFrames) {
        if (readable.has(slot) || !frameIsReadable(node)) continue;
        readable.add(slot);
        if (shownFrames.has(slot)) continue;
        shownFrames.add(slot);
        void log("FRAMING_VIEWPORT", { slot, candidateId:presented[0]?.candidateId ?? null, definition:"readable_viewport_not_read_confirmation" });
      }
      framingDwell.tick(readable);
    }
    let frameTimer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target.hasAttribute?.("data-feedback-framing-slot")) {
          const slot = entry.target.getAttribute("data-feedback-framing-slot");
          if (entry.isIntersecting && (slot === "meaning" || slot === "invite")) visibleFrames.set(entry.target, slot);
          else visibleFrames.delete(entry.target);
          continue;
        }
        const candidateId = entry.target.getAttribute("data-feedback-candidate-id") ?? "candidate-1";
        if (!viewed.has(candidateId) && entry.isIntersecting && document.visibilityState === "visible") {
          viewed.add(candidateId); void log("VIEWED", {candidateId,definition:"viewport_intersection_not_read_confirmation"});
        }
      }
      if (visibleFrames.size && !frameTimer) frameTimer = setInterval(checkVisibleFrames, 150);
      if (!visibleFrames.size && frameTimer) { clearInterval(frameTimer); frameTimer = undefined; framingDwell.pause(); framingDwell.flush(); }
    });
    const nodes = scope?.querySelectorAll("[data-feedback-candidate-id]:not(button)");
    scope?.querySelectorAll("[data-feedback-framing-slot]")?.forEach(node => {
      if (node.hasAttribute("data-feedback-framing-slot")) observer.observe(node);
    });
    if (nodes?.length) nodes.forEach(node=>observer.observe(node));
    else if (marker.current) observer.observe(marker.current);
    let start = document.visibilityState === "visible" ? performance.now() : null;
    let durationMs = 0;
    const flush = () => {
      if (start !== null) durationMs += performance.now() - start; start = document.visibilityState === "visible" ? performance.now() : null; void log("VISIBLE_DURATION", { durationMs });
      if (document.visibilityState !== "visible") framingDwell.pause();
      framingDwell.flush();
    };
    const click = (event: MouseEvent) => {
      const target = (event.target as Element).closest("a,button");
      if (!target) return;
      const rawRoute = target.getAttribute("href") ?? target.getAttribute("data-feedback-href");
      const skip = target.hasAttribute("data-feedback-skip");
      const capabilityId = target.getAttribute("data-feedback-capability");
      if (!rawRoute && !skip && !capabilityId) return;
      const route = rawRoute ? canonicalRoute(rawRoute) : null;
      const candidateId = target.closest("[data-feedback-candidate-id]")?.getAttribute("data-feedback-candidate-id");
      const matching = presented.filter(c=>c.href && c.href===route);
      const chosen = presented.find(c=>c.candidateId===candidateId) ?? (matching.length===1 ? matching[0] : undefined);
      const expected = chosen?.href ?? presented[0]?.href ?? null;
      const choiceId = crypto.randomUUID();
      const selectedAt = new Date().toISOString();
      const explicitRecommendationCta = target.hasAttribute("data-feedback-recommendation-cta");
      void log(chosen ? "CLICKED" : "NAVIGATION_SELECTED", { href: route, expected, explicitRecommendationCta, isRecommendation: !!chosen || matching.length>0, candidateId:chosen?.candidateId ?? null,
        notSelectedCandidateIds:!chosen && matching.length>1 && !skip ? [] : presented.filter(c=>c.candidateId!==chosen?.candidateId).map(c=>c.candidateId), choiceId, selectedAt, skipped:skip });
      const selected: FeedbackChoice = { id, href: route, expected, candidateId:chosen?.candidateId ?? null,
        actionId: chosen?.actionId ?? null, capabilityId, selectedAt, choiceId,
        explicitRecommendationCta };
      sessionStorage.removeItem(ACTION_SCOPE);
      if (chosen && capabilityId === "explain-reasoning") sessionStorage.setItem(ACTION_SCOPE, JSON.stringify(selected));
      if (!route || sessionStorage.getItem("feedback-v1-pending")) return;
      sessionStorage.setItem("feedback-v1-pending", JSON.stringify(selected));
    };
    document.addEventListener("visibilitychange", flush);
    document.addEventListener("click", click, true);
    return () => { if (frameTimer) clearInterval(frameTimer); framingDwell.pause(); observer.disconnect(); flush(); document.removeEventListener("visibilitychange", flush); document.removeEventListener("click", click, true); };
  }, [id, href, serialized]);
  return <span ref={marker} aria-hidden="true" />;
}

// Mount only after the target data/state was successfully rendered.
export function FeedbackDestination({ ready, targetId, failed = false, actualRoute }: { ready: boolean; targetId?: string | null; failed?: boolean; actualRoute?: string }) {
  const visitChoice = useRef<string | null>(null);
  useEffect(() => {
    const clearVisit = () => {
      if (visitChoice.current && choiceFromStorage(ACTION_SCOPE)?.choiceId === visitChoice.current) sessionStorage.removeItem(ACTION_SCOPE);
    };
    window.addEventListener("pagehide", clearVisit);
    return () => { clearVisit(); window.removeEventListener("pagehide", clearVisit); };
  }, []);
  useEffect(() => {
    if (!ready && !failed) return;
    const raw = sessionStorage.getItem("feedback-v1-pending");
    if (!raw || !auth.currentUser) return;
    const pending = JSON.parse(raw) as FeedbackChoice;
    const actual = canonicalRoute(actualRoute ?? window.location.href);
    if (pending.href !== actual) return;
    // For a specific card, collection-list rendering alone is not an arrival.
    const cardId = new URLSearchParams(window.location.search).get("cardId");
    if (!failed && cardId && cardId !== targetId) return;
    const focus = new URLSearchParams(window.location.search).get("focus");
    if (!failed && focus && focus !== targetId) return;
    sessionStorage.removeItem("feedback-v1-pending");
    if (!failed && pending.candidateId && pending.explicitRecommendationCta && actual === pending.expected) {
      visitChoice.current = pending.choiceId;
      sessionStorage.setItem(ACTION_SCOPE, JSON.stringify(pending));
    }
    void auth.currentUser.getIdToken().then(token => fetcher(`/feedback-v1/${encodeURIComponent(pending.id)}/interactions/log`, { method: "POST", token, body: JSON.stringify({ id: crypto.randomUUID(), type: failed ? "ARRIVAL_FAILED" : "ARRIVED", data: { ...pending, actual, targetId: targetId ?? null, matches: pending.expected === actual, occurredAt: new Date().toISOString(), ruleVersion: "first-selection-v1" } }) })).catch(() => {});
  }, [ready, targetId, failed, actualRoute]);
  return null;
}
