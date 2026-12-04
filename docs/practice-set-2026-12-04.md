# 解き直しの問題集（2026-12-04）

所有者の明示の指示による変更。フィードバックの推薦先が「次へ進む」か「フェーズの頭からやり直す」にほぼ限られていたため、つまずいた問題だけを解き直す行き先を足した。推薦の候補の一覧に加わるため、AGENTS.md §10.2 の凍結対象（フィードバック生成）に触れる。所有者の指示で行い、ここに記録する。

## 1. 何が変わったか

- フェーズのフィードバック（フェーズ3・5・6）と単元のフィードバックで、新しい行動 **24「間違えた問題で練習する」** を推薦できるようになった。行き先は `/practice/<問題集ID>`。
- 問題集の中身はサーバーのコードが選び、LLM は作らない（`back/src/service/practiceSet.service.ts`）。
  1. その単元で**初回に間違えた問題**。今終えたフェーズの問題を先にし、そのあとは新しいフェーズから順に入れる。
  2. アルドに**「分からない」と答えた問いと同じ考え方の問題**。考え方ごとに最大2問。
  - 対象は、そのフィードバックが見てよいフェーズ（今のフェーズまで）のうち、完了したフェーズの問題だけ。
  - 前の問題集で正解した問題は入れない。
  - 最大5問。選べる問題が無ければ問題集を作らず、行動24も候補に出ない。
- 問題集はフィードバックの対象（フェーズ／単元の完了1回）ごとに1つ。完了時刻を含む鍵で固定し、作り直しでも同じ問題集を出す。
- 画面（`front/src/features/learning/practice/PracticeSetPage.tsx`）は今日の復習と同じ表示で、1問ずつ1回だけ答える。答えた後は正誤を出し、「次の問題へ」で進む。最後に正解数を出し、「学習に戻る」「ホームへ戻る」を置く。途中で離れても、続きの問題から出る。
- 正誤は問題集専用の表に入り、単元の理解度の記録（評価証拠）には入らない。
- 推薦文で行動中にできることを書く根拠（activityFacts v4）に、問題集の画面でできることを足した（Stage 2 v25。文の規則は変えていない）。

## 2. 共通部品

- 今日の復習の1問表示を `daily-review/SingleReviewQuestion.tsx` に切り出し、今日の復習と問題集の両方で使う。今日の復習の見た目と動きは変えていない（`verify:daily-review` 成功）。
- 問題集の画面の作りは今日の復習の画面（ヘッダー、見出し、正誤の表示、戻るボタン）にそろえた。
- フィードバックからの到着の記録は、ほかの行き先と同じ `FeedbackDestination` を使う。

## 3. 両条件への影響

- 問題集の選び方は HEXAD・実験条件に依存せず、STANDARD と ROULETTE で同じ。
- 推薦の候補が1つ増えるため、Stage 1 の選び方は変わりうる。両条件で同じ変化なので、条件の比較は崩れない。調整用の生成結果は取り直しになる。

## 4. ファイル

| 場所 | 内容 |
| --- | --- |
| back/prisma/schema.prisma、migrations/20261204140000_add_practice_sets | PracticeSet、PracticeSetItem |
| back/src/service/practiceSet.service.ts、controller、router | 選び方、作成、GET `/api/practice-sets/:id`、POST `/api/practice-sets/:id/items/:itemId/answer` |
| back/src/service/feedbackV1.context.ts | 行動24の追加と、フェーズのフィードバックでの候補への追加 |
| back/src/service/feedbackV1.engine.ts | 行動 ID の上限を 24 に |
| back/src/service/activityFacts.ts、feedbackV2.engine.ts | 問題集の画面でできること（v4）、Stage 2 v25 |
| back/src/scripts/verifyPracticeSets.ts | 新しい確認（`npm run verify:practice-sets`、verify:static に追加） |
| front/src/features/learning/practice/PracticeSetPage.tsx、app/practice/[setId]/page.tsx、api/practiceSet.api.ts | 画面 |
| front/src/features/learning/daily-review/SingleReviewQuestion.tsx | 1問表示の共通部品 |
| front/src/app/learning-preview/practice-set/page.tsx | 撮影用ページ（実 API を呼ばない） |

## 5. 確認

- back：型チェック、変更ファイルの eslint、`verify:practice-sets`（新規）と既存のフィードバック系 17 本、`verify:daily-review` がすべて成功。
- front：型チェック、変更ファイルの eslint、`verify:daily-review` 成功。
- 画面：撮影用ページで、約 1093×614 と 2560×1440 の2サイズで、正解・不正解・次の問題・結果までの流れを確認した。
- 実際の LLM で行動24が選ばれるかの確認と、実 DB での確認はまだ。

## 6. デプロイ前に必要なこと

- **`npx prisma migrate deploy` を必ず先に実行する。** PracticeSet の表が無いと、フェーズ・単元のフィードバックの入力作成が失敗する。
