# ダイクストラ法・A*探索の粒度細分化と共通部品への移行（2026-12-03）

- 目的: ダイクストラ法と A* 探索の教材について、(1) フェーズ4（コード対応）のステップ粒度を BFS 並み（1コマ＝コード1行）に細分化する、(2) フェーズ2・3・5の表示偏差の原因だった独自組み立てを共通部品へ寄せる、(3) A* の説明からダイクストラ履修前提の表現を外す。
- 対象: `front/src/features/learning/weighted-search/`（content.ts、WeightedExecutionPreview、WeightedUnitPreview、新規 WeightedCheckPreview / WeightedCodeCheckPreview / WeightedCheckCanvas）、学習プレビューのルート追加。
- 根拠: 所有者の明示依頼（2026-12-03）。AGENTS.md §10.2 の教材内容の凍結に対する例外はこの依頼自体による。
- 最終確認日: 2026-12-03
- 状態: 記録（PR レビュー待ち。マージしない）

## 実測（修正前）

BFS を物差しに、ステップ数と1ステップがカバーするコード行数を実測した。

| フェーズ | BFS | ダイクストラ（前） | A*（前） |
| --- | --- | --- | --- |
| 2 実行 | 26ステップ、各ステップで変化は距離1件＋キュー操作程度 | 20ステップ、各ステップの状態変化は距離最大1件＋前の場所最大1件＋選択1件 | 13ステップ、同左 |
| 3 確認 | 7問、各問が実行ステップ1件に固定 | 4問、同左（原子性は同じ。差は網羅数） | 4問、同左 |
| 4 コード対応 | 62フレーム、全フレームでハイライトはちょうど1行 | 20ステップ、ハイライトはブロック単位（init 3行 / select 3行 / relax 6行 / keep 3行 / finish 5行） | 13ステップ、同左 |

- フェーズ2は BFS 並みの原子性が確認できたため**内容は変更していない**（「確認済み・問題なし」）。ただし表示面では、図の SVG に `maxHeight: 440` があり、2560×1440 で図が約750×370pxに留まっていた（BFS は約1380×660px）。上限を外し、再生ボタン・スライダーはもともと共通のプレイヤー部品であることを確認した。
- フェーズ3の問題文・正解データは変更していない。フェーズ3にコード表示は（BFS 含め）存在せず、所有者の「フェーズ3のコードハイライト」指摘は、実際にはフェーズ4と、フェーズ5・6の復習ダイアログが使うフェーズ4キャンバスのハイライトを指すものと特定した。
- フェーズ4のハイライトがステップごとに進まなかった直接の原因は、`WeightedMappingCanvas` がステップ自身の `codeFocus` を使わず、操作名（operation）で最初に一致したステップの `codeFocus` を引き直していたこと。

## 変更内容

### フェーズ4の細分化（内容）

- ダイクストラ: 20ステップ → **91フレーム**。A*: 13ステップ → **65フレーム**。
- 割り方はコード行単位: 初期化は関数定義・g・parent・frontier の4行に分割。選択は while・最小値の選択・候補からの除去・ゴール判定の4行。緩和は for・候補値の計算・条件判定・g の更新・parent の更新・候補への追加の最大6行。更新しない辺（keep）は for・候補値・条件判定の3行。終了はゴール判定・経路の開始・挿入ループ・return の最大5行。
- 全フレームでハイライトはちょうど1行（ステップの `codeFocus` とキャンバス側の `codeFocus` の両方に保持）。
- 既存の例題・図・数値（距離、確定順、経路、h の値）は変更していない。生成時に機械検証した項目: 各イベントの最終フレームの状態が元のステップの状態と完全一致すること、緩和の候補値がグラフデータからの g[u]+w と一致すること、keep フレームは操作情報だけが変わり状態が変わらないこと、ID の一意性。

### 共通部品への移行（表示）

棚卸し結果（修正前）: フェーズ1・2・4は共通プレイヤー枠（PlayerPhaseShell / LearningPlayer）を使用。フェーズ3・5・6は独自の `Assessment` 組み立て（高さ300px固定の図、図の下に四角い枠線ボタンでノード回答を重複表示）。フェーズ4のキャンバスは独自の1fr/1frグリッド。フェーズ7はプログラム形式の共通寄り実装（verify:weighted-implementation 対象）。

| フェーズ | 修正後 |
| --- | --- |
| 2 実行 | 共通プレイヤーのまま。図の `maxHeight: 440` を撤去 |
| 3 確認 | **CheckPhaseShell + CheckCanvasStage へ移行**（新規 WeightedCheckPreview / WeightedCheckCanvas）。回答は図上のノードタップに一本化し、下部の重複ボタンを廃止。完了キャプション用に content へ `completion` を追加 |
| 4 コード対応 | **CodeMappingStage へ移行**（図・コード・変数パネルの割り付けと変数の変化ハイライトは共通土台）。変数行は u / v / candidate / g |
| 5 コード確認 | **CodeCheckPhaseShell へ移行**（新規 WeightedCodeCheckPreview）。コード窓と空欄、丸型の選択肢ボタンは共通仕様 |
| 6 まとめ | 独自 `Assessment` のまま（下記「残した箇所」参照）。ただし復習ダイアログの図は移行後のフェーズ4キャンバスを使うため、1行ハイライトの恩恵は受ける |
| 7 実装 | 変更なし |

### A* の自立化

A* 区画全体を文字列走査し、ダイクストラへの言及は2件だけだった。

1. 導入（motivation）1コマ目のキャプション「ダイクストラ法は最短経路を見つけるためにCやEも調べました。」→「出発点AからゴールFへ、無駄なく最短経路を見つけるにはどうすればいいでしょう？」（A* 自身の課題から入る形に変更）
2. まとめ（consolidation）の設問 `zero-heuristic`「すべてのhが0なら、候補の選び方はどの方法と同じですか？」（正解: ダイクストラ法）→「すべての地点でhが0なら、候補はどのような順番で選ばれますか？」選択肢を「推定コストhの小さい順／移動コストgの小さい順／候補に入った順」に差し替え、正解は「移動コストgの小さい順」（元の正解と同じ判断内容。正解データの対応は維持）。

比較言及として残したものはない（上記2件以外に言及自体が存在しなかった）。ダイクストラ単元側の内容は粒度変更以外は触っていない。

## 残した箇所と理由

- **フェーズ6（まとめ）**: 共通の ConsolidationShell は設定オブジェクト型の組み立てで、重み付き単元の設問図（転移図・特殊ケース図）を全て差し替え部品として再実装する必要があり、今回の偏差（ハイライト・図サイズ・ボタン形状）の原因ではないため移行しなかった。移行する場合は別 PR で設問図の棚卸しから行うのが安全。
- **フェーズ2の図の下の候補チップ・選択順・前の場所の行**: BFS はキューを図の中に描くが、重み付きは候補集合に順序表示（g の小さい順）が必要で、HTML 行のまま残した。図本体のサイズ偏差は解消済み。
- **フェーズ3の設問数**: BFS 7問に対し重み付きは各4問。1問の原子性は同じで、差は網羅数。新規設問の作成は教材内容の追加になるため今回の範囲外とした。

## CI 失敗の修正（2026-12-03、PR 作成後）

初回 CI が「Verify feedback contracts and rendering」で失敗したため、同一 PR 内で追随修正した。

- **原因1（教材アーカイブ同期の assert）**: フェーズ4の細分化で旧ステップ ID が消えたのに、フェーズ5・6の設問（codeCheck / consolidation）の `stepId` と `reviewStepIds` が旧 ID を参照したままだった。`syncFeedbackMaterials.cjs` が `dijkstra/dijkstra-code-check/select-priority: missing review 6-keep-C-A` で停止した。実行時も復習ダイアログ（`LearningReviewDialog`）が `getLearningStep` で例外になる状態だった。
  - 直し方: 参照を新しいフレーム ID へ追随させた。`stepId` は旧ステップの最終フレーム（最終フレームの状態が旧ステップと一致することは生成時に検証済み。アーカイブの scene も旧来どおり解決する）、`reviewStepIds` は旧ステップを構成する全フレームを順序どおりに展開した（復習が操作をコード行単位でたどる形になり、細分化の意図とも一致する）。対象はダイクストラ・A* の codeCheck / consolidation 全設問（フィールド単位で40件）。
  - あわせて `npm run sync:feedback-materials` を実行し、`back/src/learning/feedback/weighted-materials.json` と `front/src/features/learning/assessment/materialVersions.ts` を再生成した。
- **原因2（concepts 対応付けの未追随）**: A* の `zero-heuristic` 設問の文面変更に対し、`back/src/learning/feedback/concepts.json` の `questionLabel` が旧文面のままだった（AGENTS.md §10.3 の追随漏れ）。新しい設問文に合わせて1行を更新した。設問 ID・タグ・概念への対応付けは不変。
- 修正後の確認: CI の当該ステップ4本（verify:feedback-materials / verify:feedback-concepts / verify:feedback-map / verify:feedback-candidates）は全て通過。front / back の lint・typecheck・build、front の verify:static も通過した。back の verify:static は本変更と無関係な2件の FAILED が残るが、変更前の develop（c1270e77）でも同一の2件が失敗することをベースライン比較で確認済み（この VM の環境依存）。

## 検証

- `npm run typecheck`: 通過
- `npm run verify:weighted-implementation`: 通過
- `npm run verify:learning-player`: 通過
- `npm run verify:learning-screens`: 通過
- `npm run verify:bfs-code-mapping` / `verify:bfs-check`: 通過（共通部品側に変更はないが、移行先の仕様確認として実行）
- 変更前（develop c1270e77 の pristine 状態）でも上記は全て通過しており、悪化はない。
- 画面確認: 2560×1440 と 1093×614 で、フェーズ2（図の拡大）、フェーズ4（1/91 表示・1行ハイライト・変数パネル）、フェーズ3（共通シェルのレイアウト）、フェーズ5（空欄行ハイライトと丸型選択肢）を撮影して目視確認した。
