/**
 * Per-unit experiment condition (2026-12-04, owner instruction).
 * One learner can receive STANDARD in one unit and ROULETTE in another.
 * Units without a row keep the person-level condition (ExperimentAssignment).
 * Safe default is dry-run. A unit's condition is never changed after feedback
 * exists for that unit.
 *
 * Usage from back/:
 * npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<internal-user-id>
 *   (shows the current unit conditions)
 * npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<id> --course-id=<courseId> --condition=ROULETTE
 * npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<id> --course-id=<courseId> --condition=ROULETTE --apply
 */
import { prisma } from "../lib/prisma";
import {
  countUnitFeedback,
  isUnitAssignmentCondition,
  listUnitExperimentConditions,
  setUnitExperimentCondition,
} from "../service/experimentAssignment.service";

const USAGE = "Usage: --user-id=<id> [--course-id=<courseId> --condition=STANDARD|ROULETTE [--apply]]";

function parseArgs(argv: string[]) {
  const fields = new Map<string, string>();
  for (const arg of argv) {
    if (arg === "--apply") {
      if (fields.has("apply")) throw new Error("Duplicate --apply flag");
      fields.set("apply", "true");
      continue;
    }
    const match = /^--(user-id|course-id|condition)=([^\s]+)$/.exec(arg);
    const name = match?.[1], value = match?.[2];
    if (!name || !value || fields.has(name)) throw new Error(USAGE);
    fields.set(name, value);
  }
  const userId = fields.get("user-id");
  const courseId = fields.get("course-id");
  const condition = fields.get("condition");
  if (!userId) throw new Error(USAGE);
  if (!courseId && !condition && !fields.has("apply")) return { userId, set: null };
  if (!courseId || !isUnitAssignmentCondition(condition)) throw new Error(USAGE);
  return { userId, set: { courseId, condition, apply: fields.has("apply") } };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const current = await listUnitExperimentConditions(args.userId);
  if (!args.set) {
    console.log(JSON.stringify({ userId: args.userId, unitConditions: current }, null, 2));
    return;
  }
  const { courseId, condition, apply } = args.set;
  const existing = current.find((row) => row.courseId === courseId);
  const feedbackCount = await countUnitFeedback(prisma, args.userId, courseId);
  console.log(JSON.stringify({
    mode: apply ? "APPLY" : "DRY_RUN",
    courseId,
    currentCondition: existing?.condition ?? null,
    desiredCondition: condition,
    unitFeedbackCount: feedbackCount,
  }, null, 2));
  if (existing?.condition === condition) {
    console.log("Already assigned to requested condition; no change made.");
    return;
  }
  if (feedbackCount > 0) throw new Error("UNIT_FEEDBACK_ALREADY_EXISTS: cannot change this unit's condition after feedback generation");
  if (!apply) {
    console.log("No changes made. Re-run with --apply after confirming the allocation plan.");
    return;
  }
  await setUnitExperimentCondition(args.userId, courseId, condition);
  console.log("Unit assignment stored; historical feedback was not modified.");
}

void main()
  .catch((error) => { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
