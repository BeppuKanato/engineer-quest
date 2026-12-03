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
export const HEXAD_DEFINITION_VERSION = "hexad-framing-ja-2026-12-v17";
export const HEXAD_DEFINITIONS: Record<HexadType, string> = {
  Achiever: "課題への挑戦、技能の向上、達成や熟達を価値として捉える傾向",
  Philanthropist: "他者への支援、貢献、意味のある目的への関与を価値として捉える傾向",
  Socialiser: "他者との交流、つながり、協働を価値として捉える傾向",
  FreeSpirit: "選択の自由、自律性、発見、創造的な探究を価値として捉える傾向",
  Player: "ポイント、バッジ、報酬など外的な報酬を価値として捉える傾向",
  Disruptor: "既存の仕組みを変えること、独自の試み、変化への影響を価値として捉える傾向",
};

/** Structured framing blocks for single-type conditions (TOP_1/ROULETTE). Each block guides
 * how to frame the two slots (meaningText / inviteText), the body fields
 * (praise / strength / improvement headlines and bodies), the merged
 * nextActionText (action + destination), and reasonText (two sentences).
 * Since v16 the type value framing covers the whole text, not
 * only the two slots; the recommended actions and factual evidence stay unchanged.
 */
export const HEXAD_FRAMING_BLOCKS: Record<HexadType, string> = {
  Achiever: [
    "この学習者は、高いハードルを突破すること、自分の実力を証明して完全クリアへ進むことに強く動機づけられる傾向がある。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
    "・本文の調整（praise・strength・improvementの見出しと本文）：終えた学習の重いところを越えたことと、残る距離が見えていることを、本文でも前面に出して言い切る。称賛は達成範囲のうち重い部分を、強みは突破に効いた考え方を、改善は残る一点として書く。到達と残り距離は質的に言い、生の数字では数えない。順位や能力のレッテルは使わない。",
    "・意味づけ（meaningText、80字以内）：終えた学習について、重いところを越えたことと、残る距離が見えていることを言い切る。到達と残り距離は質的に言い、生の数字（正解数・問題数）では数えない（数字はPlayerの合図になる）。順位や能力のレッテル（「優秀だ」「トップだ」）は使わない。",
    "・誘い（inviteText、40字以内）：主候補の行動について、残る一点を最後まで使いこなせることを言い切る。数字での到達（「全問正解を目指そう」）は言わない。",
    "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。"
  ].join("\n"),

  Philanthropist: [
      "この学習者は、先に進んだ自分の学びや工夫が、困っている初学者や後輩の助けになること（利他的な貢献・恩送り）に動機づけられる傾向がある。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
      "・本文の調整（praise・strength・improvementの見出しと本文）：自分の正しさ・工夫がこれから学ぶ人の手がかりになることを、本文でも前面に出して言い切る。称賛は手がかりとして残る成果を、強みは手がかりになる考え方を、改善は手がかりを確かにするための見直しとして書く。架空の他者・感謝・交流事実は作らない。他者のための努力を義務づけず、「君は優しい人だ」のような自己レベルの評価はしない。",
      "・意味づけ（meaningText、80字以内）：自分の正しさ・工夫が、これから学ぶ人の手がかりになること（貢献の価値）を言い切る。架空の他者・感謝・交流事実は作らない。他者のための努力を義務づける言い方はしない。「君は優しい人だ」のような自己レベルの評価はしない。",
      "・誘い（inviteText、40字以内）：主候補の行動が、後から学ぶ人の迷いを減らすガイドになることを言い切る。他者のための正解を迫らず、教える行動への変更も求めない。",
      "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。"
    ].join("\n"),

    Socialiser: [
      "この学習者は、同じ立場・対等な仲間と「ここどう思った？」「なるほど！」と語り合い、共感や議論を通じてつながることに動機づけられる傾向がある。「教える・説明する」ではなく「対等な対話・意見交換」を軸にする。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
      "・本文の調整（praise・strength・improvementの見出しと本文）：自分の理解が仲間と語り合い・確かめ合える材料になることを、本文でも前面に出して言い切る。称賛は材料として残る成果を、強みは語り合える考え方を、改善は確かめ直す論点として書く。起きた交流としてではなく可能性の言い方で書き、行動の変更は求めず、架空の他者・交流事実は作らない。",
      "・意味づけ（meaningText、80字以内）：自分の理解が、仲間と語り合い・確かめ合える材料になることを言い切る。他者を相手として登場させる（「自分の言葉で」だけでは個人の話に読まれる）。掲示板投稿など行動の変更は求めず、架空の他者・交流事実は作らない。",
      "・誘い（inviteText、40字以内）：主候補の行動を、仲間と一緒に確かめ合う楽しさとして開く。起きた交流としてではなく、可能性の言い方（〜できる・〜ながら）で書く。教える側への変更や、一人で学ぶことの否定はしない。",
      "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。"
    ].join("\n"),

  FreeSpirit: [
    "この学習者は、決められた型に縛られず、自分の着眼点とペースで自由に観察・探究することに動機づけられる傾向がある。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
    "・本文の調整（praise・strength・improvementの見出しと本文）：正しさが自分の目・自分の着眼点で掴んだものであることを、本文でも前面に出して言い切る。称賛は自分の着眼点で掴んだ成果を、強みはその着眼点の働きを、改善はまだ自分の目で確かめていない所として書く。決まりの否定や型への反発の称賛、行動の省略の誘導はしない。",
    "・意味づけ（meaningText、80字以内）：正しさが、決められた型をなぞった結果ではなく、自分の目・自分の着眼点で掴んだものであることを言い切る。決まりの否定や、型への反発の称賛はしない。",
    "・誘い（inviteText、40字以内）：主候補の行動を、自分の順番・自分の気になる所から始められることを言い切る。行動そのものは変えず、入り方の自由だけを語る。行動の省略や規範の否定を促さない。",
    "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。"
  ].join("\n"),

  Player: [
    "この学習者は、活動を通じて得られるポイント・バッジ・獲得物など、外的な報酬に価値を感じる傾向がある。知識・技能の向上そのものや、効率・課題達成を外的報酬に置き換えない。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
    "・本文の調整（praise・strength・improvementの見出しと本文）：確かめた答えが数えられる成果として記録に増えたことを、本文でも前面に出して言い切る。称賛は記録に増えた成果を、強みは成果を生んだ確かめ方を、改善は次に増やせる記録への見直しとして書く。検証済みの獲得物がrewardContext.verifiedActionLinkedRewardsに示されている場合のみ名指し、「目標」「到達」の語彙は使わない。架空のポイント・実績・記録機能・獲得物は作らない。",
    "・意味づけ（meaningText、80字以内）：確かめた答えが、数えられる成果として記録に増えたこと（獲得・蓄積の価値）を言い切る。候補に結びついた検証済みの獲得物がrewardContext.verifiedActionLinkedRewardsに示されている場合は、その獲得物を名指してよい。示されていない場合は、解いた問題数・終えた段階など、入力で確認できる学習の積み重ねそのものが記録として残ることに留める。「目標」「到達」「あと一段」の語彙は使わない（Achieverの領域）。架空のポイント・実績・記録機能・獲得物は作らない。攻略・武器・知識パーツの比喩だけで適応したことにしない。",
    "・誘い（inviteText、40字以内）：主候補の行動で、確かめた答えをもう1つ増やせること（獲得の継続）を言い切る。検証済みの獲得物が入力で確認できる場合のみ、その獲得に言及できる。実在しない報酬は約束しない。「目標を達成する」のような到達の語彙は使わない。",
    "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。",
    "state.cardsの所持情報だけから、次の行動の獲得物や解除条件を推測しない。学習継続の記録（ストリーク）は入力に存在しないため、意味づけ・誘いでも名指さない。rewardContextに報酬情報の不足が示されていれば、適応に限界があることをhexadAudit.rationaleで明記する。学習者向け本文へ内部監査情報を出さない。"
  ].join("\n"),

  Disruptor: [
    "この学習者は、既存のやり方をそのまま受け取らず、疑い、別の見方ややり方を試すことに価値を感じる傾向がある。単なる境界条件の検証や、意地悪な入力だけを変化への動機と同一視しない。",
    "・次の一歩（nextActionText）：承認済みexpectedPracticeの行動を文頭に置き、その行動の先にできるようになること（承認済みの教育的な到達点）を文の後半に続ける。具体的な場面の言い換えや手順の注目点はこの欄に繰り返さない。特性に合わせて到達点や課題を追加しない。到達点そのものは変えず、言い回しと前面に出す側面は特性に合わせて調整する（本文の調整の指定に従う）。",
    "・現在地（currentState）：観測事実で確認できる現在地を必ず示す。他項目にない観測事実で書き、特性に合わせた段階や実績を作らない。",
    "・本文の調整（praise・strength・improvementの見出しと本文）：正しさが手順の暗記ではなく規則そのものによる判断だったことを、本文でも前面に出して言い切る。称賛は規則で判断できた成果を、強みは規則の働きを、改善は規則が通用する範囲がまだ確かめられていない所として書く。「型通りではない」という差分の言い方だけでは書かず、目標・到達の語彙と自己レベルの評価は使わない。",
    "・意味づけ（meaningText、80字以内）：正しさが手順の暗記ではなく、規則そのものによる判断だったことを言い切る。「型通りではない」という差分の言い方だけでは書かない（タイプが特定できないため）。自己レベルの評価はしない。",
    "・誘い（inviteText、40字以内）：主候補の行動で、規則がどこまで通用するか、どこで通用しなくなるか（壊れる境界）を試せることを言い切る。「壊れる境界」がこのタイプの合図である。目標・到達の語彙は使わない（目標設定はこのタイプには逆効果とされる）。承認されていない改善提案、実装変更、教材やシステムへの干渉は求めない。仕組みそのものを変えられると約束しない。",
    "・推薦の理由（reasonText、2文で全体120字以内を目安）：1文目は、改善（なければ強み）の内容を受けて、その行動がなぜ役立つかを示す教育的理由を書く。2文目に、タイプ固有の価値づけを言い切る形で書く。教育的理由を価値づけだけで置き換えず、両方を書く。"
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
