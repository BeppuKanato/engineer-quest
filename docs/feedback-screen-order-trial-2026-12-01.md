# フィードバック画面の原典順レイアウト試作（2026-12-01）

> **改訂（2026-12-01）：** 本記録の行並び版は、同日 seg5 設計（5区切りの分節表示）へ改訂された。現在の試作の正本は `docs/feedback-screen-seg5-trial-2026-12-01.md`。本記録は行並び版の経緯として残す。
> 状態：**試作の実装記録**。対象ブランチ `feat/feedback-screen-order-trial`（ベースは `feat/feedback-v19-integration`、PR #578）。マージ判断はリポジトリ所有者が行う。
> 授権：2026-12-01 の所有者の指示（brushup サンドボックスではなく実アプリのブランチで試し、実際の表示を確認する）。設計の正本は brushup サンドボックスの改訂版（`engineer-quest-ui-brushup` の `FeedbackScreen`）。
> 背景の決定（2026-12-01）：並びは Hattie & Timperley の原典順に従う／見出し先行・折り畳みの方針は撤回／案A（2026-11-27、PR #543）は撤回／HEXAD フレーミングの特性信号は「次に何をするか」の見出しに載せる（生成側の別課題）。

## 1. 変更内容（表示側のみ）

- `front/src/features/learning/app/feedback/FeedbackScreen.tsx`
  - 第2段の並びを原典順へ：アルドの受け渡し → Feed Up 群（現在地カード＋次の目標）→ Feed Back 群（称賛カード → できていること → 改善点）→ Feed Forward 群（次の一歩）→（children：発展ミッション解放通知）→ 結果に戻る。
  - 群の小見出しは学習者の言葉（「どこへ向かうか」「何が起きたか」「次に何をするか」）。原典の用語は画面に出さない。
  - 折り畳みの廃止：`FeedbackCard` の「くわしく見る」式開閉を外し、見出し（headline）と本文を常時表示にした。称賛見出しのスポットライト（見出しだけを単独表示する演出）も外し、見出しは称賛カード内の入口の1文として置く。
  - 案A の配置（次の一歩を称賛カード直後）を取り消し、次の一歩は最後尾に戻した。
  - currentState が無いデータでは Feed Up 群は「次の目標」のみ（小見出しは目標の行に付く）。旧形式（explanation）の本文も同じ順序に流し込む。
  - 称賛カードの幅（最大 1060、他カードは 760）は現行踏襲。揃えるかは判断保留中。
- `front/src/app/component/feedbackV1.tsx`
  - `FeedbackCandidates` に `presentation` を追加（既定 `"cards"` は従来表示のまま。他の呼び出し元＝単独表示の FeedbackV1 には影響しない）。フィードバック画面からは `"lead"` を渡す。
  - `"lead"` の形：候補1 = 主役（nextStep を見出しとして 18px・太字で表示、理由 16px、行動ボタンは全幅・高さ 52px）。候補2以降 = 「ほかの進み方」の小見出しの下に静かなテキスト行（nextStep は青リンク、理由は 14px、カード枠とボタンは無し）。候補の観測（`data-feedback-candidate-id`）は格下げ側にも残した。
  - 推薦に専用の見出しフィールドは feedback-result-v2 に無いため、主役の見出し位置には nextStep の全文を置いた（v19 契約の nextStep は短い行動文である前提）。将来フレーミングの特性信号を載せる見出しの器はこの位置になる。生成側（プロンプト／framing／Stage 1・2）は一切変更していない（§10.2 凍結範囲に触れていない）。

## 2. 試作用の足場（本採用時は取り除く）

- `front/src/app/learning-preview/feedback-trial/page.tsx`：単元フィードバック画面を LearningScreen の単元利用と同じ props で単独表示するページ。`/learning-preview/` 配下なのは HexadRouteGuard の認証リダイレクト exempt に既存のプレビュー経路として含まれているため（ガード側は無変更）。
- `front/src/app/component/feedbackV1.tsx` 内の `TRIAL_FIXTURE_*`：環境変数 `NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1` のときだけ、認証・API を経由せず feedback-result-v2 形式の固定結果（BFS 単元・誤答を含むケース、文面は brushup のフィクスチャと同一）を返す。新規 import を足すと `verify:feedback-candidates` の VM 実行が壊れるため、同ファイル内に置いた。
- 起動方法：`front/` で `NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1 npx next dev` し、`/learning-preview/feedback-trial` を開く。

## 3. 検証

- front `verify:feedback-candidates` / `verify:learning-screens` / `verify:feedback-map` / `verify:feedback-concepts` / `verify:feedback-materials`：PASS（変更前後とも）。
- front `tsc --noEmit`：エラーなし（変更前後とも）。変更ファイルの eslint：指摘なし。
- front `verify:bfs-unit`：変更前（ベース）でも同一の AssertionError（`bfs/consolidation/BfsConsolidationPreview.tsx uses the shared transition button`）で失敗する既存失敗。本変更とは無関係。
- back は無変更。`verify:feedback-v2` / `verify:feedback-hexad` / `verify:feedback-candidates` / `verify:feedback-v1` / `verify:feedback-analysis-contract` / `verify:feedback-evidence-sources` / `verify:feedback-concepts` / `verify:feedback-grounded-inputs` / `verify:feedback-generation-batch`：ベースラインで PASS、変更後も再実行分（v2・hexad・candidates・v1）は PASS。
- スクリーンショット（§10.5）：`~/workspace/eq-feedback-trial-shots/` に `after-2560x1440.png` / `after-1093x614.png`（ビューポート）と `after-2560-full.png` / `after-1093-full.png`（全量、縦長ウィンドウで撮影）。構造化セクションが実際に描画された状態（フォールバック表示ではない）。両サイズともレイアウトの崩れなし。主役候補のボタン、格下げ候補のリンク形、発展ミッション解放通知（ダンジョンの最短脱出）まで表示を確認した。
- 未実施：フェーズフィードバック側の実画面確認（フィクスチャが単元のみのため）。構成上は currentState 無しで Feed Up が「次の目標」のみになること、推薦先が次フェーズのときの固定バー（hideFirstAction）が従来どおり働くことをコードで担保しているが、目視はしていない。実データでの生成・表示確認は PR #578 のマージ・デプロイ後の課題として残る。

## 4. DB 適用

Prisma スキーマの変更なし。migration / seed の適用は不要。

## 5. 判断に迷って仮置きした点

- 主役の見出し：nextStep の「冒頭」ではなく全文を見出しにした。nextStep が長文化する生成側の変更が入る場合は、冒頭1文を見出し・残りを本文に割る形が要る。
- 格下げ候補の理由文は 14px（アプリの最小サイズ）。静けさはサイズ・無枠・リンク形で作り、グレー文字は使っていない（本文は黒の原則）。
- 「ほかの進み方」の見出し文言は仮置き（学習者向けの言葉として新規に置いた）。
