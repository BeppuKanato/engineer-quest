# フィードバック生成 適応の置き場の修正（feedback-result-v5）の本体統合（2026-12-03）

> 状態：**実装記録**。対象ブランチ `feat/feedback-v5-scope-fix`（PR は develop 向け）。
> 授権：AGENTS.md §10.2 の凍結範囲に対する例外経路（Issue #515 で決定：構造化出力は feedback-tuning 側で先に実装・調整し、実証後に本体へ統合する）に基づき、リポジトリ所有者の 2026-12-03 の明示指示（実機レビュー後の確定仕様）で実施した。
> 正本：feedback-tuning リポジトリ master `0b1d1a6`（Stage 2 v19／フレーミング v18／出力スキーマ feedback-result-v5）。移植は tuning の実物の複写を原則とし、生成ロジックの独自改変はしていない。tuning 側の変更根拠は同リポジトリ `docs/framing-scope-fix-2026-12-03.md`。

## 1. 置き換えた要素（旧版 → 新版）

| 要素 | 本体（統合前） | 統合後（tuning master 0b1d1a6） |
| --- | --- | --- |
| Stage 1 プロンプト | `feedback-four-arm-two-stage-2026-11-26-v9` | **無変更**（tuning 側でも無変更のため Stage 1 には触れていない） |
| Stage 1 出力スキーマ | `support-plan-v2` | **無変更** |
| Stage 2 プロンプト | `feedback-four-arm-two-stage-2026-12-03-v18` | `feedback-four-arm-two-stage-2026-12-03-v19` |
| Stage 2 出力スキーマ | `feedback-result-v4` | `feedback-result-v5`（`nextActionText` を廃し、`nextGoalText` と `nextStepText` を別欄に復活。reasonText 2文型は維持） |
| HEXAD フレーミング | `hexad-framing-ja-2026-12-v17` | `hexad-framing-ja-2026-12-v18`（適応の置き場を3か所に限定） |
| ペルソナ | 価値づけを「各欄に言い切る形で含める」 | 価値づけの置き場を意味づけ・誘い・理由文の2文目だけに限定する文面に改訂 |
| モデル | `gpt-6-luna` | `gpt-6-luna`（不変） |

対象ファイル：`back/src/service/feedbackV2.engine.ts`、`feedbackV2.persona.ts`、`feedbackHexadConditions.ts`。

主な内容変更（所有者の確定仕様）：

- 適応（タイプ固有の価値づけ）を入れるのは3か所だけ：意味づけ `meaningText`、次にやることの見出し `inviteText`、理由 `reasonText` の2文目（1文目＝記録に基づく教育的理由、全体120字以内目安は維持、STANDARD は1文目のみ）。
- 称賛・強み・改善点の見出しと本文、現在地 `currentState`、到達点 `nextGoalText`、やることの提案 `nextStepText` には適応を入れない（条件間で共通・事実と教育的内容のみ）。同日午前の本文フレーミング拡張（フレーミング v16 の「本文の調整」行）は廃止。
- 構造の復活：`nextActionText` を廃し、`nextGoalText` と `nextStepText` を別欄に戻す。これにより応答で nextGoal が再び返り、フロントの旗の帯（ここまでできるようになる）が表示に戻る。理由の2文型だけは v4 の形を残す（v3構造＋理由2文型の混合）。

### 差分ゼロ検証

- `feedbackV2.engine.ts` / `feedbackV2.persona.ts`：tuning master と **diff 0**（完全一致）。
- `feedbackHexadConditions.ts`：MULTI の意図的差異1箇所のみ（アプリ側は従来決定どおり短い `HEXAD_DEFINITIONS` のまま。`verifyFeedbackHexadConditions` がこの形を固定している）。

## 2. 本体側の追随

- `back/src/service/feedbackV1.service.ts`：応答マッピングの構造化セクション判定に `feedback-result-v5` を追加。v5 の結果では保存済み selection の nextGoal（＝生成された到達点）がそのまま返る。v4 の保存結果に対する nextGoal の null 化（`isV4`）は変更していない。
- `back/src/service/home.service.ts`：ホームの次の一歩で誘い（inviteText）を読む対象に `feedback-result-v5` を追加（v3／v4 の保存結果の扱いは不変）。次の一歩の本文は従来どおり selection の nextStep（v5 では `nextStepText` 由来）から読む。
- `back/src/scripts/feedbackGenerationBatch.ts`：結果レコードへの `nextGoalText` 記録を復活。
- verify 群の更新：`verifyFeedbackV2`（Stage2 v19／スキーマ v5 契約、分割フィールドの復活と本文適応の不在を固定）、`verifyFeedbackHexadConditions`（フレーミング v18）、`verifyFeedbackGenerationBatch`（v5 フィクスチャと nextGoalText 記録）、`verifyHomeIntegration`（v5 の誘いの読み取りケースを追加）。
- フロント：表示コードの変更はなし。`feedbackV1.tsx` と `FeedbackScreen.tsx` の v4 前提コメントだけを、v5 で到達点が復活する旨に更新した。

seed・migration の変更はなし（コードのみ）。
