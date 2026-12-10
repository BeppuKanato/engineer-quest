# フィードバックの現在地に単元の到達目標までの道のりを加える（2026-12-04）

> 状態：**変更案（所有者の確認待ち）**。対象ブランチ `feat/feedback-unit-goal-feedup`（develop `PR #587` マージ後から作成）。最終確認日：2026-12-04。
> 授権：AGENTS.md §10.2 の凍結範囲（`feedbackV1.*`・`feedbackV2.*`）の変更。リポジトリ所有者の 2026-12-04 の指示（「変更案を作って」）で作成した。マージは所有者の判断による。
> 正本：場面ごとの到達目標とレベル方針は [feedback-phase-objectives-draft-2026-12-04.md](feedback-phase-objectives-draft-2026-12-04.md) と `back/src/service/feedbackGuidance.ts`。

## 1. 目的

形成的フィードバックは「目標」「目標に対する現状」「目標達成の方法」の3つを示す。現行では、フェーズ3・5・6のフィードバックが受け取る目標は**その場面の到達目標**と**次のフェーズの名前**だけで、単元の到達目標（例：「幅優先探索を自分で書き、テストで確かめて直せる」）は単元の終わりの場面でしか渡していなかった。

そのため、ゴールまでに何がどれだけ残っているかという見通しを、途中の場面で示せなかった。形成的フィードバックの利点の1つは、この見通しによって先の見えなさを減らすことにある。本変更は、基準をその場面の到達目標のまま保ち、**現在地（currentState）にだけ単元の到達目標までの道のり**を加える。

## 2. 変更点

- **`unitRoute(courseId, phaseKey)`**（`feedbackGuidance.ts`、新規）：単元の到達目標（`objectives.unit`）と、今の場面の後に残るフィードバックの場面とその到達目標を返す。
  - フェーズ3 → 残り3場面（コードの確認・応用・単元の終わり）、フェーズ5 → 2場面、フェーズ6 → 単元の終わりだけ。
  - 単元の終わり（`phaseKey` が null）と、到達目標の定義がない単元・フェーズでは `null`。単元の終わりは、その場面の到達目標が単元の到達目標そのものだから。
- **入力**（`feedbackV1.context.ts`、`feedbackV1.engine.ts` の型）：フェーズのフィードバックで、`stageGoals.unit = { objective, remainingScenes: [{ phaseKey, objective }] }` を足す。`unitRoute` が null のときは項目を出さない。
- **Stage 1**（v11 → **v12**、スキーマは support-plan-v4 のまま）：`currentStateSummary` で、場面の到達目標に対する現在地に加えて、単元の到達目標までのどこにいるかも示す。支援目的と推薦は**従来どおり場面の到達目標を基準にする**と明記した。
- **Stage 2（共通文）**（v25 → **v26**、スキーマは feedback-result-v6 のまま）：`currentState` で、今回終えた段階に続けて単元の到達目標までの位置を示し、残りの場面には数か短い内容で触れる。次の制約を付けた。
  - 一覧をそのまま並べない。
  - 推薦する行動の予告にしない（既存の「現在地で次の一歩を予告しない」と両立させる）。
  - `stageGoals.unit` が無いときは使わない。

## 3. 変えていないもの

- 支援レベルの方針、説明の問い、候補の選び方、フレーミング（meaningText・inviteText）。
- 実験条件の扱い：`stageGoals` は条件によらず同じで、Stage 2 の共通文は条件間でバイト単位に同一のまま（`verify:feedback-v2`・`verify:feedback-v1-context` で確認）。
- 大目標（`bigGoal`）の入力。撤去は [redesign-overview-2026-11.md](redesign-overview-2026-11.md) §2.3 の別作業。
- `FEEDBACK_GUIDANCE_VERSION`：説明の回答の記録にも使う値で、問いは変えていないため据え置いた。変更は両プロンプトの版で記録される。
- DB・migration：なし。

## 4. 運用上の影響

- Stage 1 の版が変わるため、旧版（v11）で保存した支援計画は再生成の際に再利用されず、Stage 1 から作り直す（`feedbackV1.service.ts` の版の照合による既存の動作）。
- 生成ログの promptVersion で、変更前（v11/v25）と変更後（v12/v26）を区別できる。

## 5. 検証

- `npm run typecheck`、eslint（変更ファイル）：成功。
- `verify:feedback-explanations`（拡張）：4単元すべてで、フェーズ3・5・6の残りの場面と到達目標、単元の終わりと対象外の場面で null、コンテキストへの配線。
- `verify:feedback-v1-context`（追随）：選択段に渡る `stageGoals` に `unit` が含まれ、条件間で同一。
- `verify:feedback-v2`（追随）：版 v12/v26、Stage 1 に道のりの指示が含まれる。
- 既存：`verify:feedback-v1`・`feedback-candidates`・`feedback-unit-condition`・`feedback-hexad`・`feedback-generation-batch`・`feedback-consultation-input`・`feedback-grounded-inputs`・`feedback-evidence-sources`・`feedback-analysis-contract`：すべて成功。
- 未実施：実 LLM での生成確認。currentState が単元の到達目標と残りに触れているか、一覧の羅列や推薦の予告になっていないかを、生成ログで確認する必要がある。
