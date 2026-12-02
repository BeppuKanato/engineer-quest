import { fetcher } from "@/lib/fetcher";

export type AiConsultationRecord = {
  id: string;
  courseId: string;
  phaseKey: string | null;
  userMessage: string;
  assistantMessage: string;
  blocked: boolean;
  createdAt: string;
};

export type AiConsultationContext = {
  /** 現在書いているコード（フェーズ7の下書きなど）。概念レベルの指摘にだけ使われる。 */
  code?: string;
  /** 直近のテスト結果の要約。 */
  testSummary?: string;
  /**
   * 出所（記録専用）。フィードバックの推薦、または生成待ち時間の小ネタから
   * 開いた相談のときだけ付ける。相談記録の context に保存されるだけで、
   * アルドの応答生成には使われない（back 側の
   * AI_CONSULTATION_SOURCE_FEEDBACK_RECOMMENDATION /
   * AI_CONSULTATION_SOURCE_WAITING_TIP と同じ文字列）。
   */
  source?: "feedback-recommendation" | "waiting-tip";
  /** 題材文（記録専用）。推薦の nextStep 文、または小ネタの見出し語。 */
  topic?: string;
  /** 推薦の capabilityId（記録専用）。 */
  capabilityId?: string;
  /** 元のフィードバック結果 id（記録専用）。 */
  feedbackResultId?: string;
};

export const listAiConsultations = (token: string, courseId: string) =>
  fetcher<{ consultations: AiConsultationRecord[] }>(
    `/ai-consultations?courseId=${encodeURIComponent(courseId)}`,
    { token }
  );

export const createAiConsultation = (
  token: string,
  input: { courseId: string; phaseKey?: string | null; message: string; context?: AiConsultationContext }
) =>
  fetcher<{ consultation: AiConsultationRecord; reply: string; blocked: boolean }>("/ai-consultations", {
    token,
    method: "POST",
    body: JSON.stringify(input),
  });
