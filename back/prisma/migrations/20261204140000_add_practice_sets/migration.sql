-- 問題集（2026-12-04）。フィードバックの対象ごとに1つ、中身は作成時に固定。
CREATE TABLE "PracticeSet" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "sourceKey" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PracticeSet_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PracticeSetItem" (
    "id" TEXT NOT NULL,
    "setId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "phaseKey" TEXT NOT NULL,
    "assessmentId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "answeredAt" TIMESTAMP(3),
    "correct" BOOLEAN,

    CONSTRAINT "PracticeSetItem_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PracticeSet_userId_sourceKey_key" ON "PracticeSet"("userId", "sourceKey");
CREATE INDEX "PracticeSet_userId_courseId_createdAt_idx" ON "PracticeSet"("userId", "courseId", "createdAt");
CREATE UNIQUE INDEX "PracticeSetItem_setId_position_key" ON "PracticeSetItem"("setId", "position");

ALTER TABLE "PracticeSet"
ADD CONSTRAINT "PracticeSet_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "PracticeSetItem"
ADD CONSTRAINT "PracticeSetItem_setId_fkey"
FOREIGN KEY ("setId") REFERENCES "PracticeSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
