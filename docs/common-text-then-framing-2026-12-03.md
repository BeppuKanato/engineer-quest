# フィードバック生成：共通文を先に作り、適応は2か所だけ後から書く（本体統合、2026-12-03）

> 状態：**実装記録**。対象ブランチ `feat/feedback-common-text-then-framing`（develop `d1d50378` から作成、PR は未作成）。最終確認日：2026-12-03。
> 授権：AGENTS.md §10.2 の凍結範囲の変更。リポジトリ所有者の 2026-12-03 の明示指示で実施した。例外経路は [単一候補化の記録](feedback-stage1-single-candidate-2026-12-03.md) の Issue #515 を参照。
> 正本：feedback-tuning リポジトリのブランチ `feat/common-text-then-framing`（未コミットの作業ツリー）。背景と生成比較は同リポジトリの `docs/common-text-then-framing-2026-12-03.md` にある。

## 1. 変更の要点

- 生成は3段階の呼び出しになった：`support`（支援計画、変更なし）→ `compose`（共通文）→ `frame`（適応）。1件あたりのモデル呼び出しは2回から3回に増える。
- `compose`：条件・HEXAD・報酬情報を渡さない。全条件で同じプロンプト。
- `frame`：共通文を固定の入力とし、`meaningText`・`inviteText`・`hexadAudit` だけを書く。
- `STANDARD` は、全員に共通の学習の価値（`COMMON_VALUE_FRAMING`）を同じ2か所に書く。比較条件は所有者が 2026-12-03 に生成文を見て確定した。
- `reasonText` は学習記録に基づく理由だけにした（価値づけの2文目を廃止）。
- `back/src/service/activityFacts.ts`（新規）：各フェーズの画面でできることの一覧。`frame` にだけ渡し、一覧と `expectedPractice` にない操作を書かせない。タイプとの相性は判定しない。**画面の機能を変えたら、このファイルも見直す。**
- ルーレットの重みと抽選は変更していない。
- バージョン：Stage 2 v20 → v24、フレーミング v18 → v21。Stage 1 v10 と `feedback-result-v6` は変更なし。DB・migration・seed・フロントの変更はない。

## 2. 本体側だけの差分

- MULTI の定義は、従来どおり短い `HEXAD_DEFINITIONS` を維持した（tuning とは異なる既存の差分）。
- `feedbackV1.service.ts`：待機画面の進捗表示の対応表に、`common-text-validated`・`common-text-reused`・`frame` を追加した。
- 本体の生成テストCLIは、共通文を条件間で共有しない。条件比較の生成は feedback-tuning で行う。
- 実アプリでは参加者1人に1条件なので、共通文はフィードバックごとに生成される。条件間で同じなのは、文章そのものではなくプロンプトである。
- 失敗後の再試行では、検証済みの支援計画だけを再利用し、共通文は作り直す。

## 3. 検証

- 通過：back の `typecheck`、`verify:feedback-v2`、`verify:feedback-hexad`、`verify:feedback-v1`、`verify:feedback-grounded-inputs`、`verify:feedback-generation-batch`、`verify:feedback-v1-context`、`verify:feedback-consultation-input`、`verify:feedback-v1-storage`（いずれもモック、実モデル・実DBは使わない）。
- 未実施：実アプリ・実DB・Cloud Tasks での生成、画面での表示確認、生成時間の計測、BFS・DFS のフェーズ7を勧める場面の文章確認。
