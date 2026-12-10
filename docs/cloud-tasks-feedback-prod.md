# Cloud Tasks によるフィードバック生成（本番）

- 目的: 本番でも、フィードバック（FeedbackV1）の生成を Cloud Tasks のキュー経由で行う。dev（`docs/cloud-tasks-feedback-dev.md`）と同じ仕組みを本番に用意する。
- 適用範囲: `.github/workflows/cd.yml` のバックエンドのデプロイと、GCP 側のキュー・サービスアカウント・権限。
- 最終確認日: 2026-12-10
- 正本: `back/src/service/feedbackV1.tasks.ts`、`.github/scripts/deploy-dev.sh`

## なぜ必要か

キューを使わない設定（`FEEDBACK_TASKS_ENABLED` なし）では、フィードバックは API が応答したあとにサーバーの中で作られる。Cloud Run は応答後に CPU を絞るため、生成が止まったり遅れたりしやすい。

## GCP 側で事前に作るもの（デプロイより前に、Cloud Shell で）

```bash
PROJECT_ID="$(gcloud config get-value project)"   # 本番の Cloud Run があるプロジェクトであることを確かめる
REGION=asia-northeast1
BACK_SA="engineer-quest-prod-back@${PROJECT_ID}.iam.gserviceaccount.com"
TASKS_SA="eq-feedback-tasks-prod@${PROJECT_ID}.iam.gserviceaccount.com"
```

1. キュー

```bash
gcloud tasks queues create feedback-generation-prod --location="$REGION" \
  --max-concurrent-dispatches=10 --max-dispatches-per-second=2 --max-attempts=3
```

2. サービスアカウント（バックエンドの実行用と、キューからの呼び出し用）

```bash
gcloud iam service-accounts create engineer-quest-prod-back --display-name="Engineer Quest prod backend"
gcloud iam service-accounts create eq-feedback-tasks-prod --display-name="Feedback tasks caller (prod)"
```

3. 権限

```bash
# バックエンドが本番のシークレットを読む
gcloud secrets add-iam-policy-binding DATABASE_URL --member="serviceAccount:${BACK_SA}" --role=roles/secretmanager.secretAccessor
gcloud secrets add-iam-policy-binding OPENAI_API_KEY --member="serviceAccount:${BACK_SA}" --role=roles/secretmanager.secretAccessor
# バックエンドがキューにタスクを積み、呼び出し用のアカウントとしてトークンを付ける
gcloud tasks queues add-iam-policy-binding feedback-generation-prod --location="$REGION" --member="serviceAccount:${BACK_SA}" --role=roles/cloudtasks.enqueuer
gcloud iam service-accounts add-iam-policy-binding "$TASKS_SA" --member="serviceAccount:${BACK_SA}" --role=roles/iam.serviceAccountUser
# キューが本番のバックエンドを呼べる
gcloud run services add-iam-policy-binding engineer-quest-back-prod --region="$REGION" --member="serviceAccount:${TASKS_SA}" --role=roles/run.invoker
```

4. GitHub Actions のデプロイ用アカウントが、新しいバックエンド用のアカウントを使えるようにする（dev の `engineer-quest-dev-back` と同じ設定）

```bash
# dev のバックエンド用アカウントに付いている設定を見て、デプロイ用アカウント（roles/iam.serviceAccountUser の member）を確かめる
gcloud iam service-accounts get-iam-policy "engineer-quest-dev-back@${PROJECT_ID}.iam.gserviceaccount.com"
DEPLOYER="serviceAccount:<上で確かめたデプロイ用アカウント>"
gcloud iam service-accounts add-iam-policy-binding "$BACK_SA" --member="$DEPLOYER" --role=roles/iam.serviceAccountUser
```

5. dev のバックエンド用アカウントにプロジェクト単位の役割が付いていれば、本番用にも同じものを付ける

```bash
gcloud projects get-iam-policy "$PROJECT_ID" --flatten=bindings \
  --filter="bindings.members:engineer-quest-dev-back@" --format="value(bindings.role)"
```

## デプロイの設定（cd.yml）

`engineer-quest-back-prod` を `engineer-quest-prod-back` で動かし、次の環境変数を渡す。

- `GOOGLE_CLOUD_PROJECT`、`FEEDBACK_TASKS_ENABLED=true`、`FEEDBACK_TASKS_QUEUE=feedback-generation-prod`、`FEEDBACK_TASKS_REGION`
- `FEEDBACK_TASKS_CALLER_SA=eq-feedback-tasks-prod@...`
- `FEEDBACK_TASKS_HANDLER_URL=<本番バックエンドの URL>/internal/feedback/generate`、`FEEDBACK_TASKS_AUDIENCE=<本番バックエンドの URL>`

環境変数の区切りは `^|^` にした（`ALLOWED_ORIGINS` にカンマが入っても壊れないように）。

## デプロイ後の確認

- 本番でテスト用アカウントを使ってフェーズを終え、フィードバックが `GENERATING` から `COMPLETED` になる。
- Cloud Tasks の `feedback-generation-prod` にタスクが流れている。
- `/internal/feedback/generate` に認証なしで POST すると 401 になる。

## 未確認

- このファイルと `cd.yml` の変更は、本番へのデプロイで確かめていない。
- キューの同時実行数（10）は、参加者が同時に進める人数と OpenAI の利用上限を見て調整する。
