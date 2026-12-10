-- ホームのチュートリアル（画像と一文）を最後まで見た時刻（2026-12-10）。
-- null は未表示。既存のユーザーも null になり、次にホームを開いたときに一度表示される。

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "tutorialCompletedAt" TIMESTAMP(3);
