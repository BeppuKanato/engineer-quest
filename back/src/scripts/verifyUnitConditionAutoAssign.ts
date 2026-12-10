/**
 * 単元ごとの条件の自動割り当て（2026-12-10）の検証。DB には接続しない。
 * - アカウントを作る前の User の人数の偶数・奇数で、幅優先探索と深さ優先探索の STANDARD / ROULETTE が入れ替わること
 * - 対象のコース ID が seed の BFS_COURSE_ID / DFS_COURSE_ID と一致すること
 * - アカウントを作る処理が、人数を数えて自動割り当てを呼んでいること
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { FeedbackCondition } from "@prisma/client";

import { BFS_COURSE_ID, DFS_COURSE_ID } from "../../prisma/seedData/knowledgeCardSeed";
import {
  AUTO_ASSIGNED_BFS_COURSE_ID,
  AUTO_ASSIGNED_DFS_COURSE_ID,
  unitConditionsForUserCount,
} from "../service/experimentAssignment.service";

const { STANDARD, ROULETTE } = FeedbackCondition;

async function main() {
  assert.equal(AUTO_ASSIGNED_BFS_COURSE_ID, BFS_COURSE_ID, "BFS のコース ID が seed と一致しない");
  assert.equal(AUTO_ASSIGNED_DFS_COURSE_ID, DFS_COURSE_ID, "DFS のコース ID が seed と一致しない");

  assert.deepEqual(unitConditionsForUserCount(0), [
    { courseId: BFS_COURSE_ID, condition: STANDARD },
    { courseId: DFS_COURSE_ID, condition: ROULETTE },
  ]);
  assert.deepEqual(unitConditionsForUserCount(1), [
    { courseId: BFS_COURSE_ID, condition: ROULETTE },
    { courseId: DFS_COURSE_ID, condition: STANDARD },
  ]);

  // 連番で交互になり、どの人も2単元で両方の条件を1回ずつ受ける。
  const counts = { bfsStandard: 0, bfsRoulette: 0 };
  for (let count = 0; count < 100; count += 1) {
    const [bfs, dfs] = unitConditionsForUserCount(count);
    assert.notEqual(bfs.condition, dfs.condition);
    if (bfs.condition === STANDARD) counts.bfsStandard += 1;
    else counts.bfsRoulette += 1;
  }
  assert.deepEqual(counts, { bfsStandard: 50, bfsRoulette: 50 });

  for (const invalid of [-1, 1.5, Number.NaN]) {
    assert.throws(() => unitConditionsForUserCount(invalid));
  }

  const authService = await readFile(join(__dirname, "../service/auth.service.ts"), "utf8");
  assert.ok(authService.includes("await tx.user.count()"), "アカウント作成で人数を数えていない");
  assert.ok(
    authService.includes("autoAssignUnitConditions(tx, created.id, existingUserCount)"),
    "アカウント作成で単元の条件を自動で割り当てていない"
  );

  console.log("verify:unit-condition-auto-assign OK");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
