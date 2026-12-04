-- 単元ごとの実験条件（2026-12-04）。行がない単元は ExperimentAssignment に従う。
CREATE TABLE "ExperimentUnitAssignment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "experimentKey" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "condition" "FeedbackCondition" NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ExperimentUnitAssignment_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ExperimentUnitAssignment_userId_experimentKey_courseId_key"
ON "ExperimentUnitAssignment"("userId", "experimentKey", "courseId");

CREATE INDEX "ExperimentUnitAssignment_experimentKey_courseId_condition_idx"
ON "ExperimentUnitAssignment"("experimentKey", "courseId", "condition");

ALTER TABLE "ExperimentUnitAssignment"
ADD CONSTRAINT "ExperimentUnitAssignment_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
