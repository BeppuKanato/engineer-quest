# フィードバック画面の seg5（分節表示）試作（2026-12-01）

> 状態：**試作の実装記録**。対象ブランチ `feat/feedback-screen-order-trial`（ベースは PR #578 の v19 統合）。マージしない前提の試作で、所有者がこのブランチで実際に単元を通しで学習し、実生成のフィードバックで新画面を見るためのもの。
> 授権：2026-12-01 の所有者の指示。設計の正本は brushup サンドボックスの seg5（`engineer-quest-ui-brushup` の `src/app/design-preview/unit-feedback-segmented/page.tsx`、冒頭コメントに設計の背骨と新スキーマ）。
> 前任の試作記録：`docs/feedback-screen-order-trial-2026-12-01.md`（原典順の行並び版）。本書はその改訂である。
> 後任の改訂（2026-12-01 夜）：本書の構造の上に、アルドを全区切りの案内役にする段階提示（小出しの pacing と Feed Back の場面再生）を追加した。記録は `docs/feedback-screen-aldo-trial-2026-12-01.md`。本書のフィールド対応・構造の記述はそのまま有効。

## 1. 目的

フィードバック第2段を、従来の「行が順に現れる1枚スクロール」から、Hattie & Timperley の連鎖（目標 → 現在地 → ギャップ → 行動）を学習者が1区切りずつ辿る**分節表示（スナップスクロール、5区切り）**に置き換える。生成側のスキーマ（feedback-result-v2）は変えず、既存フィールドを seg5 の役割へ対応付けて表示する。

## 2. フィールド対応の最終形

| seg5 の役割 | 実データ（v2） | 置き場所 |
| --- | --- | --- |
| 意味づけ（適応箇所①） | `praise` ＋ `praiseHeadline` | 区切り1：アルド（RobotFigure、celebrate）の吹き出し（2px focus 枠）。praise が無い旧形式では従来の FeedbackDelivery を置く |
| 目標 | 単元ミッション（`findUnitMission(courseId)`、生成文ではない）＋場面絵（`missionThumbnailFor`） | 区切り2：目標パネル。kind="unit" のとき緑の「到達しました」バッジ |
| 現在地 | 波マップ（`phaseNames`、到達分は緑、現在地は青い点線リング）＋ `currentState`（あれば現在地カード） | 区切り2。目標パネルも currentState も無い場合は区切り2自体を出さない |
| できていること | `strength` ＋ `strengthHeadline` ＋ `scene`（証拠の場面） | 区切り3：主張 → 図（scene）→ 本文の順。strength が無く `explanation` がある旧形式はラベル「フィードバック」のカード |
| ギャップの名指し | `improvementHeadline` | 区切り3の締め帯と、改善点カードの見出し |
| 到達点 | `nextGoal`（旧「次の目標」カードは廃止し、Feed Forward へ移動） | 区切り4：`FeedbackCandidates` の `destination` として、主役カード先頭の到達点の帯 |
| 主役の行動（誘い②の提示位置） | 候補1の `nextStep` | 区切り4：カードの外（上）に 22px・800 の見出しとして提示。カード内は到達点の帯 → 理由 → 行動ボタン（全幅・52px） |

仕様からの変更点と理由：

- 到達点の帯の下地は `playerTokens.layers.layer0` の値（#f3f4f6）を直接書いた。`feedbackV1.tsx` は `verify:feedback-candidates` の VM 実行対象で、新規 import を足すと検証が壊れる（旧記録 §2 と同じ制約）。色はトークン値そのもので、見た目は仕様どおり。
- 区切り1の結果表・完了ゲージ（brushup seg5 の resultFacts 相当）は実データに無いため置いていない。代わりに従来どおり呼び出し側の `summary`（結果の事実）を引き継ぐ。

## 3. テンプレート合成の明記（生成文ではない箇所）

次は**表示側の定型文（テンプレート合成）**であり、生成されたフィードバック文ではない。コード内コメントにも同じ旨を明記した。

- 区切り3の締め帯：「埋めるべきギャップは、この点です」＋ `improvementHeadline`（名指しの部分だけ生成側の見出し）。
- 区切り3のギャップなし帯：「目標との差は見つかりませんでした」（improvement が無く、構造化データがある場合のみ）。
- 区切り4の冒頭（bridge）：改善点あり＝「だから、次に埋めるのは、この点です。」（「この点」だけ focus 色・900）、なし＝「差はなかったので、次は到達点へ進みます。」

## 4. 実装内容（表示側のみ）

- `front/src/features/learning/app/feedback/FeedbackScreen.tsx`
  - 新規 optional props：`courseId` / `phaseNames` / `phaseIndex` / `closingContentAvailable`。
  - 第2段をスナップコンテナ（`scrollSnapType: "y mandatory"`）＋区切り（minHeight 100%、snapAlign start、snapStop always、縦中央寄せ）に置き換え。生成中・失敗・unavailable、称賛の第1段、固定アクションバー（出現遅延は 0.35s 固定）、末尾の proceed ボタン行は現行のまま。
  - 出現演出は brushup seg5 と同じ方式：スナップコンテナを root とする IntersectionObserver（threshold 0、rootMargin "-45% 0px -45% 0px"）で「見た」区切りを記録し、区切り内要素を Rise（framer-motion、0.35s、遅延は最大約1秒）で段階表示。一度見たら表示したまま。prefers-reduced-motion では最初から静止表示。本文の表示にタップや待機を要求しない。
  - 右端に現在位置ドット（区切り数分、クリックで scrollIntoView、aria-label は「Nつ目の要素へ」）。区切り（最後以外）の下端に下向きシェブロンの控えめなアニメーション。
  - 従来の RevealRow / rowDelay / fastForward / マスコットの beat 定時切替は撤去。FeedbackObservation は従来どおり描画する。
  - 区切り5：children を、区切りに入ったときにグレースケール→色づく wrapper で包む（MissionUnlockNotice 自体は無変更）。`closingContentAvailable === false` のときは区切り5を出さない。
  - 波マップ（JourneyMap）を本ファイル内に実装：`unitPathGeometry` の wavePath / wavePoint、viewBox "0 20 1200 400"、フェーズノードは t=(i/(n-1))*0.82、終点の旗は wavePoint(1)。到達した道・ノードは緑、未到達は下地＋番号、現在地は青い点線リング＋ラベル。単元＝終点まで到達、フェーズ＝phaseIndex のノードまで。
- `front/src/app/component/feedbackV1.tsx`
  - `FeedbackCandidates` の lead 表示に optional prop `destination` を追加。ある場合のみ、主役の nextStep をカード外の見出しに出し、カード先頭に到達点の帯を置く。無い場合は従来の lead 表示と完全に同じ。既定の "cards" 表示には触れていない。
  - 試作用フィクスチャに `NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=no-gap` モードを追加（改善点なし・全問初回正解ケース、推薦は発展ミッションへの挑戦が候補1）。`"1"` は従来どおり改善点あり。
- `front/src/features/learning/app/LearningScreen.tsx`
  - 単元：`courseId`、`phaseNames`（shortName の並び）、`closingContentAvailable`（大目標達成あり、または `missionsUnlockedByUnit(courseId)` が1件以上）を渡す。
  - フェーズ：`courseId`、同じ `phaseNames`、`phaseIndex`、`closingContentAvailable`（そのフェーズの達成大目標あり）を渡す。
- `front/src/app/learning-preview/feedback-trial/page.tsx`：`courseId`（BFS）、`phaseNames`（7フェーズ名）、`closingContentAvailable` を渡す。冒頭コメントにフィクスチャの2モードを明記。

## 5. 凍結範囲

生成側・凍結範囲（AGENTS.md §10.2）には触れていない。変更は表示側（FeedbackScreen / feedbackV1 の表示と試作用フィクスチャ / LearningScreen の props 受け渡し / プレビューページ）と本ドキュメントのみ。back は無変更、Prisma スキーマ変更なし、migration / seed 適用は不要。

## 6. 検証

- front `npx tsc --noEmit`：エラーなし。
- front `verify:feedback-candidates` / `verify:learning-screens` / `verify:feedback-map` / `verify:feedback-concepts` / `verify:feedback-materials`：PASS。
- front `verify:bfs-unit`：ベースラインと同一の既存失敗（AssertionError: `BfsConsolidationPreview uses the shared transition button`）。本変更と無関係。
- 変更ファイルの eslint：エラーなし（LearningScreen の既存の未使用 import 警告1件のみで、本変更起因ではない。本変更で生じた exhaustive-deps 警告2件は依存配列を直して解消済み）。
- back（無変更の再確認）：`verify:feedback-v2` / `verify:feedback-hexad` / `verify:feedback-candidates` / `verify:feedback-v1`：PASS。

## 7. スクリーンショット（§10.5）

保存先 `~/workspace/eq-feedback-trial-shots/`。dev サーバー（port 3107）＋プレビューページを playwright-core（headless Chromium）で撮影し、全画像を目視確認した。構造化セクションが描画された状態（フォールバック表示ではない）で、レイアウト崩れなし。

- 改善点あり（`NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1`）：`seg5-2560x1440-s1.png` 〜 `s5.png`、`seg5-1093x614-s1.png` 〜 `s5.png`
- 改善点なし（`=no-gap`）：`seg5-nogap-2560x1440-s1.png` / `s3.png` / `s4.png`（締め帯「目標との差は見つかりませんでした」と bridge「差はなかったので、次は到達点へ進みます。」を確認）

撮影中に見つけて直した不具合：結果 ID の変更時に sectionRefs を空にする処理が IntersectionObserver の観測を空にし、区切り2以降が表示されない問題（リセット処理から ref の消去を外した）。

小サイズ（1093×614）では区切り2・4の内容がビューポートより高くなり、区切り内でスクロールして読む形になる（brushup seg5 でも長い区切りは同じ前提）。スナップの効きと合わせて、実機での読み心地は所有者の通し学習で確認する。

## 8. 試し方

- 実データで試す：このブランチを pull し、通常どおり単元を学習して単元完了 → 結果 → フィードバックへ進めば新画面になる（フェーズのフィードバックも同じ分節表示）。
- フィクスチャで確認する：`front/` で `NEXT_PUBLIC_FEEDBACK_TRIAL_FIXTURE=1 npx next dev`（改善点なしは `=no-gap`）し、`/learning-preview/feedback-trial` を開く。

## 9. 未確認事項

- 実アカウントでの通し学習による実生成フィードバックの表示確認は所有者が実施する（本試作の主目的）。
- フェーズフィードバックの実画面目視は未実施（プレビューページは単元のみ）。波マップの現在地リング（phaseIndex）と固定アクションバーの併用はコード上の構成のみ確認。
- brushup seg5 の結果表・完了ゲージ（resultFacts）は実データに無いため未実装（§2 の変更点参照）。強みの証拠図は呼び出し側の `scene` をそのまま使う形で、brushup のような主張と結ぶ注釈付き図の組み立てはしていない。
