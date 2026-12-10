# フィードバック生成 v19 一式の本体統合（2026-12-01）

> 状態：**実装記録**。対象ブランチ `feat/feedback-v19-integration`（PR は develop 向け）。
> 授権：AGENTS.md §10.2 の凍結範囲に対する例外経路（Issue #515 で決定：構造化出力は feedback-tuning 側で先に実装・調整し、実証後に本体へ統合する）に基づき、リポジトリ所有者の 2026-12-01 の明示指示「統合して欲しい」で実施した。
> 正本：feedback-tuning リポジトリ master `d0a0987`（2026-12-01 push、生成結果 smoke-v16〜v19 が版の証拠）。移植は tuning の実物の複写を原則とし、生成ロジックの独自改変はしていない。

## 1. 置き換えた要素（旧版 → 新版）

| 要素 | 本体（統合前） | 統合後（tuning v19 一式） |
| --- | --- | --- |
| Stage 1 プロンプト | `feedback-four-arm-two-stage-2026-11-18-v5` | `feedback-four-arm-two-stage-2026-11-26-v9` |
| Stage 1 出力スキーマ | `support-plan-v1` | `support-plan-v2`（`improvementTarget` を追加。根拠 ID が観測済みでない改善点は検証で棄却） |
| Stage 2 プロンプト | `feedback-four-arm-two-stage-2026-11-18-v6` | `feedback-four-arm-two-stage-2026-11-26-v13` |
| Stage 2 出力スキーマ | `feedback-result-v1`（平文 `feedbackText`） | `feedback-result-v2`（praise / strength / improvement の見出し＋本文、currentState、nextGoalText、recommendations） |
| HEXAD フレーミング | `hexad-framing-ja-2026-11-v2` | `hexad-framing-ja-2026-11-v11`（persona・フレーミング本文を含む） |
| モデル | `gpt-6-luna` | `gpt-6-luna`（不変） |

対象ファイル：`back/src/service/feedbackV2.engine.ts`、`feedbackV2.persona.ts`、`feedbackHexadConditions.ts`。engine と persona は tuning と完全一致（diff 0）。

統合前の不具合（2026-11-28 診断）：表示側は構造化形式に対応済みだったが生成側が旧形式のため、画面は常時フォールバック表示となり、Stage 1 の分析要約が「現在の状態」として学習者に露出していた。本統合と下記 §2 の応答配線で解消する。

## 2. 本体側の接続点の調整（生成ロジックではない配線のみ）

- `back/src/service/feedbackV1.service.ts`
  - REST 応答の `feedback` に、保存結果の `composedFeedback`（feedback-result-v2）から praise / praiseHeadline / strength / strengthHeadline / improvement / improvementHeadline を含めた。`currentState` は v2 結果では Stage 2 の現在地文（null 可）を正とし、旧形式の保存結果は従来どおり `analysis.currentState` にフォールバックする（過去の保存結果の表示は不変）。
  - 検証済み Stage 1 計画の再利用チェック：計画ログが Stage 1 の版（v9）で記録されるようになったため、照合先を `FEEDBACK_V2_STAGE1_PROMPT_VERSION` に変更した。旧 v1 計画は `support-plan-v2` スキーマで弾かれ、再生成される。
- `back/src/scripts/feedbackGenerationBatch.ts`
  - `composedFeedback.feedbackText` は v2 で廃止されたため、生成結果の戻り値にある派生平文を使う。あわせて結果記録に `sections` を残す。Stage1 記録の版は Stage 1 の版に統一した。

## 3. 意図的に寄せなかった差異

- **MULTI の promptContext 定義**：tuning（four-arm）では MULTI の定義に Player / Disruptor のフレーミングブロックを差し替えるが、本体では従来どおり短い `HEXAD_DEFINITIONS` のままにした。本体の実験条件は STANDARD / TOP_1 / ROULETTE で、MULTI は対象外（全タイプ文言は未決）という本体側の決定を優先した。条件の割当ロジック自体（TOP_1 同点の初回固定、ROULETTE の重み抽選、`ExperimentAssignment`）は本体・tuning 間で同一であり、本統合でも変更していない。`feedbackHexadConditions.ts` 内のコメントにも明記した。
- **recommendationPolicy**：tuning の実験ランナーは `fixed-plan` を選べるが、本体の生成経路は未指定＝ `approved-subset`（tuning 側の既定と同じ）。本体の context は policy を設定しないため、挙動は従来どおり。
- **入力形**：本体の入力準備（`feedbackInputPreparation.ts`）が持つ AI 相談ログ `learning.aiConsultations`（#567、所有者の明示指示で導入）は tuning 側に無い。本体のものをそのまま保持し、Stage 1 へ渡る学習スナップショットに含まれ続ける。tuning の Stage 1 v9 はこのフィールドを前提としないが、入力 JSON に含まれること自体は生成契約を変えない。

## 4. 検証

- `verify:feedback-v2`（v19 契約に更新）：モック LLM で Stage 1 → Stage 2 を通し、構造化セクション、派生平文、計画の凍結・再利用、HEXAD 隔離を検証。PASS。
- `verify:feedback-hexad`（フレーミング版 v11 の固定を追加）：PASS。MULTI 定義が本体形のままであることも従来の検証で担保。
- `verify:feedback-generation-batch`（モックと結果記録を v2 形に更新）：PASS（34 ジョブ、Stage1 凍結、再開、分類器用エクスポート）。
- `verify:feedback-grounded-inputs`（計画フィクスチャを v2 へ）：PASS。教材アーカイブの再生成は不要（教材に変更なし）。
- `verify:feedback-v1` / `verify:feedback-candidates` / `verify:feedback-analysis-contract` / `verify:feedback-evidence-sources` / `verify:feedback-concepts` / `verify:hexad-classification`：PASS（統合前と同一）。
- 型チェック（back `tsc --noEmit`）：統合前後とも 307 件で全件が Prisma クライアント未生成に起因する既存エラー。新規エラーなし（service の既存エラーは行番号の移動のみ）。
- 本 VM では Prisma クライアントを生成できないため、`verify:feedback-v1-context` / `verify:feedback-consultation-input` / `verify:feedback-tasks` / `verify:feedback-v1-storage` / `verify:feedback-evidence-storage` は統合前と同一の理由（TS2305）で実行できない。CI での確認が必要。
- 実 API・実 DB を使う生成と、dev 実機での表示確認（§10.5 の 2 サイズ撮影を含む）は未実施。フロントのコード変更はなく、表示形は 2026-11-25 に実装済みの構造化表示が通常経路になる。マージ・デプロイ後に dev で実生成が完了し、称賛／強み／改善点の見出し付きで表示されることの確認が残る。

## 5. DB 適用

Prisma スキーマの変更はない。migration / seed の適用は不要。
