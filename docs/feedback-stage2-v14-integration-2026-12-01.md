# フィードバック Stage 2 v14 の本体統合（2026-12-01）

- 目的： feedback-tuning で確定した Stage 2 プロンプト v14（文章の連なりと原典順の構成＋フレーミング保護の調整）を、本体（本ブランチ）へ移植する。
- 適用範囲： `back/src/service/feedbackV2.engine.ts`、`feedbackV2.persona.ts`、`back/src/scripts/verifyFeedbackV2.ts`。生成の他の要素は無変更。
- 最終確認日： 2026-12-01。
- 正本： feedback-tuning リポジトリ（ブランチ `feat/stage2-prompt-v14-narrative`）。v19 統合の前任記録は `docs/feedback-v19-integration-2026-12-01.md`（PR #578）。

## 指示の根拠（§10.2 凍結範囲への例外）

Kanato の明示指示（2026-12-01 21:05–21:07）： 「マージはそっちでやっていい」「今回の UI 修正の実装は絶対（含める）」「v14 は統合する。ただし、それによってフレーミングが弱くなることがないようプロンプト調整をして欲しい」「v12 の統合は撤回する」。これに基づき、凍結範囲の Stage 2 プロンプトのみを差し替える。フレーミング v12（2スロット化）は統合しない。

## 移植内容

- Stage 2 プロンプト版： `feedback-four-arm-two-stage-2026-11-26-v13` → `feedback-four-arm-two-stage-2026-12-01-v14`。
- tuning 側の出所コミット： v14 本体 `f06ac60`、フレーミング保護の調整 `b5089f9`（調整の記録は tuning 側 `docs/stage2-v14-framing-protection-2026-12-01.md`）。
- 移植後の `feedbackV2.engine.ts` / `feedbackV2.persona.ts` は tuning 側（b5089f9 時点）とバイト単位で一致することを diff で確認した。
- 無変更： Stage 1 v9（`feedback-four-arm-two-stage-2026-11-26-v9`）、support-plan-v2、フレーミング v11（`hexad-framing-ja-2026-11-v11`、`feedbackHexadConditions.ts` は無変更）、出力スキーマ feedback-result-v2。
- `verifyFeedbackV2.ts` の版アサーションを v14 に更新し、PASS 表示を v20 契約表記にした（tuning 側 v14 コミットが verifyStructuredOutput で行った更新と同種）。

## フレーミング保護の調整（tuning b5089f9 の要約）

v14 の物語接続の指示（reasonText が改善・強みを取り上げる）が、v18 レビューで唯一タイプ信号が宿ると分かった reasonText の HEXAD 価値づけを押し出さないよう、stage2Prompt に4点を明示した： (1) 連なりの指示はフレーミングに優先せず、価値づけは指定箇所に必ず残し取り上げは重ねて書く、(2) reasonText は取り上げと価値づけの両方を含み価値づけは1文で言い切る、(3) 出力前の見直しに価値づけ残存の確認 (4) を追加、(4) パーソナライズ指示で接続は価値づけを外す理由にならないと明記。

## #578 記録との関係

PR #578（v19 統合）は Stage 2 v13 までを本体へ取り込んだ。本記録はその後任で、Stage 2 のみを v14 へ進める。#578 で「寄せなかった差異」として記録された事項（MULTI の promptContext 等）は本変更でも変更していない。

## 検証

- 移植前（e8250ecd）と同一セットで比較し、新規失敗なし（詳細は PR 本文）。
- 本 VM で実行不能な検証（Prisma クライアント生成不可に起因する TS2305 系）は従前どおりで、CI の結果で確認する。

## 未検証（重要）

- **v14 の実生成（スモーク）は未実施**。本調整を含む v14 の出力はまだ存在せず、「フレーミングが弱くなっていない」ことの実証（実生成＋分類器による意図タイプ一致の判定）は別途必要。本 VM には OPENAI_API_KEY がないため、Kanato の PC での実行が前提。
- 現行ケース一式は改善点が null になるケースのみで、改善が絡む条件での競合確認は誤答ケースの追加待ち。
- DB migration / seed は本変更に含まれない（コードのみ）。dev への反映には別途、既存の pending migration / seed の適用（Kanato の PC 手順）が必要。
