# 単元ごとの条件をアカウント作成時に自動で割り当てる（2026-12-10）

> 状態：**実装記録**。対象ブランチ `feat/unit-condition-auto-assign`（develop `2b210d33` から作成）。最終確認日：2026-12-10。
> 授権：AGENTS.md §10.2 の凍結範囲（実験条件の割り当て）の例外。リポジトリ所有者の 2026-12-10 の指示：本番では研究者が参加者のアカウントを事前に作り、そのときの User の人数の偶数・奇数で BFS と DFS の条件を入れ替える。DB を使って自動で振る。
> フィードバックの生成、条件ごとの分岐、問題と正誤判定は変えていない。DB の列は増やしていない（migration なし）。
> 関連：[単元ごとの条件の切り替え（2026-12-04）](feedback-unit-condition-2026-12-04.md)、[実験2の統制文書](experiment2-feedback-controls-2026-12-05.md)。

## 1. 目的

実験2では、同じ人が幅優先探索（BFS）と深さ優先探索（DFS）で別の条件（STANDARD と ROULETTE）を受ける。これまで単元ごとの条件は、運用者が `setFeedbackUnitCondition` スクリプトで1人1単元ずつ設定していた。手間がかかり、設定し忘れた人は人単位の条件（既定は STANDARD）のまま両単元を学ぶことになる。そこで、アカウントを作る時点で自動で割り当てる。

## 2. 割り当ての規則

アプリの User の行を作るトランザクションの中で、作る前の User の人数（自分を含まない）を数える。

| 作る前の人数 | 幅優先探索 | 深さ優先探索 |
| --- | --- | --- |
| 偶数（2で割った余りが0。最初の1人は0人なので偶数） | STANDARD | ROULETTE |
| 奇数（余りが1） | ROULETTE | STANDARD |

- 単元の順番は全員同じ（BFS が先）なので、偶数の人は STANDARD → ROULETTE、奇数の人は ROULETTE → STANDARD の順で受ける。
- 人単位の条件（`ExperimentAssignment`）はこれまでどおり HEXAD に答えたときに作られる。BFS と DFS では単元ごとの条件が優先される。
- 例外の手直しは、これまでどおり `setFeedbackUnitCondition` スクリプトで行う。

## 3. 運用上の注意

- **User の行ができるのは、そのアカウントで初めてアプリにログインしたとき**（`POST /api/auth/ensure`、または最初の認証付き API）。Firebase でアカウントを作っただけでは数に入らない。研究者が事前に作る場合は、参加者の順に1つずつログインまで済ませる。参加者が初めてログインした順で振られてもよいなら、ログインは参加者に任せてもよい。
- 人数には、すでに DB にあるすべての User（研究者自身やテスト用のアカウント）が入る。本番で参加者のアカウントを作り始める前に人数を確かめると、最初の参加者がどちらになるかが分かる。
- 参加者のアカウントを作っている途中に、ほかのアカウント（テスト用など）を作ると、そこで偶数・奇数が1つずれる。
- User を削除すると、そのあとに作る人の偶数・奇数がずれる（すでに割り当てた人は変わらない）。
- アカウントを作った時点では HEXAD に答えていないため、ROULETTE も HEXAD の回答なしで割り当てる（スクリプトの「ROULETTE には HEXAD が必要」の確認は通らない）。HEXAD に答えるまでは学習画面に入れない（front の `HexadRouteGuard`）ので、フィードバックが出る時点では回答がある。
- この変更より前に作られた User には、単元の条件は作られない。必要ならスクリプトで設定する。

## 4. 変更点

- `back/src/service/experimentAssignment.service.ts`：`unitConditionsForUserCount`（人数から2単元の条件を決める）と `autoAssignUnitConditions`（条件の行を作る。既に条件がある単元と、フィードバックが出ている単元は飛ばす）を追加。
- `back/src/service/auth.service.ts`：`ensureUserService` を、既存の User は表示名の更新、新しい User は Serializable のトランザクションで「人数を数える → 作る → 条件を割り当てる」に分けた。同時に作られてぶつかったときは3回までやり直し、同じ人の行が先にできていたら既存の行として扱う。返す値は変えていない。
- `back/src/scripts/verifyUnitConditionAutoAssign.ts`（`verify:unit-condition-auto-assign`、`verify:static` にも追加）。

## 5. 検証

実施したもの：

- back：`typecheck`、`build`、変更ファイルの `eslint`。
- `verify:unit-condition-auto-assign`（人数と条件の対応、100人で 50 / 50 になること、seed のコース ID との一致、アカウント作成の処理が人数を数えて自動割り当てを呼ぶこと）。
- 既存の `verify:feedback-unit-condition`。

未実施のもの：

- 実際の DB で新しいアカウントを作り、条件の行ができることの確認（リモートの DB のため）。
- migration は不要。マージ・デプロイすれば動く。
