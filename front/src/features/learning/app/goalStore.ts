"use client";

// 目標（自分の目標に採用した単元）の共有状態（2026-11-23 の再設計）。
// 目標は1つだけ：新しい単元で設定すると前の目標は外れる（ホームの目標帯が1つしか
// 表示できないため）。コース一覧の旗トグルと単元画面の帯ボタンが同じ状態を見る。
// 状態は localStorage に保存し、画面遷移や再読込でも保つ。サーバー側の保存は
// ホームの目標帯とあわせて別途検討する。
// 2026-12-10：キーをログイン中のユーザーで分けた（同じ PC で別の人がログインしたとき、
// 前の人の目標や達成記録が出ないように）。ログインしていなければ目標はない扱い。
import { useSyncExternalStore } from "react";

import { getUserStorageScope, subscribeUserStorageScope, userScopedKey } from "@/lib/userStorageScope";

const STORAGE_KEY = "engineer-quest:goal-course";

const readStored = (): string | null => {
  const key = userScopedKey(STORAGE_KEY);
  if (!key) return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

let goalCourseId: string | null = null;
let loadedScope: string | null | undefined;
const ensureInitialized = () => {
  const scope = getUserStorageScope();
  if (loadedScope === scope) return;
  loadedScope = scope;
  goalCourseId = readStored();
};
const persist = () => {
  const key = userScopedKey(STORAGE_KEY);
  if (!key) return;
  try {
    if (goalCourseId) localStorage.setItem(key, goalCourseId);
    else localStorage.removeItem(key);
  } catch { /* 保存できなくても表示は続ける */ }
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
// ログインするユーザーが替わったら、そのユーザーの目標を読み直して画面に知らせる。
subscribeUserStorageScope(() => {
  ensureInitialized();
  emit();
});

export const goalStore = {
  get: () => {
    ensureInitialized();
    return goalCourseId;
  },
  set: (id: string | null) => {
    ensureInitialized();
    goalCourseId = id;
    persist();
    emit();
  },
  toggle: (id: string) => {
    ensureInitialized();
    goalCourseId = goalCourseId === id ? null : id;
    persist();
    emit();
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export const useGoalCourseId = (): string | null =>
  useSyncExternalStore(goalStore.subscribe, goalStore.get, () => null);

// 目標の達成記録（2026-11-28）。目標の単元が完了していたら、ホームで達成を
// 記録して目標を取り消し、称賛と「取り消した」ことの通知を出すために使う。
// 記録は学習者が閉じるまで残る。目標そのものとは別キーで持つ（取り消した後も
// 「何を達成したか」を表示する必要があるため）。
export type GoalAchievement = { courseId: string; missionTitle: string; unitTitle: string };

const ACHIEVED_KEY = "engineer-quest:goal-achieved";

export const goalAchievement = {
  read: (): GoalAchievement | null => {
    const key = userScopedKey(ACHIEVED_KEY);
    if (!key) return null;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as GoalAchievement;
      return parsed && typeof parsed.courseId === "string" ? parsed : null;
    } catch {
      return null;
    }
  },
  record: (achievement: GoalAchievement) => {
    const key = userScopedKey(ACHIEVED_KEY);
    if (!key) return;
    try {
      localStorage.setItem(key, JSON.stringify(achievement));
    } catch { /* 保存できなくても取り消し自体は行う */ }
  },
  clear: () => {
    const key = userScopedKey(ACHIEVED_KEY);
    if (!key) return;
    try {
      localStorage.removeItem(key);
    } catch { /* 表示側の状態で閉じる */ }
  },
};
