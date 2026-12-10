# フィードバック生成 文面調整＋次の一歩統合（feedback-result-v4）の本体統合（2026-12-03）

> 状態：**実装記録**。対象ブランチ `feat/feedback-v4-integration`（PR は develop 向け）。
> 授権：AGENTS.md §10.2 の凍結範囲に対する例外経路（Issue #515 で決定：構造化出力は feedback-tuning 側で先に実装・調整し、実証後に本体へ統合する）に基づき、リポジトリ所有者の 2026-12-03 の明示指示で実施した。
> 正本：feedback-tuning リポジトリ master `5c6b7b4`（Stage 2 v18／フレーミング v17／出力スキーマ feedback-result-v4／ペルソナ改訂）。移植は tuning の実物の複写を原則とし、生成ロジックの独自改変はしていない。tuning 側の変更根拠は同リポジトリ `docs/body-text-framing-2026-12-03.md`。

## 1. 置き換えた要素（旧版 → 新版）

| 要素 | 本体（統合前） | 統合後（tuning master 5c6b7b4） |
| --- | --- | --- |
| Stage 1 プロンプト | `feedback-four-arm-two-stage-2026-11-26-v9` | **無変更**（tuning 側でも無変更のため Stage 1 には触れていない） |
| Stage 1 出力スキーマ | `support-plan-v2` | **無変更** |
| Stage 2 プロンプト | `feedback-four-arm-two-stage-2026-12-02-v18` | `feedback-four-arm-two-stage-2026-12-03-v18` |
| Stage 2 出力スキーマ | `feedback-result-v3` | `feedback-result-v4`（`nextGoalText` 廃止、`nextStepText` → `nextActionText` 統合、reasonText 2文型） |
| HEXAD フレーミング | `hexad-framing-ja-2026-12-v15` | `hexad-framing-ja-2026-12-v17`（本文全体への文面調整の拡張＋次の一歩統合） |
| ペルソナ | 価値づけの「無理に入れない」表現あり | 当該文を「事実と根拠を土台とし、その上で価値づけを各欄に言い切る形で含める」に改訂 |
| モデル | `gpt-6-luna` | `gpt-6-luna`（不変） |

対象ファイル：`back/src/service/feedbackV2.engine.ts`、`feedbackV2.persona.ts`、`feedbackHexadConditions.ts`。

主な内容変更（tuning 側の決定の要約）：

- 文面調整の拡張：タイプ固有の価値づけを意味づけ・誘いの2スロットから、称賛・強み・改善・次の一歩の本文と理由文へ拡張する。学習記録に基づく事実と推薦の選択は固定したまま。
- 次の一歩の統合：ゴール（nextGoalText）と指針（nextStepText）の内容重複を解消し、`nextActionText`（行動を文頭、到達点を後半）1欄に統合する。
- 理由文の2文型：1文目＝学習記録に基づく提案理由、2文目＝タイプ固有の価値づけ（パーソナライズ条件のみ。STANDARD は1文目のみ）。全体120字以内を目安とし、超過は `adaptationLimits` に `REASON_TEXT_OVER_120_CHARS` として記録する（生成失敗にはしない）。

### 差分ゼロ検証

- `feedbackV2.engine.ts` / `feedbackV2.persona.ts`：tuning master と **diff 0**（完全一致）。
- `feedbackHexadConditions.ts`：下記 §3 の MULTI の意図的差異1箇所のみ。

## 2. 本体側の接続点の調整（生成ロジックではない配線のみ）

- `back/src/service/feedbackV1.service.ts`
  - REST 応答の構造化セクション判定に `feedback-result-v4` を追加した。
  - v4 の結果では、保存された selection の `nextGoal` と `nextStep` が同じ統合文（nextActionText）になるため、応答の `nextGoal` を null にした。フロントは destination 無しの表示に落ち、「ここまでできるようになる」の帯（ゴール箱）を出さず、統合欄＋理由だけを表示する。保存済みの v2/v3 結果の応答マッピングは従来どおり（表示は不変）。
- `back/src/service/home.service.ts`
  - ホームの「次にやること」再掲で誘い（inviteText）を読み取る対象に `feedback-result-v4` を追加した（従来は v3 のみ）。v4 の保存結果でも `selection.nextStep`（＝nextActionText）がそのまま再掲文になる。
- `back/src/scripts/feedbackGenerationBatch.ts` / `hexadClassificationAnalysis.ts`
  - 記録型の recommendations に `nextActionText` を追加し（旧 `nextStepText` は過去レコード用に任意で残す）、分類器テキストは `nextActionText ?? nextStepText` で両形式を読む。新規生成の記録では廃止された `nextGoalText` の記録を停止した（型のフィールド自体は過去レコード用に残す）。
- フロントエンド
  - `front/src/api/feedbackV1.api.ts`：応答型の `nextGoal` を `string | null` にした。
  - `front/src/app/component/feedbackV1.tsx`：平文表示（FeedbackV1）の「次の目標」行を、nextGoal が null の場合は出さないようにした。`FeedbackCandidates` の lead 表示は従来から destination 無し分岐があり、v4 では見出し（誘い）の下に統合欄（行動＋到達点）と理由が並ぶ形になる。理由文は単一の地の文として表示し、後半の特性文だけを太字等で視覚強調しない（条件間の差を文面だけに保つための表示方針。tuning 側 docs の申し送りに従う）。
  - 表示順（Feed Up → Feed Back → Feed Forward、次の一歩は最後）や他の画面には手を入れていない。

## 3. 意図的に寄せなかった差異

- **MULTI の promptContext 定義**：v19 統合以来の本体側の決定を継続し、短い `HEXAD_DEFINITIONS` のままにした（tuning は Player / Disruptor のフレーミングブロックを差し替える）。本体の実験条件は STANDARD / TOP_1 / ROULETTE で、MULTI は対象外。条件の割当ロジック自体は変更していない。`feedbackHexadConditions.ts` 内のコメントにも明記した。
- **入力形**：本体の入力準備（`feedbackInputPreparation.ts`）が持つ AI 相談ログ等、本体固有の入力は従来どおり保持した。

## 4. 検証

- 差分ゼロ検証：§1 のとおり（engine / persona は diff 0、hexadConditions は MULTI の意図的差異のみ）。
- `verify:feedback-v2`（v4 契約に更新）：モック LLM で Stage 1 → Stage 2 を通し、構造化セクション、派生平文、計画の凍結・再利用、HEXAD 隔離、v3 形状の却下、reasonText 超過の記録を検証。PASS。
- `verify:feedback-hexad`（フレーミング版 v17 の固定に更新）：PASS。MULTI 定義が本体形のままであることも従来の検証で担保。
- `verify:feedback-generation-batch`（モックと結果記録を v4 形に更新）：PASS（34 ジョブ、Stage1 凍結、再開、分類器用エクスポート。新規記録に nextActionText が入り nextGoalText が無いことも確認）。
- `verify:hexad-classification` / `verify:home-integration`（v4 の誘い読み取りのケースを追加）：PASS。
- `verify:feedback-v1` / `verify:feedback-candidates` / `verify:feedback-analysis-contract` / `verify:feedback-evidence-sources` / `verify:feedback-concepts` / `verify:feedback-grounded-inputs` / `verify:feedback-evidence-storage` / `verify:feedback-v1-context` / `verify:feedback-consultation-input` / `verify:feedback-v1-storage` / `verify:feedback-tasks`：PASS。
- back の `verify:static` に含まれる残りの検証（実績・コレクション・ホーム・教材等）：PASS。ただし `verify:create-quests` は本 VM では統合前の develop でも同一に失敗する（参照解の実行環境起因）ため、CI での確認に委ねる。
- 型チェック・lint：back `tsc --noEmit` エラー0件、front `tsc --noEmit` PASS、front / back の lint PASS。back build（tsc）PASS。
- フロントの `verify:feedback-materials` / `verify:feedback-concepts` / `verify:feedback-map` / `verify:feedback-candidates` / `verify:static`：PASS。

## 5. DB 適用

Prisma スキーマの変更はない。migration / seed の適用は不要であり、本変更は**コードのみで効く**（マージ・デプロイ後の新規生成から v4 になる。保存済みの旧結果の表示は従来どおり）。追加の手作業（シード投入等）は要らない。

## 6. 未実施

- 実 API を使う生成と、dev 実機での表示確認（§10.5 の2サイズ撮影を含む）は未実施。v4 で生成された実結果が必要なため、マージ・デプロイ後に dev で実生成が完了し、区切り4がゴール箱なしの統合欄＋理由で表示されることの確認が残る。
