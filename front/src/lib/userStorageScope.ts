// ブラウザに保存する学習者ごとの値を、ログイン中の Firebase ユーザーで分ける（2026-12-10）。
// 実験では同じ PC を複数の参加者が使うため、キーにユーザーを含めないと、前の人の目標や
// 達成記録、下書きが次の人に見えてしまう。userSession がログイン状態の変化ごとに scope を更新する。

let scope: string | null = null;
const listeners = new Set<() => void>();

// ユーザーで分けていなかった頃のキー。どのユーザーのものか分からないので読まずに消す。
const LEGACY_KEYS = ["engineer-quest:goal-course", "engineer-quest:goal-achieved"];

export const setUserStorageScope = (uid: string | null) => {
  if (uid === scope) return;
  scope = uid;
  try {
    for (const key of LEGACY_KEYS) localStorage.removeItem(key);
  } catch { /* ストレージが使えなくても表示は続ける */ }
  listeners.forEach((listener) => listener());
};

export const getUserStorageScope = () => scope;

/** ログイン中のユーザーに結びつけたキー。ログインしていなければ null（読み書きしない）。 */
export const userScopedKey = (key: string): string | null =>
  scope ? `${key}:user:${encodeURIComponent(scope)}` : null;

export const subscribeUserStorageScope = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
