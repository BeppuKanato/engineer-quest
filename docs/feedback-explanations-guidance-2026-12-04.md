# アルドへの説明・フェーズ到達目標・レベル方針の実装（2026-12-04）

所有者の明示の指示による変更。AGENTS.md §10.2 でフィードバック生成は凍結対象だが、この変更は所有者の指示で行い、ここに記録する。設計の下書きは [feedback-phase-objectives-draft-2026-12-04.md](feedback-phase-objectives-draft-2026-12-04.md)。

## 1. 何が変わったか

1. **アルドへの説明（フェーズ3・5・6）**
   - フェーズ3・5・6を終えると、フィードバック画面の称賛の段のあとに「アルドに説明してみよう」の段が入る。
   - アルドが固定の問いを1つずつたずねる。問いは全員・全条件で同じで、正誤による出し分けはしない。
   - 各問いに、150字までの説明、「分からない」、「あとで答える」のどれかで応じる。中心の問いも含め、「あとで答える」は何回でも選べる。選んだ問いは次の場面でもう一度たずねる。
   - フェーズ6の後には問いの場面が無いため、フェーズ6では「答えずに進む」と表示する（記録上は「あとで答える」と同じ）。
   - 全部の問いに応じ終えてから、フィードバックの生成を始める。問いが無い場合（すでに全部答えた、BFS・DFS・ダイクストラ法・A*以外の単元など）は段を飛ばし、従来どおり称賛の段の間に生成を始める。
   - 単元終了では問いを出さない。従来どおり、実装の記録（コード、テスト、ヒント、書き始め方）とアルドへの相談から読み取る。
2. **到達目標とレベル方針（支援計画 Stage 1 v11 / support-plan-v4）**
   - 場面ごとに、到達目標と、使ってよいフィードバックレベル（主・副）とその設計理由を入力に足した（stageGoals.current の objective / allowedLevels / levelRationale）。
     - フェーズ3：FT 主、FP 副。フェーズ5：FP 主、FT 副。フェーズ6：FP 主、FR 副。単元終了：FR 主、FP 副。
   - 出力に「そのレベルを選んだ理由」（feedbackLevelReason）を足した。
   - 主のレベルを含まない、または主・副以外のレベルを含む計画は検証で弾く（V2_FEEDBACK_LEVEL_OUT_OF_POLICY）。
3. **説明の判定**
   - その場面でたずねた問いへの最新の応答を、learning.explanations として入力に足した。根拠ID は `explanation:<応答の行ID>`。
   - 出力に、答えた問いの要点ごとの判定（explanationJudgements：covered / missing / unclear）を足した。「分からない」と「あとで答える」は判定しない。答えていない問いや存在しない要点への判定は捨てる。

## 2. ファイル

| 場所 | 内容 |
| --- | --- |
| back/src/service/feedbackGuidance.ts | 到達目標・レベル方針・問いと要点の正本（学習者には問いの文だけを出す） |
| back/prisma/schema.prisma、migrations/20261204130000_add_explanation_responses | ExplanationResponse（追記のみ。状態は ANSWERED / DONT_KNOW / DEFERRED） |
| back/src/service/explanationResponse.service.ts、controller、router | GET/POST `/api/explanations`。フェーズ完了後だけ受け付ける。答えた問いには二度答えられない |
| back/src/service/feedbackV1.context.ts、feedbackV1.evidence.ts、feedbackInputPreparation.ts | 入力への追加。説明が無い入力は従来と同じ形・同じ根拠一覧 |
| back/src/service/feedbackV2.engine.ts | Stage 1 v11、support-plan-v4、レベルの検証、判定の整理 |
| back/src/scripts/verifyFeedbackExplanations.ts | 新しい確認（`npm run verify:feedback-explanations`、verify:static に追加） |
| front/src/features/learning/app/AldoChat.tsx | アルドのチャットの共通部品。相談パネルをこの部品に置き換えた（見た目は同じ） |
| front/src/features/learning/app/feedback/ExplanationChat.tsx | 説明の段 |
| front/src/features/learning/app/feedback/FeedbackScreen.tsx、LearningScreen.tsx、app/component/feedbackV1.tsx | 段の挿入と、説明が済むまで生成を始めない制御 |
| front/src/features/learning/app/feedback/codeHighlights.tsx | コード断片のハイライト（FeedbackScreen から切り出し、問いの表示でも使う） |
| front/src/app/learning-preview/explanation-chat/page.tsx | 撮影用ページ（実 API を呼ばない） |

## 3. 両条件への影響

- 問い・到達目標・レベル方針は HEXAD に依存せず、STANDARD と ROULETTE で同じ。Stage 1 に HEXAD を渡さない点も変わらない。
- Stage 1 の版が上がったため、v10 の支援計画は再利用されない（作り直しになる）。保存済みの入力は変えていない。

## 4. 確認

- back：型チェック、`verify:feedback-explanations`（新規）、既存のフィードバック系の確認 15 本と `verify:ai-consultation` がすべて通った。既存の確認のうち、Stage 1 の版と計画の形を固定していたもの（verifyFeedbackV2・GroundedInputs・GenerationBatch）と、入力の形を固定していたもの（verifyFeedbackV1Context）は新しい形に合わせた。
- front：型チェック、変更ファイルの eslint（エラーなし）。
- 画面：撮影用ページで、約 1093×614 と 2560×1440 の2サイズで、回答・分からない・答えずに進む・締めまでの流れを確認した。
- 実際の LLM での生成の確認はまだ。

## 5. デプロイ前に必要なこと

- **`npx prisma migrate deploy` を必ず先に実行する。** ExplanationResponse の表が無いと、フェーズのフィードバックの入力作成が失敗する（単元ごとの条件切替の migration も同じ）。
