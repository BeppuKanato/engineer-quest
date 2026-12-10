import assert from "node:assert/strict";
import {
  HEXAD_TYPES, HEXAD_DEFINITIONS, HEXAD_FRAMING_BLOCKS, HEXAD_DEFINITION_VERSION, resolveHexadCondition,
  selectTop1, selectRoulette, type HexadScores,
} from "../service/feedbackHexadConditions";

assert.equal(HEXAD_DEFINITION_VERSION, "hexad-framing-ja-2026-12-v32");

// v21: blocks frame meaningText / inviteText only, without forced claims or cues.
for (const type of HEXAD_TYPES) {
  for (const gone of ["言い切る", "合図", "reasonText", "nextStepText", "nextGoalText", "currentState"]) {
    assert(!HEXAD_FRAMING_BLOCKS[type].includes(gone), type + " block must not include " + gone);
  }
}

const normal: HexadScores = {
  Achiever: 24, Philanthropist: 12, Socialiser: 12,
  FreeSpirit: 12, Player: 12, Disruptor: 12,
};
const ties: HexadScores = { ...normal, Socialiser: 24 };
assert.equal(selectTop1(normal).type, "Achiever");
assert.deepEqual(selectTop1(ties, () => 0).ties, ["Achiever", "Socialiser"]);
assert.equal(selectTop1(ties, () => 0.99).type, "Socialiser");

const standard = resolveHexadCondition("STANDARD", null);
assert.equal(standard.promptContext, null);
const top = resolveHexadCondition("TOP_1", ties, "Socialiser");
assert.deepEqual(top.audit.top1Ties, ["Achiever", "Socialiser"]);
assert.deepEqual(top.promptContext, { kind: "single", type: "Socialiser", definition: HEXAD_FRAMING_BLOCKS.Socialiser });
assert(!JSON.stringify(top.promptContext).includes("24"), "single-type prompt cannot leak raw scores");
assert.throws(() => resolveHexadCondition("TOP_1", normal, "Player"), /TOP1_FIXED_TYPE_MISMATCH/);

const roulette = resolveHexadCondition("ROULETTE", ties, null, () => 0.9);
assert.deepEqual(roulette.promptContext, { kind: "single", type: "Socialiser", definition: HEXAD_FRAMING_BLOCKS.Socialiser });
assert.equal(roulette.audit.rouletteWeights?.Achiever, 8);
assert.equal(roulette.audit.rouletteWeights?.Socialiser, 8);
assert.equal(roulette.audit.rouletteWeights?.Player, 0);
assert.equal(roulette.audit.rouletteProbabilities?.Achiever, 0.5);
assert.equal(selectRoulette(normal, () => 0.5).type, "Achiever");
// 2026-12-10: no type above 16 -> highest score, ties broken by HEXAD_TYPES order (no randomness).
const flat = selectRoulette(Object.fromEntries(HEXAD_TYPES.map(t => [t, 16])) as HexadScores, () => 0.99);
assert.equal(flat.type, "Achiever");
assert.equal(flat.fallback, "MAX_SCORE_FIRST_IN_TYPE_ORDER");
assert.equal(flat.probabilities.Achiever, 1);
const low = { Achiever: 8, Philanthropist: 12, Socialiser: 15, FreeSpirit: 15, Player: 4, Disruptor: 10 } as HexadScores;
assert.equal(selectRoulette(low, () => 0).type, "Socialiser");
assert.equal(selectRoulette(low, () => 0.99).type, "Socialiser");
const lowDecision = resolveHexadCondition("ROULETTE", low, null, () => 0.5);
assert.equal(lowDecision.audit.selectedType, "Socialiser");
assert.equal(lowDecision.audit.rouletteFallback, "MAX_SCORE_FIRST_IN_TYPE_ORDER");
assert.equal(resolveHexadCondition("ROULETTE", normal, null, () => 0.5).audit.rouletteFallback, null);

const multi = resolveHexadCondition("MULTI", ties);
assert.equal(multi.promptContext?.kind, "multi");
if (multi.promptContext?.kind === "multi") {
  assert.deepEqual(multi.promptContext.scores, ties);
  assert.deepEqual(multi.promptContext.definitions, HEXAD_DEFINITIONS);
}
assert.throws(() => resolveHexadCondition("MULTI", { ...ties, Achiever: 29 }), /INVALID_HEXAD_SCORES/);
console.log("PASS: four HEXAD context contracts, TOP-1 ties, roulette weights/zero case, MULTI scores");
