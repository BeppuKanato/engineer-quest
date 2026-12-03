# フィードバック生成 Stage 1 の単一候補化（Stage 1 v10／support-plan-v3／Stage 2 v20／feedback-result-v6）の本体統合（2026-12-03）

> 状態：**実装記録**。対象ブランチ `feat/stage1-single-candidate`（PR は develop 向け）。
> 授権：AGENTS.md §10.2 の凍結範囲に対する例外経路（Issue #515）に基づき、リポジトリ所有者の 2026-12-03 15:17 の明示指示で実施した。適応の置き場の修正（feedback-result-v5 統合、PR #581）とは別変更であり、コミットも分けている。
> 正本：feedback-tuning リポジトリ master `b7f98ad`。移植は tuning の実物の複写を原則とし、生成ロジックの独自改変はしていない。tuning 側の変更根拠と調査結果は同リポジトリ `docs/stage1-single-candidate-2026-12-03.md`。

## 1. 変更の要点

- 所有者指示：「第一段階の分析者側。次の行動は一個だけ出すようにして。次に推薦する行動の判断には hexad が絡んでないことを明確にするため」
- Stage 1（分析者）は、次に推薦する行動をちょうど1件だけ承認するようになった（従来は1〜3件）。
  - Stage 1 プロンプト： `feedback-four-arm-two-stage-2026-11-26-v9` → `feedback-four-arm-two-stage-2026-12-03-v10`
  - Stage 1 出力スキーマ： `support-plan-v2` → `support-plan-v3`（`approvedCandidates` は長さ1固定）
  - ペルソナ：承認指示を「最も適した候補を1件だけ」に変更し、「推薦する行動の判断は、入力された学習記録のみに基づいて行ってください。学習者の特性情報は入力に含まれておらず、推薦の判断にも用いません。」を明記した。
- Stage 2 は承認された1件だけを推薦として書く。
  - Stage 2 プロンプト： `…-2026-12-03-v19` → `…-2026-12-03-v20`
  - 出力スキーマ： `feedback-result-v5` → `feedback-result-v6`（`recommendations` は長さ1固定）
- フレーミング（hexad-framing-ja-2026-12-v18）は無変更。候補レジストリ（利用可能な行動の一覧）は入力側の事実として複数のまま。

## 2. HEXAD が推薦判断に含まれていないことの確認

- `stage1Prompt` が serialize するのは学習記録由来の項目（evidenceSources／learning／stageGoals／bigGoal）と候補レジストリのみで、`experimentV2`（条件・タイプ・スコア）は含まれないことをコードで確認した。特性情報を受け取るのは Stage 2 のみ。
- アプリ側の検証3本（verifyFeedbackV2／verifyFeedbackGroundedInputs／verifyFeedbackGenerationBatch）が「Stage 1 プロンプトに "HEXAD" の文字列を含まないこと」を漏れガードとして assert しており、本変更後もすべて PASS している。ペルソナの明記文はこのガードを弱めないよう「特性情報」とだけ述べ、HEXAD の名指しは変更記録（tuning 側ドキュメント §2）が担う。

## 3. 本体側の追随

- `back/src/service/feedbackV1.service.ts`：応答の構造化セクション判定に `feedback-result-v6` を追加（v6 の結果でもセクションが露出する）。保存済み selection の候補は1件になるため、応答の recommendations も1件になる（マッピングの変更はなし）。
- `back/src/service/home.service.ts`：ホームの誘い読み取り対象に `feedback-result-v6` を追加。次の一歩の本文は candidates[0]（＝唯一の候補）から読むため変更なし。
- 凍結済み計画の再利用：`reusableStage1` はプロンプト版数の一致と safeParse を必須とするため、support-plan-v2 時代の凍結計画は再利用されず、そのフィードバックは Stage 1 から再実行される（失敗にはならない）。
- verify 群の更新：verifyFeedbackV2（Stage1 v10／support-plan-v3／Stage2 v20／スキーマ v6 の契約）、verifyFeedbackGenerationBatch（フィクスチャを v3／v6 に）、verifyFeedbackGroundedInputs（計画フィクスチャを v3 に）、verifyHomeIntegration（v6 の誘いの読み取りケースを追加）。
- フロントの変更はなし（候補一覧表示は1件でもそのまま描画される）。

seed・migration の変更はなし（コードのみ）。

## 4. 検証結果

- back 型チェック（tsc --noEmit）：PASS
- back verify：feedback-v2／feedback-hexad／feedback-generation-batch／home-integration／feedback-grounded-inputs／feedback-v1／feedback-tasks／feedback-candidates／hexad-classification／feedback-analysis-contract／feedback-consultation-input／feedback-evidence-sources／feedback-concepts／feedback-evidence-storage／feedback-v1-context／feedback-v1-storage／ai-consultation：すべて PASS
