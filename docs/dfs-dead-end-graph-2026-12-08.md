# DFS 教材のグラフに行き止まりを作る（2026-12-08）

- 目的: DFS 単元のグラフから E–F の辺を除き、「行き止まりで戻る」という説明と実際のグラフを一致させた変更を記録する。
- 適用範囲: DFS 単元（`front/src/features/learning/dfs/` の全フェーズ）、DFS 基準データ設計書、フィードバック教材アーカイブ。BFS 単元は対象外（変更しない）。
- 状態: 実装記録。ブランチ `fix/dfs-graph-dead-end`（develop 向け）。
- 正本: [DFS 基準データ設計書](concept/dfs-unit-baseline.md)（§1.1・§2.2・§3・§4 を 2026-12-08 に改訂）。
- 最終確認日: 2026-12-08

## 背景

旧グラフ（BFS と完全に同一。辺 AB / AC / BD / BE / CE / DF / EF）では F の隣に E があり、どの場所にも次に進める先が残っていた。そのため導入の歩行は F→E と進み、「行き止まりで戻る」説明が図と結びつかなかった。基準書 §3.3 も「歩行の中では戻る動作が起きない」ことを留保していた。

## 決定（ユーザー決定）

- 除く辺は、ユーザー案どおり E–F とする。F の隣が D だけになり、A→B→D→F で行き止まりになる。そこから F→D→B と戻り、B で残しておいた E へ進んで、E→C で終わる。
- 検討した別案は C–E を除く案である（E で行き止まりになり、A まで戻って C へ進む）。分かれ道（B）へ戻って残りの道へ進む形が最も分かりやすいため、E–F 案を採った。
- BFS と共有するグラフ（`graphs/searchGraph.ts`）は変更しない。共有グラフから E–F を除くと、BFS 導入の最短ルート A→B→E→F をはじめ、BFS 単元全体が成り立たなくなるためである。DFS は場所・座標・迷路の格子を共有したまま、E–F だけを除いた専用グラフ（`graphs/dfsGraph.ts`）を使う。
- 学習者は BFS で同じ図を見てきているため、導入でグラフへ切り替えた最初の場面（`graph-no-ef`）で「幅優先探索で使った図から E と F をつなぐ道をなくした」ことを伝える。

## 変更内容

- `graphs/dfsGraph.ts` を新設した。共通の正本から導出し、座標や辺を複製しない。迷路の壁（隣り合うが辺のないマスの組）も辺から導出する。
- 導入（フェーズ1）は 18 場面から 22 場面にした。迷路の場面に「行き止まり（dead-end）」と「分かれ道まで戻る（back-to-fork）」を加え、グラフの場面に `graph-no-ef` を加えた。グラフの再演は「F で行き止まり → F から D、B へ戻り E へ」の具体的なノード名で示す。迷路では E と F の間に壁を描き、`graph-no-ef` では、なくした E–F を破線と×で示す。「来た道」の矢印は、行き止まりへの寄り道を除いた C→E→B→A で示す。
- 動きの説明（フェーズ2）では、ステップ13・14のキャプションを「F の隣は D だけで行き止まり」「B で後回しにして残していた E を取り出す」に変えた。スナップショット（スタック・訪問順）は旧版と同じで、実 CPython の実行と一致する。
- 動きの確認問題（フェーズ3）では、問2・問6の正解時の文だけを変えた。設問・正解・選択肢は変わらない。
- 動きとコードの対応（フェーズ4）は 68 フレームから 64 フレームになった（F→E と E→F の判定が消えた）。「スタック内でも発見済みなので重ねて追加しない」場面は、E から見た C（`if-e-c`）で引き続き示される。
- 応用問題（フェーズ6）と自分で実装（フェーズ7）は、DFS 専用グラフを参照するようにした。正解はすべて変わらない（問1「出発点 F」の訪問順 F→D→B→A→C→E、D1 / J1 の期待値 A, B, D, F, E, C）。
- `back/src/learning/feedback/materials.json` を `syncFeedbackMaterials.cjs` で再生成し、DFS の教材版（`materialVersions.ts`）が更新された。旧版はアーカイブに残る。
- `concepts.json` は変更不要である。問題 ID・設問文・問題数（確認 8 / コード確認 8 / 応用 7）がいずれも変わらないため。`verify:feedback-concepts` / `verify:feedback-materials` で一致を確認した。

## 検証

- front: `verify:dfs-motivation` / `dfs-execution` / `dfs-check` / `dfs-code-mapping` / `dfs-code-check` / `dfs-consolidation` / `dfs-implementation-figure`、`verify:bfs-motivation` / `bfs-execution` / `bfs-check` / `bfs-consolidation`（BFS が変わっていないことの確認）、`verify:feedback-concepts` / `feedback-map` / `feedback-candidates` / `feedback-materials`、`verify:learning-player` / `learning-screens`、`tsc --noEmit`、変更範囲の ESLint。すべて PASS した。Python を使う検証は `PYTHON=python` で実行した。
- back: `verify:dfs-learning` / `verify:feedback-concepts` / `verify:collections` / `verify:seed-preservation`、`tsc --noEmit`。すべて PASS した。
- 既存の失敗（develop でも同じく失敗し、本変更とは無関係）: `verify:dfs-implementation`（存在しない `dfs/implementation/ImplementationResults.tsx` を読む）、`verify:dfs-trace`（`freeDisplayCase` が未定義）、`verify:dfs-unit`（ナビゲーションの要素が見つからない）。
- seed は変更していないため、DB への適用は不要である。`docs/development-rules.md` の `validate:learning-seed` は、現在の `back/package.json` に存在しない。
