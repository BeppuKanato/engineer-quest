import { AchievementConditionType, type Achievement } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { restoreCompletedPhaseCards } from "./knowledgeCardGrant.service";
import { evaluateAchievementsForUser, achievementCategoryLabel } from "./achievement.service";

import { unitGroupLabel } from "./achievementConditions";
import { getPublishedCardQuests } from "./knowledgeCardReference.service";

const conditionLabel = (achievement: Achievement) => {
  const { conditionType: type, conditionValue: value } = achievement;
  if (type === AchievementConditionType.UNIT_GROUP_COMPLETE) return unitGroupLabel(achievement);
  const n = value ?? 0;
  const labels: Partial<Record<AchievementConditionType, string>> = {
    MISSION_COUNT: `Missionを${n}個完了`, SPECIFIC_MISSION_CLEAR: "指定Missionを完了",
    COURSE_REQUIRED_MISSION_COMPLETE: "必須Missionをすべて完了", COURSE_ALL_MISSION_COMPLETE: "全Missionを完了",
    COURSE_EXAM_HARD_CLEAR: "終了試験Hardをクリア", ACTIVITY_COUNT: `Activityを${n}個完了`,
    COURSE_COMPLETE: "指定Courseを完了", COURSE_COMPLETED_COUNT: `Courseを${n}個完了`,
    STREAK_DAYS: `${n}日連続で学習`, CREATE_QUEST_SCORE: `指定の作る課題で${n}点以上`,
    CREATE_QUEST_COMPLETED_COUNT: `作る課題を${n}個クリア`, CREATE_QUEST_OPTIONAL_REQUIREMENT_COUNT: `追加要件を累計${n}種類クリア`,
    CREATE_QUEST_PERFECT_COUNT: `作る課題で${n}回100点`, KNOWLEDGE_CARD_COUNT: `知識カードを${n}枚発見`,
    BOARD_SAVED_ME_COUNT: `自分の投稿に「助かった」を${n}件もらう`, DAILY_REVIEW_CORRECT_STREAK: `今日の復習で${n}日連続正解`,
    EPIC_KNOWLEDGE_CARD_COUNT: `エピックの知識カードを${n}枚獲得`, CREATE_QUEST_PERSONAL_BEST: "同じ作る課題への再提出で自己最高点を更新",
  };
  return labels[type] ?? "条件を達成";
};

export const getCollectionByUser = async (user: { id: string; selectedProfileAchievementId: string | null }) => {
  if (await restoreCompletedPhaseCards(user.id) > 0) await evaluateAchievementsForUser(user.id);
  const [cards, achievements, publishedCourses] = await Promise.all([
    prisma.knowledgeCard.findMany({
      // 表示範囲はコースの公開状態が正本（2026-12-03）。非公開単元のカードは出さない。
      where: { isPublished: true, course: { isPublished: true } },
      orderBy: [{ courseId: "asc" }, { catalogNumber: "asc" }],
      include: { course: { select: { title: true } }, userKnowledgeCards: { where: { userId: user.id }, select: { collectedAt: true } } },
    }),
    prisma.achievement.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { userAchievements: { where: { userId: user.id }, select: { achievedAt: true } } },
    }),
    prisma.course.findMany({ where: { isPublished: true }, select: { id: true } }),
  ]);
  const publishedCourseIds = new Set(publishedCourses.map((course) => course.id));
  const isVisibleAchievement = (a: Achievement) => a.courseId == null || publishedCourseIds.has(a.courseId);
  const relatedQuests = await getPublishedCardQuests(cards.filter(card => card.userKnowledgeCards.length > 0));
  const knowledgeItems = cards.map((card) => {
    const collectedAt = card.userKnowledgeCards[0]?.collectedAt ?? null;
    const unlocked = Boolean(collectedAt);
    return {
      id: card.id, courseId: card.courseId, courseTitle: card.course.title,
      catalogNumber: card.catalogNumber, label: unlocked ? card.label : "未発見",
      title: unlocked ? card.title : "???", description: unlocked ? card.description : "このコースのMissionを進めると発見できます。",
      connection: unlocked ? card.connection : null, useCase: unlocked ? card.useCase : null,
      searchKeywords: unlocked ? card.searchKeywords : [], rarity: card.rarity,
      isCollected: unlocked, collectedAt: collectedAt?.toISOString() ?? null,
      relatedQuests: unlocked ? relatedQuests.filter(quest => card.relatedCreateQuestIds.includes(quest.id)) : [],
    };
  });
  const achievementItems = achievements.filter(a => isVisibleAchievement(a) && (!a.isSecret || a.userAchievements.length > 0)).map((a) => {
    const achievedAt = a.userAchievements[0]?.achievedAt ?? null;
    const hidden = !achievedAt && a.isSecret;
    return {
      id: a.id, category: a.category, categoryLabel: achievementCategoryLabel[a.category], rarity: a.rarity,
      // 紐づく単元（無いものは null）。表示可否はコースの公開状態でサーバ側が決める。
      courseId: a.courseId,
      iconKey: a.iconKey, status: achievedAt ? "achieved" : hidden ? "secret_locked" : "visible_locked",
      title: hidden ? "???" : a.title, description: hidden ? "条件を満たすと内容が表示されます。" : a.description,
      conditionLabel: hidden ? null : conditionLabel(a), achievedAt: achievedAt?.toISOString() ?? null,
      isProfileSelected: Boolean(achievedAt && user.selectedProfileAchievementId === a.id),
    };
  });
  return {
    knowledgeTips: { collectedCount: knowledgeItems.filter((x) => x.isCollected).length, totalCount: knowledgeItems.length, items: knowledgeItems },
    achievements: { achievedCount: achievementItems.filter((x) => x.status === "achieved").length, totalCount: achievementItems.length, items: achievementItems },
  };
};
