import { fetcher } from "@/lib/fetcher";

/** アルドの固定の問い（back/src/service/feedbackGuidance.ts が正本）。 */
export type PendingExplanationPrompt = {
  id: string;
  /** 問いが属するフェーズ。今のフェーズと違えば、前に「あとで答える」にした問い。 */
  phaseKey: string;
  central: boolean;
  prompt: string;
  deferCount: number;
};

export type ExplanationAnswerStatus = "ANSWERED" | "DONT_KNOW" | "DEFERRED";

export const listPendingExplanations = (token: string, courseId: string, phaseKey: string) =>
  fetcher<{ prompts: PendingExplanationPrompt[]; maxChars: number }>(
    `/explanations?courseId=${encodeURIComponent(courseId)}&phaseKey=${encodeURIComponent(phaseKey)}`,
    { token }
  );

export const recordExplanation = (
  token: string,
  input: { courseId: string; phaseKey: string; promptId: string; status: ExplanationAnswerStatus; text?: string }
) =>
  fetcher<{ response: { id: string; promptId: string; status: ExplanationAnswerStatus; text: string | null; createdAt: string } }>(
    "/explanations",
    { token, method: "POST", body: JSON.stringify(input) }
  );
