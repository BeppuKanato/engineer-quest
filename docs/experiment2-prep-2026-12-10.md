# 実験2の本番前の調整（2026-12-10）

- 目的: 実験2を本番で行う前に見つかった問題への対応を記録する。
- 適用範囲: ROULETTE 条件のタイプ選択、ログアウト、HEXAD の設問の並び順。
- 最終確認日: 2026-12-10
- 授権: AGENTS.md §10.2 の凍結範囲（フィードバック生成のうち `feedbackHexadConditions.ts`）の例外。2026-12-10 のリポジトリ所有者の指示による。
- 関連: [実験2の統制文書](experiment2-feedback-controls-2026-12-05.md)、[ROULETTE の扱い](feedback-v2-rollout.md)

## 1. ROULETTE でタイプが選べないときの扱い

- **問題**: 6タイプすべての得点が 16 以下だと、ROULETTE で選ぶタイプがなかった。この場合はエラー（`ROULETTE_NO_ELIGIBLE_TYPE`）になり、ROULETTE の単元でフィードバックが1つも出なかった。
- **対応**: 得点が最も高いタイプを、抽選なしで選ぶ。最高点が複数あるときは `HEXAD_TYPES` の順（Achiever、Philanthropist、Socialiser、FreeSpirit、Player、Disruptor）で最初のものにする。
- **記録**: 監査情報の `rouletteFallback` に `MAX_SCORE_FIRST_IN_TYPE_ORDER` を残す。`rouletteProbabilities` は、選んだタイプだけが 1 になる。通常の抽選では `rouletteFallback` は `null`。この印を付ける前に作ったフィードバックには、この項目がない。
- **変更**: `back/src/service/feedbackHexadConditions.ts`、`back/src/scripts/verifyFeedbackHexadConditions.ts`

## 2. ログアウト

- **問題**: アプリにログアウトの手段がなかった。研究者が参加者のアカウントで1回ログインして User の行を作ったあと、HEXAD に答える前に抜けられなかった。
- **対応**: `front/src/app/component/logoutButton.tsx` を追加した。ボタンを押すと確認を出してから Firebase をサインアウトし、ログイン画面へ移る。
- **置いた場所**: ヘッダーの右端（プロフィールのアイコンの右）と、HEXAD の画面の右上。HEXAD の画面にはヘッダーが出ないため。

## 3. HEXAD の設問の順番

- **対応**: 設問を毎回並べ替えていた処理をやめ、Q1〜Q24 の順に固定した（`front/src/app/hexad/page.tsx`）。
- **注意**: Q1〜Q24 は、同じタイプの4問が続く並びである。

## 検証

- back: `tsc --noEmit`、変更したファイルの `eslint`、`verify:static`（`verify:feedback-hexad` を含む）。すべて通った。
- front: `tsc --noEmit`、変更したファイルの `eslint`、`verifyResponseFeedback` が通った。`verifyMascotPresentation` は失敗するが、変更前から失敗していた。
- 未実施: ログイン状態での画面確認（ログアウトのボタンの表示と動作、HEXAD の画面）と、2サイズでのスクリーンショット。
