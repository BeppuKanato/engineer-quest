import { fetcher } from "@/lib/fetcher";

/** 問題集の1問（back/src/service/practiceSet.service.ts が正本）。 */
export type PracticeSetItem = {
  id: string; phaseKey: string; assessmentId: string; questionId: string;
  reason: "FIRST_MISS" | "DONT_KNOW_CONCEPT" | string;
  answeredAt: string | null; correct: boolean | null;
};
export type PracticeSet = { id: string; courseId: string; createdAt: string; items: PracticeSetItem[] };

export const getPracticeSet = (token: string, setId: string) =>
  fetcher<{ set: PracticeSet }>(`/practice-sets/${encodeURIComponent(setId)}`, { token });

export const answerPracticeItem = (token: string, setId: string, itemId: string, correct: boolean) =>
  fetcher<{ set: PracticeSet }>(`/practice-sets/${encodeURIComponent(setId)}/items/${encodeURIComponent(itemId)}/answer`, {
    token, method: "POST", body: JSON.stringify({ correct }),
  });
