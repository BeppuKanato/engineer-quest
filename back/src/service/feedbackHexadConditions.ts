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
export const HEXAD_DEFINITION_VERSION = "hexad-framing-ja-2026-11-v11";
export const HEXAD_DEFINITIONS: Record<HexadType, string> = {
  Achiever: "課題への挑戦、技能の向上、達成や熟達を価値として捉える傾向",
  Philanthropist: "他者への支援、貢献、意味のある目的への関与を価値として捉える傾向",
  Socialiser: "他者との交流、つながり、協働を価値として捉える傾向",
  FreeSpirit: "選択の自由、自律性、発見、創造的な探究を価値として捉える傾向",
  Player: "ポイント、バッジ、報酬など外的な報酬を価値として捉える傾向",
  Disruptor: "既存の仕組みを変えること、独自の試み、変化への影響を価値として捉える傾向",
};

/** Structured framing blocks for single-type conditions (TOP_1/ROULETTE). Each block guides
 * how to frame the next goal, feedback body focus, and recommendation reason.
 * The recommended actions and factual evidence stay unchanged.
 */
export const HEXAD_FRAMING_BLOCKS: Record<HexadType, string> = {
  Achiever: [
    "この学習者は、高いハードルを突破すること、自分の実力を証明して完全クリアへ進むことに強く動機づけられる傾向がある。",
    "・次の目標（nextGoalText）：承認済みの教育的な到達点を簡潔に示す。特性に合わせて到達点や課題を追加せず、価値の説明は主にreasonTextで行う。",
    "・現在地（currentState、必要時のみ）：観測事実で確認でき、他項目にない現在地だけを示す。特性に合わせた段階や実績を作らない。",
    "・取り組み方（nextStepText）：承認済みexpectedPracticeの内容・手順を保って具体的に説明する。特性による追加作業や手順変更はしない。",
    "・推薦の理由（reasonText）：自分の力で難所を突破し、実力が身についた手応えを得られる価値を1文で言い切る。"
  ].join("\n"),

  Philanthropist: [
      "この学習者は、先に進んだ自分の学びや工夫が、困っている初学者や後輩の助けになること（利他的な貢献・恩送り）に動機づけられる傾向がある。",
    "・次の目標（nextGoalText）：承認済みの教育的な到達点を簡潔に示す。特性に合わせて到達点や課題を追加せず、価値の説明は主にreasonTextで行う。",
    "・現在地（currentState、必要時のみ）：観測事実で確認でき、他項目にない現在地だけを示す。特性に合わせた段階や実績を作らない。",
    "・取り組み方（nextStepText）：承認済みexpectedPracticeの内容・手順を保って具体的に説明する。特性による追加作業や手順変更はしない。",
      "・推薦の理由（reasonText）：つまずきやすい理由まで言葉にしておくことで、これから学ぶ人の迷いを減らし、誰かの理解を支えるガイドが作れる価値を1文で言い切る（架空の交流事実は作らない）。"
    ].join("\n"),

    Socialiser: [
      "この学習者は、同じ立場・対等な仲間と「ここどう思った？」「なるほど！」と語り合い、共感や議論を通じてつながることに動機づけられる傾向がある。「教える・説明する」ではなく「対等な対話・意見交換」を軸にする。",
    "・次の目標（nextGoalText）：承認済みの教育的な到達点を簡潔に示す。特性に合わせて到達点や課題を追加せず、価値の説明は主にreasonTextで行う。",
    "・現在地（currentState、必要時のみ）：観測事実で確認でき、他項目にない現在地だけを示す。特性に合わせた段階や実績を作らない。",
    "・取り組み方（nextStepText）：承認済みexpectedPracticeの内容・手順を保って具体的に説明する。特性による追加作業や手順変更はしない。",
      "・推薦の理由（reasonText）：自分の考えを言葉にしておくことで、同じ単元を学ぶ仲間と議論したり、一緒に「なるほど」と確かめ合ったりする楽しさが広がる価値を1文で言い切る（架空の掲示板投稿や他者の存在は作らない）。"
    ].join("\n"),

  FreeSpirit: [
    "この学習者は、決められた型に縛られず、自分の着眼点とペースで自由に観察・探究することに動機づけられる傾向がある。",
    "・次の目標（nextGoalText）：承認済みの教育的な到達点を簡潔に示す。特性に合わせて到達点や課題を追加せず、価値の説明は主にreasonTextで行う。",
    "・現在地（currentState、必要時のみ）：観測事実で確認でき、他項目にない現在地だけを示す。特性に合わせた段階や実績を作らない。",
    "・取り組み方（nextStepText）：承認済みexpectedPracticeの内容・手順を保って具体的に説明する。特性による追加作業や手順変更はしない。",
    "・推薦の理由（reasonText）：自分のやり方とペースで観察することで、教科書をなぞるだけでは得られない自分なりの発見を楽しめる面白さを1文で言い切る。"
  ].join("\n"),

  Player: [
    "この学習者は、活動を通じて得られるポイント・バッジ・獲得物など、外的な報酬に価値を感じる傾向がある。知識・技能の向上そのものや、効率・課題達成を外的報酬に置き換えない。",
    "外的報酬の価値を説明できるのは、その推薦行動との対応・獲得条件・未獲得であることが入力から確認できる場合だけである。state.cardsの所持情報だけから、次の行動の獲得物や解除条件を推測しない。",
    "nextGoalTextとnextStepTextは承認済みの到達点・expectedPracticeを維持する。praise・strength・improvementは観測された事実と根拠だけを示す。",
    "reasonTextでは、入力で確認できる外的報酬があれば、その獲得につながる価値を示す。なければ教育的な理由を保ち、架空のポイント・実績・記録機能・獲得物を作らない。攻略・武器・知識パーツの比喩だけで適応したことにしない。",
    "rewardContextに報酬情報の不足が示されていれば、適応に限界があることをhexadAudit.rationaleで明記する。学習者向け本文へ内部監査情報を出さない。"
  ].join("\n"),

  Disruptor: [
    "この学習者は、既存の仕組みを変えることや、その改善・変化に自分が影響を与えることに価値を感じる傾向がある。単なる境界条件の検証、意地悪な入力、自由な探索だけを変化への動機と同一視しない。",
    "承認された取り組みが既存の仕組みの改善・変更に直接つながる場合は、reasonTextでその変化や影響の価値を説明する。承認されていない改善提案、実装変更、別解の作成、追加テスト、教材やシステムへの干渉は求めない。",
    "nextGoalTextとnextStepTextは承認済みの到達点・expectedPracticeを維持する。praise・strength・improvementの根拠を特性に合わせて変えない。",
    "承認された行動に変更・改善の機会がなければ教育的な理由を保ち、仕組みを変えられると約束しない。適応の限界はhexadAudit.rationaleに記録し、架空の変更機会で埋めない。"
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
  };
};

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
  // No arbitrary fallback until participant assignment and analysis rules are agreed.
  if (total === 0) throw new Error("ROULETTE_NO_ELIGIBLE_TYPE");
  const weights = Object.fromEntries(HEXAD_TYPES.map((type, i) => [type, values[i]])) as Record<HexadType, number>;
  const probabilities = Object.fromEntries(HEXAD_TYPES.map((type, i) => [type, values[i] / total])) as Record<HexadType, number>;
  return { type: HEXAD_TYPES[pickIndex(values, random)], weights, probabilities };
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
      rouletteWeights: drawn.weights, rouletteProbabilities: drawn.probabilities },
  };
}
