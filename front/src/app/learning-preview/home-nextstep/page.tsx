"use client";

// 試作用の表示確認ページ（ブランチ feat/home-next-step 専用の足場）。
// 本体の画面ではない。ホーム画面（HomeDashboard）をフィクスチャの HomeResponse で
// 単独表示し、「次にやること」再掲枠の見え方を確認する。
// モードは環境変数 NEXT_PUBLIC_HOME_NEXTSTEP_FIXTURE で切り替える：
//   未指定   単元を1つ修了し、直近フィードバックの主役候補がある状態。
//            再開中の単元は無いので「次にやること」枠が独立して出る。
//   =fresh   学習記録が何もない初回状態。再掲枠が出ないことを確認する。
// 本採用の際はこのページごと取り除く。

import { Box, Container } from "@mui/material";

import type { HomeResponse, HomeUnit } from "@/api/home.api";
import { HomeDashboard } from "@/features/home/HomeDashboard";

const FIXTURE_MODE = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_HOME_NEXTSTEP_FIXTURE : undefined;

const unit = (id: string, title: string, status: HomeUnit["status"], completedPhases: number): HomeUnit => ({
  id, title, group: "探索", status, completedPhases, totalPhases: 7,
  collectedCards: status === "COMPLETED" ? 3 : 0, totalCards: 3,
  href: `/courses/roadmap/${id}`, resumeHref: `/courses/roadmap/${id}/learn?phase=intro`,
  nextPhase: status === "COMPLETED" ? null : "導入",
});

const BFS = "course-algorithm-breadth-first-search-v1";
const DFS = "course-algorithm-depth-first-search-v1";

const weekDays = ["2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]
  .map((date, index) => ({ date, label: ["日", "月", "火", "水", "木", "金", "土"][index], learned: index === 3 || index === 4, isToday: index === 5 }));

const base = (units: HomeUnit[], recommended: HomeUnit | null): HomeResponse => ({
  overview: {
    completedUnits: units.filter(item => item.status === "COMPLETED").length, totalUnits: 9,
    collectedCards: units.reduce((sum, item) => sum + item.collectedCards, 0), totalCards: 27, units,
  },
  today: {
    recommended,
    nearAchievements: [{ id: "ach-fixture", title: "探索の単元を2つ修了", progress: 1, goal: 2, href: "/achievements", conditionLabel: null }],
    nearCards: [],
  },
  resume: null,
  nextStep: null,
  hasInProgressUnit: false,
  week: { streakDays: 2, days: weekDays },
  latestCard: null,
  questions: [],
  user: { displayName: "学び手", selectedMascotId: "aldo", completedMissionNum: 0, completedAchievementNum: 0, todayCompletedMissionCount: 0, dailyMissionGoal: 5, continuationDays: 2, totalDays: 2 },
  missions: { resume: null, recommended: null, recommendedList: [] },
  targetAchievement: null,
  calendar: { year: 2027, month: 0, date: 1, learnedDays: [30, 31], continuationDays: 2, totalDays: 2, hasLearnedToday: false },
});

const withNextStep = (): HomeResponse => {
  const units = [unit(BFS, "幅優先探索（BFS）", "COMPLETED", 7), unit(DFS, "深さ優先探索（DFS）", "NOT_STARTED", 0)];
  return {
    ...base(units, units[1]),
    nextStep: {
      text: "幅優先探索で身につけた「近い順に広げる」考え方を、ダンジョンの最短脱出で使ってみよう",
      actionLabel: "発展ミッションに挑戦する",
      actionHref: "/missions",
      inviteText: "身につけた考え方を、実際の課題で試せます。",
    },
  };
};

const fresh = (): HomeResponse => {
  const units = [unit(BFS, "幅優先探索（BFS）", "NOT_STARTED", 0), unit(DFS, "深さ優先探索（DFS）", "NOT_STARTED", 0)];
  const data = base(units, units[0]);
  return { ...data, today: { ...data.today, nearAchievements: [] }, week: { streakDays: 0, days: weekDays.map(day => ({ ...day, learned: false })) } };
};

export default function HomeNextStepPreviewPage() {
  const data = FIXTURE_MODE === "fresh" ? fresh() : withNextStep();
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f6fb" }}>
      <Container maxWidth={false} sx={{ maxWidth: 1440, py: { xs: 3, md: 4 } }}>
        <HomeDashboard data={data} />
      </Container>
    </Box>
  );
}
