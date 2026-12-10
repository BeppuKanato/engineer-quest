/**
 * HEXAD feedback condition policy (v2).
 * Type definitions are operational descriptions, not diagnostic labels.
 * Do not expose score snapshots to the LLM for TOP_1/ROULETTE.
 */
export const HEXAD_TYPES = [
  "Achiever", "Philanthropist", "Socialiser", "FreeSpirit", "Player", "Disruptor",
] as const;
export type HexadType = typeof HEXAD_TYPES[number];
export type HexadScores = Record<HexadType, number>;
export type ResearchFeedbackCondition = "STANDARD" | "TOP_1" | "ROULETTE" | "MULTI";

// Review wording and its source before locking the participant experiment.
// v13 (2026-12): Player/Disruptor blocks rewritten unconditionally (see
// docs/framing-player-disruptor-fix-2026-12-02.md). The number v12 is skipped:
// it was consumed by the revoked two-slot framing draft and must not be
// reused for a different definition.
// v14 (2026-12-02): the currentState line in all six blocks made unconditional
// (「必要時のみ」 removed); currentState is now always present (see
// docs/current-state-always-2026-12-02.md). No type-specific framing changed.
// v15 (2026-12-02): two-slot framing. The type value framing moves out of
// reasonText into meaningText (slot 1, the value of the completed learning)
// and inviteText (slot 2, the value of the next action); reasonText returns
// to a common educational reason in all conditions. Per-slot definitions
// follow the approved spec (2026-12-02_2スロットフレーミング復活仕様.md,
// canonical definitions in the 2026-12-01 draft §3). See
// docs/two-slot-framing-2026-12-02.md.
// v16 (2026-12-03): body-text framing. The thesis operation was redefined
// (2026-12-03) from "framing confined to two slots" to 文面調整 covering the
// whole text: the type value framing now extends beyond meaningText /
// inviteText to the body fields (praise / strength / improvement headlines
// and bodies, nextStepText, reasonText) at the same strength as the slots.
// Only the facts from the learning record and the recommendation selection
// stay fixed. See docs/body-text-framing-2026-12-03.md.
// v17 (2026-12-03): next-step merge. The separate nextGoalText (goal) and
// nextStepText (guidance) lines merge into one nextActionText line per
// recommendation: approved action first, destination (到達点) in the latter
// half, no repeated scene paraphrases or procedure focus points. The
// reasonText line becomes a two-sentence form (sentence 1 = record-based
// educational reason, sentence 2 = the type value framing, ~120 chars in
// total). See docs/body-text-framing-2026-12-03.md §5.
// v18 (2026-12-03): framing scope fix (owner decision 2026-12-03). The
// body-text extension of v16 is revoked: the type value framing now lives
// ONLY in meaningText, inviteText, and the second sentence of reasonText;
// praise / strength / improvement stay factual in all conditions. The
// next-step merge of v17 is also revoked: nextGoalText (destination only)
// and nextStepText (approved action as-is) are separate fields again
// (feedback-result-v5 / Stage 2 v19), while the two-sentence reasonText
// form of v17 is kept. See docs/framing-scope-fix-2026-12-03.md.
// v19 (2026-12-03): blocks describe the two slots only. Wording that forced a
// fixed claim ("言い切る") or a type cue for classifiers ("合図") is removed;
// a value may be used only when the completed learning / approved action
// really offers it. See docs/common-text-then-framing-2026-12-03.md.
// v21 (2026-12-03): Socialiser must not imply a partner in the activity.
// v20 (2026-12-03): Player only. Rewards in rewardContext are future rewards;
// v19 output claimed them as already obtained.
// v23: motive-specific, grounded transfer without requiring a game feature.
// v32 (2026-12-08): Philanthropist / Socialiser no longer invoke hypothetical
// other learners; the value is a property of the learner's own outcome
// (shareable with someone / common ground with peers).
export const HEXAD_DEFINITION_VERSION = "hexad-framing-ja-2026-12-v32";
/** STANDARD framing: one learning value shared by every learner. */
export const COMMON_VALUE_FRAMING = [
  "すべての学習者に共通の価値づけを使う。",
  "・意味づけ（meaningText、80字以内）：今回確かめた内容が、この先の学習の理解にどう役立つかを伝える。",
  "・誘い（inviteText）：次の行動で、何が分かるようになるかを伝える。",
  "・難所の突破や完全クリア、他者への貢献、交流、自由な選択、報酬や蓄積、既存のやり方を疑うことは価値として使わない。",
].join("\n");
export const HEXAD_DEFINITIONS: Record<HexadType, string> = {
  Achiever: "課題への挑戦、技能の向上、達成や熟達を価値として捉える傾向",
  Philanthropist: "他者への支援、貢献、意味のある目的への関与を価値として捉える傾向",
  Socialiser: "他者との交流、つながり、協働を価値として捉える傾向",
  FreeSpirit: "選択の自由、自律性、発見、創造的な探究を価値として捉える傾向",
  Player: "ポイント、バッジ、報酬など外的な報酬を価値として捉える傾向",
  Disruptor: "既存の仕組みを変えること、独自の試み、変化への影響を価値として捉える傾向",
};

/** Framing blocks for single-type conditions (TOP_1/ROULETTE): how to frame the
 * two slots (meaningText / inviteText). Every other field is frozen common text. */
export const HEXAD_FRAMING_BLOCKS: Record<HexadType, string> = {
  Achiever: [
    "この学習者は、高いハードルを突破すること、自分の実力を証明して完全クリアへ進むことに強く動機づけられる傾向がある。",
    "・意味づけ（meaningText、80字以内）：今回の記録で実際に確かめられた具体的な技能を、小さな到達点として示す。単に次の教材に役立つと述べるだけではなく、何をできたと確認できるかを伝える。正解数・問題数などの数字では数えない。順位や能力のレッテル（「優秀だ」「トップだ」）は使わない。",
    "・誘い（inviteText）：次の行動で、どんな技能をどの達成基準で確かめられるかを伝える。新しい達成基準を作らず、共通本文にある技能のうち、今回はどの一段を確認できるかを示す。共通本文にある実績なら、獲得物ではなく条件が示す技能や挑戦を重視する。",
  ].join("\n"),

  Philanthropist: [
      "この学習者は、自分の学びや工夫が、誰かの理解を助けうるものになること（知識の共有・利他的な貢献）に動機づけられる傾向がある。",
      "・意味づけ（meaningText、80字以内）：称賛か強みに明示された、今回実際に整理できた判断だけを受けて、その判断が人に伝えられる・手渡せる形になっていることを示す。何を伝えうるかを具体的な判断で書く。価値は学習者自身の理解の性質として書き、他者を主語にしない（「〜で迷う人が…」「初学者の助けになります」とはしない）。受け手がいる、助けになる、役に立ったとは書かない。解けなかった点まで説明できるとは言わない。他者のための努力を義務づけない。「君は優しい人だ」のような評価はしない。",
      "・誘い（inviteText）：承認済みの行動で、どの判断を人に伝えられる形に整えられるかを示す。説明・投稿・教えることを行動として求めない（推奨行動は全条件で同じ）。返信やメモの投稿は承認済みの場合だけ言及する。前の文と同じ判断を語尾だけ変えて繰り返さない。",
    ].join("\n"),

    Socialiser: [
      "この学習者は、同じ立場・対等な仲間と語り合い、共感や意見交換を通じてつながることに動機づけられる傾向がある。「教える・説明する」ではなく、対等な仲間との共通の話題を軸にする。",
      "・意味づけ（meaningText、80字以内）：今回確かめた具体的な判断が、同じ単元を学ぶ人と対等に話せる共通の話題・足場になることを、共通本文の判断に即して示す。他の人の見方を知っている、比べられる、出会えるとは書かない。他者を主語にしない。実際に意見を交わしたとは書かない。",
      "・誘い（inviteText）：承認済みの行動で、同じ単元を学ぶ人と共有できる話題（どこに注目したか、どの判断で迷いやすいか等）が何か増えるかを示す。会話や投稿を行動として求めない。公開投稿などで実際に他者とやり取りできると言うのは、共通本文にその導線がある場合だけ。教える価値に置き換えず、一人で学ぶことを否定しない。",
    ].join("\n"),

  FreeSpirit: [
    "この学習者は、決められた型に縛られず、自分の着眼点とペースで自由に観察・探究することに動機づけられる傾向がある。",
    "・意味づけ（meaningText、80字以内）：実際に選んだ疑問や試し方の価値、または今回得た具体的な理解から、自分が次にどこに着目するか見つけられる価値を示す。全員に同じ選択問題で正答しただけでは、自分で学び方を選んだとはみなさない。決まりの否定や、型への反発の称賛はしない。",
    "・誘い（inviteText）：次の行動の中で、自分なりの疑問や注目点を持てる具体的な場面を示す。既定の手順でも、自分で関心を向けることと、別の教材や実装モードを選べることは区別する。「自分のペースで」と添えることや、単に疑問形で「何行か」を尋ねることだけでは適応とみなさない。学習者自身が何に関心を向ける余地を持つかが読めるようにする。行動の省略を促さない。アルドへの相談では、自分で選んだ疑問や予想を掘り下げることを強調できる。",
  ].join("\n"),

  Player: [
    "何かを得て蓄えたり、手元に残して次も使えるようにしたりする価値に着目する。実在する報酬や収集物は有力な材料だが必須ではない。XPやレベル、ポイントには触れない。",
    "・意味づけ（meaningText、80字以内）：今回実際に確かめた判断や処理のうち、次にも持ち越せる具体的なものを一つ示す。自然なつながりがあれば、共通でまだ獲得していないと確認された報酬を目指す価値を優先し、確かめた学びを準備として示す。所持が確認できたカードや実績を使ってもよい。未獲得のものを今回の成果と呼ばない。",
    "・誘い（inviteText）：次の行動で手元に残る判断手順や見分け方など、何が具体的に増えて持ち帰れるかを示す。目指せる実在の報酬が共通に示されているなら、推薦された行動がどの準備につながるかを伝えてよい。条件を満たしたことにはせず、報酬を追うための別行動も求めない。具体的な対象なしに、手応え・理解の向上・自信を得るだけではPlayerとしない。",
    "報酬への準備、技能として持ち帰れるもの、実際の獲得・進捗更新は区別する。学んだ知識そのものを架空のカード・実績に言い換えない。両欄に同じ機能名や決まった語を入れる必要はない。",
  ].join("\n"),

  Disruptor: [
    "この学習者は、既存のやり方をそのまま受け取らず、疑い、別の見方ややり方を試すことに価値を感じる傾向がある。単なる境界条件の検証や、意地悪な入力だけを変化への動機と同一視しない。",
    "・意味づけ（meaningText、80字以内）：今回の具体的な判断が、何を当然と見なさずに済む手がかりになるかを伝える。実際に前提を見直したと書くのは記録がある場合だけ。図からコードへ同じ規則を写すだけでは、やり方への異議や検証とはみなさない。「君は〜な人だ」のような評価はしない。",
    "・誘い（inviteText）：推薦された行動の中で、共通本文に関係するどんな前提や手順を鵜呑みにせず確かめられるか、その価値を伝える。既存の処理や判断がコードのどこにあるかをたどるだけでは、前提を疑ったことにならない。元の行動に含まれる具体的な前提に絞り、何を鵜呑みにせず見られるかを示す。承認されていない改善提案や実装変更は求めず、仕組みを変えられると約束しない。アルドへの相談では、記録にある手順や実装の前提を見直し、何を検証するかを整理する価値を示せる。",
  ].join("\n"),
};
export type SingleTypeContext = {
  kind: "single";
  type: HexadType;
  definition: string;
};
export type MultiTypeContext = {
  kind: "multi";
  scores: HexadScores;
  definitions: Record<HexadType, string>;
};
export type HexadPromptContext = null | SingleTypeContext | MultiTypeContext;
export type HexadDecision = {
  condition: ResearchFeedbackCondition;
  definitionVersion: typeof HEXAD_DEFINITION_VERSION;
  promptContext: HexadPromptContext;
  audit: {
    scores: HexadScores | null;
    selectedType: HexadType | null;
    top1Ties: HexadType[];
    rouletteWeights: Record<HexadType, number> | null;
    rouletteProbabilities: Record<HexadType, number> | null;
    /** ROULETTE only: set when no type scored above 16 and the max-score fallback chose the type (2026-12-10). */
    rouletteFallback?: typeof ROULETTE_FALLBACK_MAX_SCORE | null;
  };
};
export const ROULETTE_FALLBACK_MAX_SCORE = "MAX_SCORE_FIRST_IN_TYPE_ORDER" as const;

export function assertHexadScores(value: unknown): asserts value is HexadScores {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("HEXAD_SCORES_REQUIRED");
  const row = value as Record<string, unknown>;
  if (HEXAD_TYPES.some(type => !Number.isInteger(row[type]) || Number(row[type]) < 4 || Number(row[type]) > 28) ||
      Object.keys(row).length !== HEXAD_TYPES.length) throw new Error("INVALID_HEXAD_SCORES");
}
function pickIndex(weights: number[], random: () => number): number {
  const r = random();
  if (!Number.isFinite(r) || r < 0 || r >= 1) throw new Error("INVALID_RANDOM_VALUE");
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) throw new Error("ROULETTE_NO_ELIGIBLE_TYPE");
  const threshold = r * total;
  let cursor = 0;
  for (let i = 0; i < weights.length; i++) {
    cursor += weights[i];
    if (cursor > threshold) return i;
  }
  return weights.length - 1;
}

/** TOP-1 tie is resolved ONCE and the returned type must be persisted per learner. */
export function selectTop1(scores: HexadScores, random: () => number = Math.random): { type: HexadType; ties: HexadType[] } {
  assertHexadScores(scores);
  const max = Math.max(...HEXAD_TYPES.map(type => scores[type]));
  const ties = HEXAD_TYPES.filter(type => scores[type] === max);
  return { type: ties[pickIndex(ties.map(() => 1), random)], ties };
}

/** ROULETTE is sampled once per NEW feedback, not once per failed retry. */
export function selectRoulette(scores: HexadScores, random: () => number = Math.random) {
  assertHexadScores(scores);
  const values = HEXAD_TYPES.map(type => Math.max(0, scores[type] - 16));
  const total = values.reduce((a, b) => a + b, 0);
  const weights = Object.fromEntries(HEXAD_TYPES.map((type, i) => [type, values[i]])) as Record<HexadType, number>;
  if (total === 0) {
    // Fallback agreed by the repository owner on 2026-12-10: when every type scores 16 or less,
    // use the highest score deterministically; ties go to the first type in HEXAD_TYPES order.
    const max = Math.max(...HEXAD_TYPES.map(type => scores[type]));
    const type = HEXAD_TYPES.find(candidate => scores[candidate] === max)!;
    const probabilities = Object.fromEntries(HEXAD_TYPES.map(candidate => [candidate, candidate === type ? 1 : 0])) as Record<HexadType, number>;
    return { type, weights, probabilities, fallback: ROULETTE_FALLBACK_MAX_SCORE };
  }
  const probabilities = Object.fromEntries(HEXAD_TYPES.map((type, i) => [type, values[i] / total])) as Record<HexadType, number>;
  return { type: HEXAD_TYPES[pickIndex(values, random)], weights, probabilities, fallback: null };
}

/**
 * Produce the versioned condition-specific prompt context and a separate audit
 * record. Only promptContext is allowed in Stage2 LLM input.
 */
export function resolveHexadCondition(
  condition: ResearchFeedbackCondition,
  scores: HexadScores | null,
  fixedTop1: HexadType | null = null,
  random: () => number = Math.random,
): HexadDecision {
  if (condition === "STANDARD") return {
    condition, definitionVersion: HEXAD_DEFINITION_VERSION, promptContext: null,
    audit: { scores: scores ? { ...scores } : null, selectedType: null, top1Ties: [], rouletteWeights: null, rouletteProbabilities: null },
  };
  assertHexadScores(scores);
  if (condition === "MULTI") return {
    condition, definitionVersion: HEXAD_DEFINITION_VERSION,
    // App-side difference from the tuning four-arm set (deliberate, kept in the
    // v19 integration): MULTI keeps the short HEXAD_DEFINITIONS. Its all-types
    // wording is undecided and MULTI is outside the app experiment design
    // (conditions are STANDARD / TOP_1 / ROULETTE), so the tuning variant that
    // substitutes the Player/Disruptor framing blocks here is NOT ported.
    promptContext: { kind: "multi", scores: { ...scores }, definitions: { ...HEXAD_DEFINITIONS } },
    audit: { scores: { ...scores }, selectedType: null, top1Ties: [], rouletteWeights: null, rouletteProbabilities: null },
  };
  if (condition === "TOP_1") {
    const max = Math.max(...HEXAD_TYPES.map(type => scores[type]));
    const ties = HEXAD_TYPES.filter(type => scores[type] === max);
    // Fixed choice must exist in the initially tied highest group. Fail closed
    // on an inconsistent saved assignment rather than silently redrawing.
    if (fixedTop1 && !ties.includes(fixedTop1)) throw new Error("TOP1_FIXED_TYPE_MISMATCH");
    const type = fixedTop1 ?? selectTop1(scores, random).type;
    return {
      condition, definitionVersion: HEXAD_DEFINITION_VERSION,
      promptContext: { kind: "single", type, definition: HEXAD_FRAMING_BLOCKS[type] },
      audit: { scores: { ...scores }, selectedType: type, top1Ties: ties, rouletteWeights: null, rouletteProbabilities: null },
    };
  }
  const drawn = selectRoulette(scores, random);
  return {
    condition, definitionVersion: HEXAD_DEFINITION_VERSION,
    promptContext: { kind: "single", type: drawn.type, definition: HEXAD_FRAMING_BLOCKS[drawn.type] },
    audit: { scores: { ...scores }, selectedType: drawn.type, top1Ties: [],
      rouletteWeights: drawn.weights, rouletteProbabilities: drawn.probabilities, rouletteFallback: drawn.fallback },
  };
}
