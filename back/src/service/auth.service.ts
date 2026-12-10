import { Prisma } from "@prisma/client";

import { prisma } from "../lib/prisma";
import { autoAssignUnitConditions } from "./experimentAssignment.service";

type EnsureUserInput = {
  firebaseUid: string;
  displayName?: string | null;
};

const userInclude = {
  hexadResponse: {
    select: { id: true },
  },
} as const;

const updateExistingUser = async (firebaseUid: string, displayName?: string | null) => {
  const existing = await prisma.user.findUnique({ where: { firebaseUid }, select: { id: true } });
  if (!existing) return null;
  return prisma.user.update({
    where: { firebaseUid },
    data: { displayName: displayName ?? null },
    include: userInclude,
  });
};

/**
 * 新しいアカウントを作り、同じトランザクションで単元ごとの条件を割り当てる（2026-12-10）。
 * 条件は、作る前の User の人数の偶数・奇数で決める（experimentAssignment.service 参照）。
 * 同時に作られて人数の数え方がぶつかったときは Serializable の失敗としてやり直す。
 */
const createUserWithUnitConditions = async (firebaseUid: string, displayName?: string | null) => {
  const retries = 3;
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      return await prisma.$transaction(
        async (tx) => {
          const existingUserCount = await tx.user.count();
          const created = await tx.user.create({
            data: { firebaseUid, displayName: displayName ?? null },
            include: userInclude,
          });
          await autoAssignUnitConditions(tx, created.id, existingUserCount);
          return created;
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
      );
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // 同じ人の行が別のリクエストで先に作られた: 既存の行として扱う。
        if (error.code === "P2002") {
          const updated = await updateExistingUser(firebaseUid, displayName);
          if (updated) return updated;
        }
        if (error.code === "P2034" && attempt < retries - 1) continue;
      }
      throw error;
    }
  }
  throw new Error("Unreachable user creation state");
};

export const ensureUserService = async ({
  firebaseUid,
  displayName,
}: EnsureUserInput) => {
  const user =
    (await updateExistingUser(firebaseUid, displayName)) ??
    (await createUserWithUnitConditions(firebaseUid, displayName));

  return {
    id: user.id,
    firebaseUid: user.firebaseUid,
    displayName: user.displayName,
    experience: user.experience,
    knowledgeCardTableNumber: user.knowledgeCardTableNumber,
    selectedProfileAchievementId: user.selectedProfileAchievementId,
    selectedMascotId: user.selectedMascotId,
    selectedTargetAchievementId: user.selectedTargetAchievementId,
    hasHexadResponse: user.hexadResponse !== null,
    hasCompletedTutorial: user.tutorialCompletedAt !== null,
  };
};

export const getUserByFirebaseUidService = async (firebaseUid: string) => {
  const user = await prisma.user.findUnique({
    where: {
      firebaseUid,
    },
    include: {
      hexadResponse: {
        select: { id: true },
      },
    },
  });

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    firebaseUid: user.firebaseUid,
    displayName: user.displayName,
    experience: user.experience,
    knowledgeCardTableNumber: user.knowledgeCardTableNumber,
    selectedProfileAchievementId: user.selectedProfileAchievementId,
    selectedMascotId: user.selectedMascotId,
    selectedTargetAchievementId: user.selectedTargetAchievementId,
    hasHexadResponse: user.hexadResponse !== null,
    hasCompletedTutorial: user.tutorialCompletedAt !== null,
  };
};
