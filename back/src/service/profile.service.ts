import { AppError } from "../error/appError";
import { prisma } from "../lib/prisma";

const mascotIds = ["red-panda", "penguin", "owl"] as const;
export type MascotId = (typeof mascotIds)[number];
export const isMascotId = (value: string): value is MascotId => mascotIds.includes(value as MascotId);
// 凍結中のfeedbackV1.contextの互換用。プロフィールAPIではレベルを計算しない。
export { deriveLevel } from "../lib/legacyUserLevel";

// Course completion is redefined on the new-flow progress model in #78.
const completedCourses = async (userId: string) => {
  void userId;
  return 0;
};

export const getProfileByUser = async (user: { id: string; displayName: string | null; selectedMascotId: string; selectedProfileAchievementId: string | null }) => {
  const [hexad, achievements, works, courseCount, missionCount, achievementCount, cardCount, selectedAchievement] = await Promise.all([
    prisma.hexadResponse.findUnique({ where: { userId: user.id } }),
    prisma.userAchievement.findMany({ where: { userId: user.id }, orderBy: { achievedAt: "desc" }, take: 30, include: { achievement: true } }),
    prisma.createQuestAttempt.findMany({ where: { userId: user.id }, orderBy: { updatedAt: "desc" }, take: 3, select: { id: true, bestScore: true, updatedAt: true, quest: { select: { title: true, description: true } } } }),
    completedCourses(user.id), Promise.resolve(0),
    prisma.userAchievement.count({ where: { userId: user.id } }), prisma.userKnowledgeCard.count({ where: { userId: user.id } }),
    user.selectedProfileAchievementId ? prisma.userAchievement.findUnique({ where: { userId_achievementId: { userId: user.id, achievementId: user.selectedProfileAchievementId } }, include: { achievement: true } }) : Promise.resolve(null),
  ]);
  const history = [
    ...achievements.map((x) => ({ id: `achievement:${x.id}`, type: "achievement_unlocked", title: x.achievement.title, description: x.achievement.description, occurredAt: x.achievedAt.toISOString(), href: "/achievements" })),
  ].sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt)).slice(0, 50);
  return {
    user: { displayName: user.displayName,
      completedCourseCount: courseCount, completedMissionCount: missionCount, achievementCount, knowledgeCardCount: cardCount,
      selectedMascotId: isMascotId(user.selectedMascotId) ? user.selectedMascotId : "red-panda" },
    selectedAchievement: selectedAchievement ? { id: selectedAchievement.achievement.id, title: selectedAchievement.achievement.title, description: selectedAchievement.achievement.description, rarity: selectedAchievement.achievement.rarity, iconKey: selectedAchievement.achievement.iconKey } : null,
    hexadProfile: hexad ? { questionnaireVersion: hexad.questionnaireVersion, scores: { philanthropist: hexad.philanthropistScore, socialiser: hexad.socialiserScore, freeSpirit: hexad.freeSpiritScore, achiever: hexad.achieverScore, disruptor: hexad.disruptorScore, player: hexad.playerScore }, completedAt: hexad.completedAt.toISOString() } : null,
    recentWorks: works.map((w) => ({ id: w.id, title: w.quest.title, description: `${w.quest.description}（自己ベスト ${w.bestScore}点）`, createMissionTitle: "作る課題", isFavorite: false, updatedAt: w.updatedAt.toISOString(), href: "/my-works" })),
    history,
  };
};

export const updateMascotByUserId = async (userId: string, mascotId: string) => {
  if (!isMascotId(mascotId)) throw new AppError(400, "INVALID_MASCOT", "Invalid mascot id");
  const user = await prisma.user.update({ where: { id: userId }, data: { selectedMascotId: mascotId }, select: { selectedMascotId: true } });
  return { selectedMascotId: user.selectedMascotId };
};

/**
 * ホームのチュートリアルを最後まで見たことを記録する（2026-12-10）。
 * 2回目以降は最初の時刻を残す。
 */
export const completeTutorialByUserId = async (userId: string) => {
  await prisma.user.updateMany({ where: { id: userId, tutorialCompletedAt: null }, data: { tutorialCompletedAt: new Date() } });
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { tutorialCompletedAt: true } });
  return { hasCompletedTutorial: user.tutorialCompletedAt !== null, tutorialCompletedAt: user.tutorialCompletedAt?.toISOString() ?? null };
};
