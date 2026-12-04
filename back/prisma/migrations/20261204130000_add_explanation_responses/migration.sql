-- アルドへの説明の記録（2026-12-04）。追記のみ。
CREATE TYPE "ExplanationResponseStatus" AS ENUM ('ANSWERED', 'DONT_KNOW', 'DEFERRED');

CREATE TABLE "ExplanationResponse" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "promptId" TEXT NOT NULL,
    "askedPhaseKey" TEXT NOT NULL,
    "status" "ExplanationResponseStatus" NOT NULL,
    "text" TEXT,
    "promptVersion" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ExplanationResponse_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ExplanationResponse_userId_courseId_createdAt_idx"
ON "ExplanationResponse"("userId", "courseId", "createdAt");

CREATE INDEX "ExplanationResponse_userId_promptId_idx"
ON "ExplanationResponse"("userId", "promptId");

ALTER TABLE "ExplanationResponse"
ADD CONSTRAINT "ExplanationResponse_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
