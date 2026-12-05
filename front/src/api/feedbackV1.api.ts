import { fetcher } from "@/lib/fetcher";

type AnswerEvidence = { sourceId: string; sessionId: string; number: number; correct: boolean;
  answer?: {kind:"node";nodeId:string} | {kind:"none"} | {kind:"choice";choiceId:string} | {kind:"order";lineIds:string[]};
};
export type ConceptSnapshot = {
  id: string; version: 1; courseId: string; title: string; relation: "unit-components";
  missingCompletionEvidence?: {sourceId:string;phaseKey:string|null}[];
  concepts: {
    conceptId: string; label: string; kind: string; state: "unobserved" | "confirmed" | "needs_check";
    attemptedQuestions: number; totalQuestions: number;
    evidence: { phaseKey: string; assessmentId: string; questionId: string; tags: string[]; stageLabel?: string; questionLabel?: string;
      first: AnswerEvidence | null; latest: AnswerEvidence | null; attempts?: AnswerEvidence[]; retried: boolean; sessions: number }[];
    implementation: null | { completed: true | "unknown"; testsPassed: boolean | "unknown"; testRuns: number | "unknown"; hintUsage: unknown; inputLevel: string };
  }[];
};
export type FeedbackCandidate = { candidateId: string; actionId?: number | null; nextStep: string; reason: string; actionLabel: string; actionHref: string | null };
export type FeedbackGoalSnapshot = {
  displayText: string;
  status: string;
  progress: number | null;
  requirements?: Array<{
    id: string; label: string;
    status: "met" | "ongoing" | "unobserved" | "not_met" | "unavailable";
    current?: number; target?: number; unit?: string;
  }>;
};
/**
 * REST 応答に含まれる選択結果そのもの（recommendation）。表示用の recommendations は
 * 検証済みの actionHref 等に整形された写しだが、候補の「種」（capabilityId）は
 * こちらの並びにだけ残る。recommendations と同じ添字で対応する。
 * 種の判定は表示側の出し分け（例：自分の言葉で説明する種の相談接続）にだけ使い、
 * 推薦の選択・順序そのものは変えない。
 */
export type FeedbackRecommendationSelection = {
  capabilityId?: string | null;
  candidates?: Array<{ capabilityId?: string | null }> | null;
};

/** 生成中の表示段階（待ち画面の台詞の出し分け用。生成中でないときは null）。 */
export type FeedbackGenerationStage = "preparing" | "analysis" | "selection" | "validation";
export type FeedbackV1Result = { id: string; status: string; stage?: FeedbackGenerationStage | null; conceptSnapshot?: ConceptSnapshot | null;
  recommendation?: FeedbackRecommendationSelection | null;
  goalSnapshot?: FeedbackGoalSnapshot | null;
  feedback: null | { actionNotices?: string[]; praise?: string | null; praiseHeadline?: string | null; meaningText?: string | null; strength?: string | null; strengthHeadline?: string | null; improvement?: string | null; improvementHeadline?: string | null; currentState?: string | null; inviteText?: string | null; explanation?: string | null; nextGoal: string | null; nextStep: string; reason: string; actionLabel: string; actionHref: string | null; recommendations?: FeedbackCandidate[] } };
export const getFeedbackV1 = (token: string, kind: string, eventId: string, method: string) =>
  fetcher<FeedbackV1Result>(`/feedback-v1/${kind}/${encodeURIComponent(eventId)}`, { token, method });
/** Rebuild the same failed feedback; normal POST never restarts a FAILED result. */
export const retryFeedbackV1 = (token: string, kind: string, eventId: string) =>
  fetcher<FeedbackV1Result>(`/feedback-v1/${kind}/${encodeURIComponent(eventId)}/retry`, { token, method: "POST" });
export const feedbackCandidates = (f: NonNullable<FeedbackV1Result["feedback"]>): FeedbackCandidate[] =>
  f.recommendations ?? [{ candidateId: "candidate-1", nextStep: f.nextStep, reason: f.reason, actionLabel: f.actionLabel, actionHref: f.actionHref }];
