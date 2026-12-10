# 実験条件を単元ごとに切り替えられるようにする（2026-12-04）

> 状態：**実装記録**。対象ブランチ `claude/changes`（develop `7484622e` から作成、PR は未作成）。最終確認日：2026-12-04。
> 授権：AGENTS.md §10.2 の凍結範囲（実験条件の割り当てと条件分岐）の変更。リポジトリ所有者の 2026-12-04 の明示指示（「単元ごと切替に改修」）で実施した。
> 生成の中身（プロンプト・Stage 1/2・フレーミング定義）は変更していない。
> 追記（2026-12-10）：アカウントを作った時点で BFS と DFS の条件を自動で割り当てるようになった（[unit-condition-auto-assign-2026-12-10.md](unit-condition-auto-assign-2026-12-10.md)）。このスクリプトは例外の手直し用として残る。

## 1. 目的

学習者実験を、同じ人が BFS と DFS で別の条件（STANDARD と ROULETTE）を受け取る形で行うため。
改修前は、条件は人ごとに1つ（`ExperimentAssignment`）で、その人のフィードバックが1件でも作られると変更できなかった。

## 2. 変更点

- **新しい表 `ExperimentUnitAssignment`**（migration `20261204120000_add_experiment_unit_assignments`）：
  `userId`・`experimentKey`・`courseId`・`condition`。1人1単元に1行。
- **条件の決め方**（`feedbackV1.context.ts`）：フェーズ・単元のフィードバックでは、その単元の行があればその条件を使う。
  行がなければ従来どおり人ごとの条件を使う。保存される `FeedbackV1.condition` も、この決まった条件になる。
- **使える条件**：単元の行は `STANDARD` と `ROULETTE` だけ。それ以外の行があると生成は `UNIT_CONDITION_NOT_SUPPORTED` で止まる。
  `ROULETTE` には HEXAD の回答が必要。
- **変更の禁止**：その単元のフィードバックが1件でもあれば、単元の条件は変えられない（`countUnitFeedback`）。
  保存済み入力と条件が食い違う再生成は、従来どおり `EXPERIMENT_CONDITION_CHANGED` で止まる。
- **設定スクリプト** `src/scripts/setFeedbackUnitCondition.ts`：既定は試行のみ（`--apply` で保存）。

```
npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<id>
npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<id> --course-id=course-algorithm-breadth-first-search-v1 --condition=ROULETTE
npx ts-node src/scripts/setFeedbackUnitCondition.ts --user-id=<id> --course-id=course-algorithm-breadth-first-search-v1 --condition=ROULETTE --apply
```

## 3. デプロイ前に必須

- **migration を先に適用する**（`npx prisma migrate deploy`）。Cloud Run の CD は migration を自動実行しない。
  適用前に新しいコードを動かすと、フィードバックの入力作成が新しい表を読めず、**全条件のフィードバック生成が失敗する**。
- 既存データは変更しない。単元の行がない人の動作は改修前と同じ。

## 4. 変えていないもの・残る注意

- プロフィール画面の条件切替（番号1〜3、人ごとの条件）はそのまま残る。単元の行がある単元には効かないが、
  他の単元には効く。実験では参加者に触らせない手順にする。
- 抽選の規則（重み `max(0, 得点−16)`、フィードバックごとに抽選、再生成では保持）は変えていない。
- 大目標・作る機能の条件（人ごとの条件）は変えていない。

## 5. 検証

- `npm run typecheck`、eslint（変更ファイル）：成功
- 新規 `verify:feedback-unit-condition`（`verify:static` に追加）：単元の行による上書き、行がない場合の従来動作、
  他単元への非干渉、保存済み条件との食い違いの拒否、許可条件、HEXAD 必須、単元フィードバック数の数え方
- 既存：`verify:feedback-v1-context`・`feedback-consultation-input`・`feedback-v1`・`feedback-v1-storage`・`feedback-tasks`・
  `feedback-v2`・`feedback-hexad`・`feedback-grounded-inputs`・`feedback-candidates`・`feedback-generation-batch`・
  `big-goal-proposal`・`home-profile`：すべて成功
- 未実施：実DBへの migration 適用、実機での生成確認
