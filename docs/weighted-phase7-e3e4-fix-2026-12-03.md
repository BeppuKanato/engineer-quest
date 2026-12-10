# ダイクストラ法・A*探索フェーズ7の E3・E4 横断適用（2026-12-03）

- 目的: 所有者レビュー項目 E3（「骨格から書く」で条件式まで渡さない）・E4（「自由に書く」に入力の土台を用意する）を、ダイクストラ法・A*探索（weighted-search）にも適用する。PR #584 の横断確認では weighted を「プログラム形はプレースホルダ説明文形式で構文を渡していない」として問題なしと判断したが、骨格の本体行はフェーズ5正解コードの実コードをそのまま渡しており、判断は誤りだった。E4 でも weighted は監査から漏れていた。本変更でその2点を正す。
- 対象: `front/src/features/learning/weighted-search/program/implementation.content.ts` のみ（テンプレート生成）。
- 根拠: 所有者の明示依頼（2026-12-03、E3・E4 が weighted でも起きていることの指摘）。AGENTS.md §10.2 の教材内容の凍結に対する例外はこの依頼自体による。判定・問題データ・正解コード（教材アーカイブ）には触れていない。
- 最終確認日: 2026-12-03

## E3（骨格）: 制御構造の目印化

基準は PR #584 で BFS・DFS・二分探索に適用したものと同一：骨格では制御構造のヘッダー行を実コードで渡さず、`# ここに <構造> が入る：<日本語の説明>` の目印コメントに置き換える。説明は条件の意味を言葉で述べる（式そのものは書かない）。

目印化した行（両モード共通。行 ID はフェーズ5正解コードの行 ID）:

| 行 ID | 変更前（実コード） | 変更後（目印） |
| --- | --- | --- |
| while-frontier | `while candidates:` | `# ここに while が入る：候補に場所が残っている間くり返す` |
| goal-check | `if node == goal:` | `# ここに if が入る：選んだ場所がゴールだったときだけ、中の処理をする` |
| path-loop | `while path[0] != start:` | `# ここに while が入る：経路の先頭が出発点になるまでくり返す` |
| for-neighbor | `for neighbor, weight in graph[node]:` | `# ここに for が入る：隣の場所とそのコストを1つずつ取り出す` |
| relax-condition | `if new_distance < distances.get(neighbor, float('inf')):` | `# ここに if が入る：候補の距離が、記録されている距離より小さいときだけ、中の処理をする` |

境界ケースの判断（他単元の扱いに合わせた）:

- `while candidates:` は条件がコンテナ名だけだが、BFS の `while queue:`・DFS の `while stack:` が #584 で目印化されているため、同じく目印化した。
- `for neighbor, weight in graph[node]:` は条件式を持たないが、BFS・DFS の for 行も目印化されているため、同じく目印化した。
- 制御構造の内側にある通常の文（`candidates.remove(node)`、`path = [node]`、`cost = distances[node]`、`break`）は実コードのまま。二分探索の骨格で if の内側の `answer = mid`・`break` が実コードのまま残された扱いに合わせた。
- 穴埋め（fill-in）は対象外：BFS・DFS の穴埋めでも制御構造は実コードのまま渡されており、weighted も従来どおり変更なし（レンダリング差分ゼロを確認）。
- お手本プログラムは変更なし（目印は骨格だけに適用）。

参照側への影響:

- ヒント3「条件とループの骨格」（skeletonLineIds = while-frontier／for-neighbor／relax-condition）は、正本コード行そのものをヒントとして見せる仕組みであり、DFS でも #584 で変更されていない。weighted も変更なし。
- フェーズ6.5の橋渡し（型を使う）は、この骨格テンプレート自体を使うため、目印化された骨格がそのまま橋渡しの内容になる（意図した変更）。

## E4（自由）: 入力土台と出力仕様の案内

両モードの full テンプレートを、骨格・穴埋めで使っている既存の inputLines（入力土台の実コード）＋「ここを書く」＋出力仕様の案内に変更した。BFS・DFS・二分探索の #584 修正形と同形。入力土台の内容自体は変更していない（skeleton と同じ inputLines を共用）。

変更後の full テンプレートは本書末尾に全文を載せる。

## 変更後のテンプレート全文

### 骨格（ダイクストラ）

```python
import sys

lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
start, goal = lines[0]
graph = {}
for a, b, w in lines[1:]:
    graph.setdefault(a, []).append((b, int(w)))
    graph.setdefault(b, []).append((a, int(w)))
graph.setdefault(start, [])
graph.setdefault(goal, [])

# 「ここを書く」の行が、まだ書けていない場所です。その行を消して、自分のコードを書いてください。
distances = {start: 0}
parent = {}
candidates = {start}
cost = None
path = []
# ここに while が入る：候補に場所が残っている間くり返す
    raise NotImplementedError  # ここを書く：移動コストが最小の候補を選ぶ
    candidates.remove(node)
    # ここに if が入る：選んだ場所がゴールだったときだけ、中の処理をする
        path = [node]
        # ここに while が入る：経路の先頭が出発点になるまでくり返す
            raise NotImplementedError  # ここを書く：先頭の場所の parent を、経路の先頭に足す
        cost = distances[node]
        break
    # ここに for が入る：隣の場所とそのコストを1つずつ取り出す
        raise NotImplementedError  # ここを書く：今の場所までの距離に、通路のコストを足した候補を計算する
        # ここに if が入る：候補の距離が、記録されている距離より小さいときだけ、中の処理をする
            raise NotImplementedError  # ここを書く：移動コストを新しい値で更新する
            raise NotImplementedError  # ここを書く：前の場所 parent を今の場所で更新する
            raise NotImplementedError  # ここを書く：隣の場所を候補に加える
if cost is None:
    print(-1)
else:
    print(cost)
    print(*path)
```

### 骨格（A*）

```python
import sys

lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
start, goal = lines[0]
graph = {}
h = {}
for parts in lines[1:]:
    if len(parts) == 3:
        a, b, w = parts
        graph.setdefault(a, []).append((b, int(w)))
        graph.setdefault(b, []).append((a, int(w)))
    else:
        h[parts[0]] = int(parts[1])
        graph.setdefault(parts[0], [])
graph.setdefault(start, [])
graph.setdefault(goal, [])

# 「ここを書く」の行が、まだ書けていない場所です。その行を消して、自分のコードを書いてください。
distances = {start: 0}
parent = {}
candidates = {start}
cost = None
path = []
# ここに while が入る：候補に場所が残っている間くり返す
    raise NotImplementedError  # ここを書く：移動コストと推定コストの合計が最小の候補を選ぶ
    candidates.remove(node)
    # ここに if が入る：選んだ場所がゴールだったときだけ、中の処理をする
        path = [node]
        # ここに while が入る：経路の先頭が出発点になるまでくり返す
            raise NotImplementedError  # ここを書く：先頭の場所の parent を、経路の先頭に足す
        cost = distances[node]
        break
    # ここに for が入る：隣の場所とそのコストを1つずつ取り出す
        raise NotImplementedError  # ここを書く：今の場所までの距離に、通路のコストを足した候補を計算する
        # ここに if が入る：候補の距離が、記録されている距離より小さいときだけ、中の処理をする
            raise NotImplementedError  # ここを書く：移動コストを新しい値で更新する
            raise NotImplementedError  # ここを書く：前の場所 parent を今の場所で更新する
            raise NotImplementedError  # ここを書く：隣の場所を候補に加える
if cost is None:
    print(-1)
else:
    print(cost)
    print(*path)
```

### 自由（ダイクストラ）

```python
import sys

lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
start, goal = lines[0]
graph = {}
for a, b, w in lines[1:]:
    graph.setdefault(a, []).append((b, int(w)))
    graph.setdefault(b, []).append((a, int(w)))
graph.setdefault(start, [])
graph.setdefault(goal, [])

# ここを書く：ダイクストラ法で出発点から目的地までの最小コストと経路を求める
# 出力は2行：1行目に最小コスト、2行目に経路（出発点からゴールまで、場所をたどる順に半角スペース区切り）。到達できない場合は、1行目に -1 だけを出力する
```

### 自由（A*）

```python
import sys

lines = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
start, goal = lines[0]
graph = {}
h = {}
for parts in lines[1:]:
    if len(parts) == 3:
        a, b, w = parts
        graph.setdefault(a, []).append((b, int(w)))
        graph.setdefault(b, []).append((a, int(w)))
    else:
        h[parts[0]] = int(parts[1])
        graph.setdefault(parts[0], [])
graph.setdefault(start, [])
graph.setdefault(goal, [])

# ここを書く：A*探索で出発点から目的地までの最小コストと経路を求める
# 出力は2行：1行目に最小コスト、2行目に経路（出発点からゴールまで、場所をたどる順に半角スペース区切り）。到達できない場合は、1行目に -1 だけを出力する
```

## 検証

- front 型チェック（tsc --noEmit）: 通過。
- front lint（変更ファイル）: 通過。
- `verify:weighted-implementation`: 通過（お手本が全テスト通過、未編集の骨格・穴埋めが全通過しないこと、プレースホルダ数 骨格6／穴埋め3 の不変を含む）。
- CI と同じ verify 群: `verify:feedback-materials`／`verify:feedback-concepts`／`verify:feedback-map`／`verify:feedback-candidates`／`verify:static`（front）: すべて通過。`verify:learning-player`／`verify:learning-screens`: 通過。
- `verify:dfs-implementation`／`verify:bfs-implementation` は、この変更と無関係な既存の失敗（pristine な develop でも、検証スクリプトが存在しない `ImplementationResults.tsx` を参照して失敗する）であり、ベースラインと同一。
- DB 適用: 不要（front のコンテンツ生成のみ。seed・migration の変更なし）。
- スクリーンショット: テンプレートの初期表示はフェーズ7プレビューで確認できるが、本変更はエディタ初期コードの文面のみで画面レイアウトは不変のため、2サイズ撮影は未実施（未実施として明記する）。
