# 相談の出所保存（設計メモ選択肢 A）実装記録 — 2026-12-01

> 状態：**試作の実装記録**。対象ブランチ `feat/feedback-screen-order-trial`（土台 25faec80 = fix4 の上への追加コミット）。マージしない前提の試作。
> 授権：2026-12-01 夜、所有者の決定。設計メモ `2026-12-01_相談の題材の渡し方_設計メモ`（Drive／goal-2 files）の選択肢のうち **A（記録への出所の保存）だけを実施**し、B（初回送信後にだけ効く system 側の一文）は実施しない。理由：下書きは学習者が書き換える前提であり、B は学習者が題材を変えた場合に誤作動する。出所の保存は学習者の体験を変えず、Stage 1 や分析で「推薦→相談」のつながりを辿れる。
> 前任の記録：`docs/feedback-screen-fix4-trial-2026-12-01.md` §6（相談接続）。fix4 の表示（話題バナー＋入力欄の下書き）と起点（学習者が打って送る）はすべて不変。本書はその裏側の記録だけを足す改訂である。
> 生成側・凍結範囲（§10.2）は無変更。相談のプロンプト・応答生成の仕様も無変更（出所は応答生成に使わない）。DB の migration・schema 変更は不要（`AiConsultation.context` は既存の Json 列）。

## 1. 保存されるもの

fix4 の「アルドに説明してみる」ボタンから相談パネルを開いた場合、その題材が表示されている間に作られる相談レコードの `context` JSON に、既存キー（`hasCode` / `code` / `testSummary` / `promptVersion`）へ加えて次が入る：

| キー | 値 | 備考 |
|---|---|---|
| `source` | `"feedback-recommendation"` | フィードバックの推薦から来た相談であること |
| `topic` | 推薦の nextStep 文 | 200 字までで切り詰め |
| `capabilityId` | `"explain-reasoning"` | 対象の推薦種 |
| `feedbackResultId` | フィードバック結果の id | 元の結果への参照（既存の識別子 `result.id`） |

出所が無い通常の相談では、これらのキーは付かず、記録は従来どおりになる。

## 2. 配線（front → back）

- **送り側**（`front/src/app/component/feedbackV1.tsx`）：窓口イベント `eq:ai-consultation-open` の detail を `{ topic }` から `{ topic, capabilityId, feedbackResultId }` に拡張。`FeedbackCandidates` に任意 prop `feedbackResultId` を追加し、呼び出し側（`FeedbackV1` と `FeedbackScreen`）が結果 id を渡す。capabilityId は候補ごとに `candidateCapabilities` から引く（従来の添字対応と同じ）。
- **受け側**（`front/src/features/learning/app/AiConsultationPanel.tsx`）：題材と同時に受け取った出所を state に保持し、送信時の `context` に `source` / `topic` / `capabilityId` / `feedbackResultId` を付ける。保持の寿命は題材バナーと一致させる（バナーを消す操作で出所も消える）。バナー・下書き等の表示は fix4 のまま。
- **API 型**（`front/src/api/aiConsultation.api.ts`）：`AiConsultationContext` に記録専用フィールドを追加。
- **back**（`aiConsultation.controller.ts` → `aiConsultation.service.ts`）：context の新フィールドは文字列だけを通し、`aiConsultation.guard.ts` の純粋関数 `extractAiConsultationProvenance` で整形（出所の一致確認、題材 200 字・各 id 100 字への切り詰め）してから、保存時の context JSON に条件付きで加える。出所が一致しない値は保存されない。

## 3. 応答生成に使わないことの担保

- `buildAiConsultationMessages` は従来どおり `code` / `testSummary` しか読まない。出所情報はこの関数の入力オブジェクトに含まれていても無視される。
- `verify:ai-consultation` に検証を追加：出所ありの context でメッセージを構築しても、題材文・結果 id・出所の値がどのメッセージにも含まれないこと。これにより「B をしていない」ことが機械的に固定される。
- 相談プロンプトの版（`ai-consultation-2026-11-28-v1`）は上げていない（プロンプト無変更のため）。

## 4. 判断として明記する点

- **付ける範囲**：出所は「題材バナーが表示されている間に作られたレコード」すべてに付く。相談レコードは送信ごとに作られるため、同じ相談の続きの発言にも同じ出所が付く（＝その相談全体が推薦由来だと分析で区別できる）。最初の送信だけに付ける方式は採らなかった。
- **Stage 1 入力は無変更**：`feedbackConsultationInput.ts` は従来どおり `context` を読まない。保存された出所を Stage 1 の入力へ含めるかは、設計メモのいう任意の第2段階であり、本改訂には含めない。分析（DB の context を直接見る）では今すぐ辿れる。

## 5. 検証

変更前（土台 25faec80）と同一セットで比較。

- back `verify:ai-consultation`：変更前後とも OK（本改訂で出所の整形・切り詰め・不一致時の無効化・プロンプト非混入の検証を追加し、それらも通過）。
- back `typecheck`：変更前後とも 307 件の既存エラーで、エラー行の集合が完全一致（新規失敗なし）。307 件はこの VM で Prisma クライアントが生成できないことに起因する既存状態。
- back `verify:feedback-consultation-input`：変更前後とも同一のコンパイル失敗（`src/lib/prisma.ts` の TS2305、同上の環境起因）で本変更と無関係。
- front `typecheck`：変更前後ともクリーン。
- front `verify:feedback-candidates` / `verify:learning-screens`：変更前後とも全 PASS。
- eslint（変更ファイル front 4 件・back 4 件）：エラーなし。

### 確認できていないこと

- **DB への実保存の実走は未実施**。この VM では Prisma クライアントが生成できず、`aiConsultation.service` を実行できない（import 時点で `@prisma/client` が例外を出す）。保存の確認は、guard の純粋関数（整形・切り詰め）の検証と、service の保存経路が既存の create 呼び出しへの条件付き追加であることのコード確認まで。実走確認は Prisma が生成できる環境（所有者の PC・CI）で行うこと。
- フィクスチャ／プレビュー経路は実 API を呼ばない（`disableFetch`）ため、画面側からの保存確認も行っていない。
