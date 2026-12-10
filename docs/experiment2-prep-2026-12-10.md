# 実験2の本番前の調整（2026-12-10）

- 目的: 実験2を本番で行う前に見つかった問題への対応を記録する。
- 適用範囲: ROULETTE 条件のタイプ選択、ログアウト、HEXAD の設問の並び順、ブラウザに保存する値のユーザーごとの分離。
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

## 4. ブラウザに保存する値をユーザーごとに分ける

- **問題**: 初めてログインしたアカウントのホームに、「目標を達成しました！」の帯と紙吹雪が出た。
- **原因**: 目標とその達成記録が、ユーザーではなくブラウザ単位で `localStorage` に保存されていた。同じブラウザで前に別のアカウントが目標の単元を終えると、その記録が次のアカウントのホームに出ていた。実験では同じ PC を複数の参加者が使うため、参加者の間で混ざる。
- **対応**: `front/src/lib/userStorageScope.ts` を追加した。ログイン中の Firebase ユーザー（uid）をキーに含める。ログイン状態が変わるたびに `userSession` が更新する。
- **ユーザーごとに分けたもの**:
  - 目標（`goalStore`）と、その達成記録
  - ホームの紙吹雪を出したかの記録
  - 単元画面の発展ミッションの演出を見たかの記録
  - 発展ミッションのコードの下書き
- **分けていなかった頃の値**: 目標と達成記録の古いキーは、どのユーザーのものか分からないので、読まずに消す。発展ミッションの下書きと演出の記録は、古いキーのまま残るが、もう読まない。そのため、dev で設定済みの目標や下書きは、いったん見えなくなる。
- **もともと分かれていたもの**: 単元の学習のコードの下書き（`codeDraftKey`）は、もとからユーザーごとに分かれていた。

## 検証

- back: `tsc --noEmit`、変更したファイルの `eslint`、`verify:static`（`verify:feedback-hexad` を含む）。すべて通った。
- front: `tsc --noEmit`、変更したファイルの `eslint`、`verifyResponseFeedback` が通った。`verifyMascotPresentation` は失敗するが、変更前から失敗していた。
- 4 の変更: front の `tsc --noEmit`、変更したファイルの `eslint`（警告は変更前からのもの）、関係する検証 10 本（`verifyHomeLayout`、`verifyUnitOverview`、`verifyBfsUnitFlow`、`verifyDfsUnitFlow` など）。すべて通った。
- 未実施: 同じブラウザで2つのアカウントを切り替えて、目標の帯が混ざらないことの画面での確認。ログイン状態での画面確認（ログアウトのボタンの表示と動作、HEXAD の画面）と、2サイズでのスクリーンショット。
