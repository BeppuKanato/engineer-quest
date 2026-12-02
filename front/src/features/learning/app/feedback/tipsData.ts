/**
 * フィードバック生成待ち時間に出す「IT の小ネタ」（tips）のデータ。
 *
 * 出典つきの用語集データ（波1: 150件 + 波3: 175件、見出し語で重複排除済み）。
 * 各 tips は出典名と学習者が開ける出典 URL を必ず持ち、出典ごとに
 * ライセンスが異なるため license をレコード単位で保持する。
 * データの正本と量産手順は社内資料（tips スキーマ文書）を参照。
 * 件数はデータだけの更新で 500 件まで拡張する前提で、import 面は
 * この単一配列（TIPS）と型（Tip）に固定する。
 */

export type TipCategory = "基礎" | "現代" | "セキュリティ";

export type Tip = {
  id: string;
  term: string;
  reading: string | null;
  text: string;
  category: TipCategory;
  sourceName: string;
  sourceUrl: string;
  license: string;
};

export const TIPS: readonly Tip[] = [
  {
    "id": "wiki-0001",
    "term": "クラウドコンピューティング",
    "reading": null,
    "text": "インターネットを通じて、コンピュータの能力や保存場所を「サービス」として借りる使い方。自分のパソコンに全部を置かず、必要なときに必要なだけ使えるのが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/クラウドコンピューティング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0002",
    "term": "ランサムウェア",
    "reading": null,
    "text": "感染したパソコンのファイルを使えなくして、元に戻す代わりに「身代金」を要求する悪質なプログラム（マルウェア）の一種。大切なデータのバックアップが対策の基本になる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ランサムウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0003",
    "term": "ブロックチェーン",
    "reading": null,
    "text": "取引の記録を「ブロック」にまとめ、暗号技術で鎖のようにつないで、参加者みんなで管理する台帳の技術。あとから記録を書き換えるのがとても難しい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ブロックチェーン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0004",
    "term": "ディープラーニング",
    "reading": null,
    "text": "人間の脳の神経回路をまねた多層のネットワークに、大量のデータから特徴を学ばせる機械学習の手法。画像認識や音声認識の精度を大きく押し上げた。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ディープラーニング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0005",
    "term": "プロンプトエンジニアリング",
    "reading": null,
    "text": "生成AIに意図どおりの答えを出してもらうために、指示文（プロンプト）の書き方を工夫する技術。「どう頼むか」でAIの答えの質が大きく変わる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プロンプトエンジニアリング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0006",
    "term": "モノのインターネット",
    "reading": null,
    "text": "家電やセンサーなど、身の回りの「モノ」がインターネットにつながり、情報をやり取りして互いに制御する仕組み。IoTとも呼ばれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/モノのインターネット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0007",
    "term": "エッジコンピューティング",
    "reading": null,
    "text": "データを遠くの大きなサーバ（クラウド）ではなく、利用者や端末の近くで処理する技術。反応が速くなり、通信の負担も減らせる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/エッジコンピューティング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0008",
    "term": "CI/CD",
    "reading": null,
    "text": "プログラムのテストや公開作業を自動化し、変更をすばやく安全に利用者へ届ける開発の進め方。「作って終わり」ではなく、直して届け続けるための仕組み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CI/CD",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0009",
    "term": "フィッシング",
    "reading": null,
    "text": "銀行や有名サービスを装ったメールや偽のウェブサイトで、パスワードやクレジットカード情報をだまし取る詐欺。送信元やURLをよく確かめることが大切。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/フィッシング_(詐欺)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0010",
    "term": "チャットボット",
    "reading": null,
    "text": "文章や音声のやり取りで、人間の会話をまねるソフトウェア。質問への自動応答などに使われ、生成AIの登場で一気に身近になった。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/チャットボット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0011",
    "term": "機械学習",
    "reading": "きかいがくしゅう",
    "text": "データの中の規則をコンピュータが自動で学び、予測や判定に使う技術。迷惑メールを見分けるフィルタなどが身近な例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/機械学習",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0012",
    "term": "量子コンピュータ",
    "reading": "りょうしコンピュータ",
    "text": "量子力学の「重ね合わせ」という性質を使って、超並列に計算するコンピュータ。0と1を重ね合わせた「量子ビット」が情報の基本単位になる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/量子コンピュータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0013",
    "term": "オープンソース",
    "reading": null,
    "text": "プログラムの設計図（ソースコード）を公開し、誰でも自由に使ったり改良したりできる形で配布する考え方。世界中の開発者が協力して育てるソフトも多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/オープンソース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0014",
    "term": "拡張現実",
    "reading": "かくちょうげんじつ",
    "text": "現実の風景に、CGや文字などのデジタル情報を重ねて表示する技術。ARとも呼ばれ、スマホ画面の中にキャラクターが現れるゲームなどが例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/拡張現実",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a01",
    "term": "アクセス制御の不備",
    "reading": null,
    "text": "ログインできているかだけでなく「見てよい範囲か」の確認が甘い欠陥。URLの数字を変えるだけで他人の情報が見えてしまう、などが典型例。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A01_2025-Broken_Access_Control/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a05",
    "term": "インジェクション",
    "reading": null,
    "text": "入力欄に命令文を紛れ込ませて、データベースなどを不正に操作する攻撃。利用者の入力を「命令」として実行してしまう作りが原因で、SQLインジェクションが代表例。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A05_2025-Injection/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a07",
    "term": "認証の不備",
    "reading": "にんしょうのふび",
    "text": "本人確認の仕組みの欠陥。弱いパスワードを許したり、漏れたパスワードの使い回しを防げなかったりすると、なりすましログインの被害につながる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A07_2025-Authentication_Failures/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a04",
    "term": "暗号化の不備",
    "reading": "あんごうかのふび",
    "text": "パスワードや個人情報を、暗号化せずに保存・送信してしまう欠陥。情報が漏れたときに、そのまま読めてしまうのが問題。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A04_2025-Cryptographic_Failures/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm01",
    "term": "プロンプトインジェクション",
    "reading": null,
    "text": "AIへの入力にこっそり命令を混ぜ込み、本来の指示を上書きしてAIを操る攻撃。AI版のインジェクションともいえる、生成AI特有のリスク。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm09",
    "term": "誤情報",
    "reading": "ごじょうほう",
    "text": "AIが、もっともらしいけれど事実ではない答え（ハルシネーション）を返してしまう問題。出典を確かめずに信じると、思わぬ誤りにつながる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm092025-misinformation/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wn-0001",
    "term": "ビットレート",
    "reading": null,
    "text": "1秒間に送れるデータの量を表す値（単位は bps）。数値が大きいほど、動画や音楽をなめらかに再生できる。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0002",
    "term": "キャッシュ",
    "reading": null,
    "text": "よく使うデータを、速く取り出せる場所に一時的に置いておく仕組み。パソコンやブラウザの表示が速くなる工夫のひとつ。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0003",
    "term": "フラッシュメモリ",
    "reading": null,
    "text": "電源を切ってもデータが消えない記憶部品。USBメモリやSSDの中身で使われ、内容の書き換えもできる。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0004",
    "term": "ルータ",
    "reading": null,
    "text": "ネットワーク同士の間で、データ（パケット）の通り道を振り分ける装置。家庭でインターネットにつなぐときにも使われている。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wiki-0015",
    "term": "VPN（仮想プライベートネットワーク）",
    "reading": null,
    "text": "インターネットの中に「自分専用の通り道」を作る技術。カフェなどのフリーWi-Fiでも、通信を暗号化して安全にやり取りできる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Virtual_private_network",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0016",
    "term": "ウイルス対策ソフト",
    "reading": null,
    "text": "悪質なプログラム（マルウェア）を見つけて取り除くソフトウェア。怪しい動きを監視して、感染を未然に防ぐ役割も持つ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アンチウイルスソフトウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0017",
    "term": "コンピュータウイルス",
    "reading": null,
    "text": "他のプログラムにくっついて広がっていく、悪質なプログラム（マルウェア）の一種。生物のウイルスのように、宿主となるファイルがないと増えられない。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/コンピュータウイルス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0018",
    "term": "サイバー攻撃",
    "reading": "サイバーこうげき",
    "text": "ネットワーク越しにコンピュータやシステムへ不正に侵入し、データを盗んだり壊したりする攻撃の総称。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サイバー攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0019",
    "term": "セキュリティホール",
    "reading": null,
    "text": "攻撃者に突破される原因になる、ソフトウェアの欠陥（弱点）のこと。見つかったら、修正プログラムの適用（アップデート）を急ぐのが大切。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/セキュリティホール",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0020",
    "term": "ゼロデイ攻撃",
    "reading": "ゼロデイこうげき",
    "text": "ソフトウェアの弱点が見つかってから、修正プログラムが出るまでの「無防備な期間」を狙う攻撃。対策が間に合わない点が恐ろしい。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ゼロデイ攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0021",
    "term": "ソーシャル・エンジニアリング",
    "reading": null,
    "text": "技術ではなく、人の心の隙やうっかりミスにつけ込む手口。電話やメールで人をだまして、パスワードなどの秘密情報を聞き出す犯罪が代表例。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソーシャル・エンジニアリング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0022",
    "term": "ダークウェブ",
    "reading": null,
    "text": "普通の検索エンジンでは見つからない、匿名性の高いWebの領域。専用のソフトでしか入れず、違法な取引に使われることもある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ダークウェブ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0023",
    "term": "デジタルフォレンジック",
    "reading": null,
    "text": "犯罪捜査などで、パソコンやスマホに残された記録を、消去されたデータまで含めて回収・分析する技術。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デジタル・フォレンジック",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0024",
    "term": "トロイの木馬",
    "reading": "トロイのもくば",
    "text": "便利なソフトや無害なファイルを装って入り込み、裏で悪さをするマルウェア。ギリシャ神話に登場する巨大な木馬が名前の由来。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/トロイの木馬_(ソフトウェア)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0025",
    "term": "バックドア",
    "reading": null,
    "text": "正規の手続きを踏まずに内部へ入れる「裏口」のこと。攻撃者がこっそり仕掛けて、後から自由に出入りするために使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/バックドア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0026",
    "term": "ファイアウォール",
    "reading": null,
    "text": "ネットワークの出入り口で通信を見張り、あらかじめ決めたルールに反する通信を止める仕組み。名前は「防火壁」という意味。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ファイアウォール",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0027",
    "term": "ペネトレーションテスト",
    "reading": null,
    "text": "防御する側が実際に攻撃を試してみて、システムに侵入できる弱点がないかを確かめるテスト。「侵入テスト」とも呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ペネトレーションテスト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0028",
    "term": "ボットネット",
    "reading": null,
    "text": "乗っ取った大量のパソコンや機器を、遠隔操作で操るネットワーク。迷惑メールの送信や、大規模な攻撃に悪用される。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ボットネット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0029",
    "term": "マルウェア",
    "reading": null,
    "text": "コンピュータに害を与える目的で作られた、悪質なソフトウェアの総称。ウイルス、ワーム、トロイの木馬などが含まれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/マルウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0030",
    "term": "ワーム",
    "reading": null,
    "text": "自分で自分をコピーして、ネットワーク越しに他のコンピュータへ広がっていくマルウェア。ファイルにくっつかなくても増えるのが特徴。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ワーム_(コンピュータ)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0031",
    "term": "個人情報",
    "reading": "こじんじょうほう",
    "text": "ある特定の個人に関わるあらゆる情報のこと。氏名や住所はもちろん、行動の履歴なども含まれる場合がある。取り扱いには注意が必要。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/個人情報",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0032",
    "term": "多要素認証",
    "reading": "たようそにんしょう",
    "text": "パスワードに加えて、スマホへの通知や指紋など、複数の要素で本人確認する方式。1つが漏れても、なりすましを防ぎやすい。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/多要素認証",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0033",
    "term": "情報セキュリティ",
    "reading": "じょうほうセキュリティ",
    "text": "情報が漏れたり、書き換えられたり、使えなくなったりしないよう守る取り組み全般のこと。技術だけでなく、人の運用やルールも含まれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/情報セキュリティ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0034",
    "term": "標的型攻撃",
    "reading": "ひょうてきがたこうげき",
    "text": "特定の会社や組織を狙って行われるサイバー攻撃。その組織の人宛てにウイルス付きメールを送るなど、狙いを定めて侵入を試みる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/標的型攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0035",
    "term": "生体認証",
    "reading": "せいたいにんしょう",
    "text": "指紋や顔、声など、体の特徴を使って本人確認をする技術。パスワードと違い「自分そのもの」が鍵になるのが特徴。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/生体認証",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0036",
    "term": "総当たり攻撃",
    "reading": "そうあたりこうげき",
    "text": "パスワードなどの組み合わせを、可能な限り全部試して突破を狙う力任せの攻撃。ブルートフォース攻撃とも呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/総当たり攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0037",
    "term": "辞書攻撃",
    "reading": "じしょこうげき",
    "text": "よく使われる単語やパスワードの候補を辞書のように大量に用意し、順に試してログインを突破しようとする攻撃。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/辞書攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0038",
    "term": "Bluetooth",
    "reading": null,
    "text": "スマホとイヤホンなど、近い距離の機器同士をつなぐ無線通信の規格。ケーブルなしで周辺機器を使えるのはこの技術のおかげ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Bluetooth",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0039",
    "term": "DNS",
    "reading": null,
    "text": "「example.com」のような名前（ドメイン名）を、コンピュータが使う数字の住所（IPアドレス）に変換する仕組み。インターネットの住所録のような存在。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Domain_Name_System",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0040",
    "term": "Git",
    "reading": null,
    "text": "プログラムの変更履歴を記録し、いつでも過去の状態に戻れるようにする仕組み（バージョン管理システム）。大人数での開発に欠かせない道具。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Git",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0041",
    "term": "HTTP",
    "reading": null,
    "text": "ウェブページをやり取りするための通信の約束事（プロトコル）。ブラウザが「このページをください」と頼み、サーバが返す、という流れの土台。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/HTTP",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0042",
    "term": "クッキー（HTTP cookie）",
    "reading": null,
    "text": "ウェブサイトがブラウザに保存させる小さなデータ。ログイン状態を保ったり、前回の続きから使えたりするのはクッキーの働き。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/HTTP_cookie",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0043",
    "term": "HTTPS",
    "reading": null,
    "text": "HTTPのやり取りを暗号化して安全にしたもの。URLが「https://」で始まるサイトでは、通信の途中をのぞき見されにくい。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/HTTPS",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0044",
    "term": "P2P（ピアツーピア）",
    "reading": null,
    "text": "中央のサーバを介さず、利用者同士が対等に直接つながってデータをやり取りする方式。ファイル共有や一部の通話アプリで使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Peer-to-peer",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0045",
    "term": "SQL",
    "reading": null,
    "text": "データベースに「この条件のデータをください」とお願いするための専用の言語。大量のデータから必要な分だけを取り出すのに使う。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/SQL",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0046",
    "term": "Unicode",
    "reading": "ユニコード",
    "text": "世界中の文字に番号を割り当て、どのコンピュータでも同じ文字を扱えるようにした文字コードの標準規格。絵文字もここに含まれている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Unicode",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0047",
    "term": "URL",
    "reading": null,
    "text": "インターネット上のページやファイルの「住所」を表す文字列。「https://」で始まる、あのアドレスのこと。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Uniform_Resource_Locator",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0048",
    "term": "Wi-Fi",
    "reading": null,
    "text": "無線でネットワークにつなぐ通信規格の名前。ケーブルなしでインターネットが使えるのはこの技術のおかげで、家庭やカフェで広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Wi-Fi",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0049",
    "term": "World Wide Web",
    "reading": null,
    "text": "インターネット上で、ページ同士がリンクでつながった仕組み全体のこと。WWWやWebと略され、ブラウザでページを見るあの仕組みを指す。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/World_Wide_Web",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0050",
    "term": "イーサネット",
    "reading": null,
    "text": "有線LANの代表的な通信規格。ケーブルで機器同士をつなぐネットワークの土台として、家庭や会社で広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/イーサネット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0051",
    "term": "ウェブブラウザ",
    "reading": null,
    "text": "ウェブページを表示するためのソフトウェア。ChromeやSafariなどが代表例で、リンクをたどってページを行き来できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ウェブブラウザ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0052",
    "term": "オブジェクト指向プログラミング",
    "reading": "オブジェクトしこうプログラミング",
    "text": "データとその操作をひとまとめにした「オブジェクト」を部品として組み立て、プログラムを作る考え方。部品同士が呼び出し合って全体が動く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/オブジェクト指向プログラミング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0053",
    "term": "オペレーティングシステム（OS）",
    "reading": null,
    "text": "コンピュータ全体の動きを管理する基本ソフトウェア。アプリと機械（ハードウェア）の橋渡しをし、WindowsやAndroidなどがこれにあたる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/オペレーティングシステム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0054",
    "term": "カーネル",
    "reading": null,
    "text": "OS（基本ソフトウェア）の中核部分。メモリやCPUなどの機械の資源を管理し、アプリとハードウェアの橋渡しをする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/カーネル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0055",
    "term": "CUI",
    "reading": null,
    "text": "キーボードで文字のコマンドを打ち込んで操作する画面の形式。マウスで絵を操作するGUIと対になる言葉で、黒い画面に文字が並ぶあの形式のこと。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/キャラクタユーザインタフェース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0056",
    "term": "GUI",
    "reading": null,
    "text": "アイコンやボタンなど、絵や図形を見ながらマウスやタッチで操作する画面の形式。今のスマホやパソコンの操作画面はほぼGUI。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/グラフィカルユーザインタフェース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0057",
    "term": "サーバ",
    "reading": null,
    "text": "利用者（クライアント）からの求めに応じて、データやサービスを提供するコンピュータやソフトウェア。「お店とお客さん」のお店側にあたる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サーバ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0058",
    "term": "スクリプト言語",
    "reading": "スクリプトげんご",
    "text": "既存のソフトや環境を制御・自動化するためによく使われるプログラミング言語の総称。書いたそばから実行できる手軽さが特徴のものが多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スクリプト言語",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0059",
    "term": "デバッグ",
    "reading": null,
    "text": "プログラムの誤り（バグ）を見つけて取り除く作業。名前は「虫（bug）を取る（de-）」という英語の組み合わせから来ている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デバッグ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0060",
    "term": "データベース",
    "reading": null,
    "text": "整理して保存されたデータの集まりで、必要なものを素早く探し出せるようにしたもの。会員情報や商品情報の管理など、あらゆるサービスの裏側で使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データベース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0061",
    "term": "データ圧縮",
    "reading": "データあっしゅく",
    "text": "データの中身を保ったまま、量を小さく変換すること。写真や動画のファイルを軽くしたり、通信を速くしたりするのに役立つ。使うときは元に戻す（解凍）。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データ圧縮",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0062",
    "term": "トランジスタ",
    "reading": null,
    "text": "電気信号を大きくしたり、スイッチのように切り替えたりする小さな電子部品。コンピュータのIC（集積回路）は、膨大な数のトランジスタの集まり。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/トランジスタ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0063",
    "term": "ドメイン名",
    "reading": "ドメインめい",
    "text": "インターネット上の接続先を表す名前。「example.com」のような形で、ウェブサイトやメールの宛先を指定するのに使う。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ドメイン名",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0064",
    "term": "ハッシュ関数",
    "reading": "ハッシュかんすう",
    "text": "どんなデータからでも、一定の長さの「要約値（ハッシュ値）」を作る仕組み。パスワードの保管や、データが書き換えられていないかの確認に使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ハッシュ関数",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0065",
    "term": "ハードウェア",
    "reading": null,
    "text": "コンピュータの物理的な機械や部品のこと。形のないプログラムである「ソフトウェア」と対になる言葉。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ハードウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0066",
    "term": "バグ",
    "reading": null,
    "text": "プログラムの誤りや欠陥のこと。英語で「虫」という意味で、動かない・間違った動きをする原因になる。見つけて直す作業をデバッグという。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/バグ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0067",
    "term": "パケット",
    "reading": null,
    "text": "通信データを小分けにした「小包」の単位。データをパケットに分けて送ることで、1本の回線を大勢で分け合ったり、壊れた分だけ送り直したりできる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/パケット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0068",
    "term": "ビット",
    "reading": null,
    "text": "情報の最も基本的な単位。0か1かの二者択一を表す「2進数の1桁」のことで、コンピュータのあらゆるデータはビットの集まりでできている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ビット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0069",
    "term": "ファイルシステム",
    "reading": null,
    "text": "OSが、保存装置の中のデータを「ファイル」として整理・管理する仕組み。フォルダで分類して探せるのは、この仕組みのおかげ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ファイルシステム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0070",
    "term": "プログラミング言語",
    "reading": "プログラミングげんご",
    "text": "コンピュータに命令を伝えるために作られた、人工の言語。PythonやJavaScriptなど種類が多く、得意分野もそれぞれ違う。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プログラミング言語",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0071",
    "term": "プロセッサ",
    "reading": null,
    "text": "データを手順に沿って計算・加工する装置や仕組みの総称。パソコンの頭脳にあたるCPUも、プロセッサの一種。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プロセッサ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0072",
    "term": "仮想メモリ",
    "reading": "かそうきおく",
    "text": "本物のメモリが足りないとき、保存装置の一部を「メモリのふり」をさせて使う技術。たくさんのアプリを同時に開いても動き続けられる工夫のひとつ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/仮想記憶",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0073",
    "term": "光ファイバー",
    "reading": "ひかりファイバー",
    "text": "光の信号でデータを伝える、髪の毛ほど細いガラスの線。電気のケーブルより速く、遠くまで届くため、高速インターネットの土台になっている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/光ファイバー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0074",
    "term": "入出力",
    "reading": "にゅうしゅつりょく",
    "text": "コンピュータへのデータの出入り全般のこと。キーボードで入れるのが「入力」、画面に表示するのが「出力」。まとめてI/Oとも呼ばれる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/入出力",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0075",
    "term": "入力機器",
    "reading": "にゅうりょくきき",
    "text": "コンピュータにデータや指示を与えるための機器。キーボードやマウス、カメラやマイクなどがあたる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/入力機器",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0076",
    "term": "公開鍵暗号",
    "reading": "こうかいかぎあんごう",
    "text": "暗号化する鍵と、元に戻す鍵を別々に分けた暗号方式。受け渡す鍵を公開できるので、安全に秘密のやり取りを始められる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/公開鍵暗号",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0077",
    "term": "半導体",
    "reading": "はんどうたい",
    "text": "電気を通す金属と通さないゴムの中間の性質を持つ物質。電気の流れを細かく操れるため、コンピュータの部品（チップ）の材料になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/半導体",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0078",
    "term": "文字コード",
    "reading": "もじコード",
    "text": "文字ひとつひとつに番号を割り当てて表すルール。コンピュータは文字を番号として扱うため、この対応表が世界共通の約束になっている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/文字コード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0079",
    "term": "暗号",
    "reading": "あんごう",
    "text": "第三者が見ても読めないように、情報を変換する技術。通信の中身を守るだけでなく、保存したデータを守るのにも使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/暗号",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0080",
    "term": "検索エンジン",
    "reading": "けんさくエンジン",
    "text": "インターネット上の膨大なページの中から、知りたい情報を探し出す仕組み。あらかじめページを集めて整理しておくことで、一瞬で探せる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/検索エンジン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0081",
    "term": "自由ソフトウェア",
    "reading": "じゆうソフトウェア",
    "text": "使う・調べる・改良する・配る、といった自由が利用者に認められたソフトウェア。「無料」という意味ではなく「自由」がポイント。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/自由ソフトウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0082",
    "term": "リレーショナルデータベース",
    "reading": null,
    "text": "データを表（テーブル）の形で管理し、表同士を関連付けて使うデータベース。会員と注文のように、つながりのあるデータの管理が得意。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/関係データベース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0083",
    "term": "集積回路",
    "reading": "しゅうせきかいろ",
    "text": "小さな半導体のチップの上に、膨大な数の電子回路を詰め込んだ部品。ICとも呼ばれ、コンピュータの頭脳（CPU）もこの一種。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/集積回路",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0084",
    "term": "電子メール",
    "reading": "でんしメール",
    "text": "ネットワークを使って文章やファイルを送り合う仕組み。郵便の手紙のように、相手が今いなくても届けておけるのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子メール",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0085",
    "term": "電子署名",
    "reading": "でんししょめい",
    "text": "電子文書における、紙のサインや印鑑にあたる仕組み。「確かに本人が作った」「書き換えられていない」ことを証明するのに使う。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子署名",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0086",
    "term": "3Dプリンター",
    "reading": null,
    "text": "3次元の設計データをもとに、材料を少しずつ重ねて実際の立体物を作り出す機械。試作品作りから医療まで、用途が広がっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/3Dプリンター",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0087",
    "term": "Docker",
    "reading": null,
    "text": "アプリとその実行環境を「コンテナ」という箱にひとまとめにして、どのパソコンでも同じように動かせるようにする技術。開発の現場で広く使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Docker",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0088",
    "term": "HTML",
    "reading": null,
    "text": "ウェブページの構造を記述するための言語。見出しや段落、リンクなどを指定する「設計図」で、プログラミング言語ではない。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/HTML",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0089",
    "term": "JSON",
    "reading": null,
    "text": "データを文字で表すための軽い書式。「名前：値」の組み合わせで表すのが特徴で、ウェブ上のデータのやり取りによく使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/JSON",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0090",
    "term": "JavaScript",
    "reading": null,
    "text": "ウェブページに動きをつけるためのプログラミング言語。ボタンを押したときの反応など、ブラウザ上での動作を担当する、Webの中核技術のひとつ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/JavaScript",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0091",
    "term": "Kubernetes",
    "reading": null,
    "text": "たくさんのコンテナ（アプリの実行環境の箱）をまとめて管理し、自動で配置や復旧を行う仕組み。大規模なサービスの裏側で使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Kubernetes",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0092",
    "term": "QRコード",
    "reading": null,
    "text": "白黒の四角い模様で情報を表す二次元コード。読み取りが速いことが名前（Quick Response）の由来で、決済や案内など世界中で使われている。日本の企業が開発した。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/QRコード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0093",
    "term": "アジャイル開発",
    "reading": null,
    "text": "設計・実装・公開を短い期間で繰り返し、利用者の反応を見ながら少しずつ育てるソフトウェアの開発方法。変化に適応しやすいのが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アジャイルソフトウェア開発",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0094",
    "term": "ウェアラブルコンピュータ",
    "reading": null,
    "text": "腕時計や眼鏡のように、身につけて使うコンピュータ。心拍数や歩数を測るスマートウォッチが身近な例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ウェアラブルコンピュータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0095",
    "term": "コンピュータビジョン",
    "reading": null,
    "text": "コンピュータが画像や動画の内容を理解できるようにする研究分野。顔の検出や、工場での不良品チェックなどに応用されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/コンピュータビジョン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0096",
    "term": "サブスクリプション",
    "reading": null,
    "text": "月ごと・年ごとに料金を払って、サービスやコンテンツを利用し続ける仕組み。動画や音楽の定額サービスが代表例で、「サブスク」と略される。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サブスクリプション",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0097",
    "term": "ストリーミング",
    "reading": null,
    "text": "動画や音楽を、全部ダウンロードし終える前に再生し始める方式。待ち時間が少なく、生配信（ライブ）も可能になる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ストリーミング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0098",
    "term": "スマートフォン",
    "reading": null,
    "text": "パソコンのような機能を持たせた携帯電話の総称。「スマホ」と略され、アプリを追加して様々な用途に使えるのが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スマートフォン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0099",
    "term": "スマートホーム",
    "reading": null,
    "text": "照明やエアコン、鍵などの家電・設備をネットにつなぎ、スマホや音声で操作できるようにした住宅。IoTやAIの技術が使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スマートホーム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0100",
    "term": "スマートコントラクト",
    "reading": null,
    "text": "条件が満たされたら自動で実行される、プログラム化された契約。ブロックチェーン上で動き、仲介者なしで取引を成立させられる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スマート・コントラクト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0101",
    "term": "スーパーコンピュータ",
    "reading": null,
    "text": "科学技術の計算のために作られた、桁違いに高速なコンピュータ。天気予報や宇宙のシミュレーションなど、巨大な計算に使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スーパーコンピュータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0102",
    "term": "ソーシャルメディア",
    "reading": null,
    "text": "利用者同士が情報や動画などを共有し合う、ネット上のサービスの総称。一方的な発信ではなく、双方向のやり取りが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソーシャルメディア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0103",
    "term": "テレワーク",
    "reading": null,
    "text": "情報通信技術を使って、会社から離れた場所で柔軟に働く勤務形態。在宅勤務もその一種で、「tele（離れた）＋work（働く）」の造語。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/テレワーク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0104",
    "term": "デジタルトランスフォーメーション（DX）",
    "reading": null,
    "text": "デジタル技術を使って、仕事のやり方やサービスそのものを変革すること。単なる電子化ではなく、仕組みごと作り替える点がポイント。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デジタルトランスフォーメーション",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0105",
    "term": "人工知能",
    "reading": "じんこうちのう",
    "text": "人間の知的なふるまいをコンピュータで実現しようとする技術や研究分野の総称。AIとも呼ばれ、言葉の理解や判断などをコンピュータに行わせることを目指す。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/人工知能",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0106",
    "term": "生成AI",
    "reading": "せいせいエーアイ",
    "text": "文章や画像などを新たに作り出す人工知能。指示（プロンプト）を入力すると、それに応じた文章や絵を生成する。ChatGPTや画像生成サービスが代表例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/生成AI",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0107",
    "term": "大規模言語モデル",
    "reading": "だいきぼげんごモデル",
    "text": "膨大な文章を学習して、言葉の続きや返答を生成できるAIモデル。LLMとも呼ばれ、チャットボットの「頭脳」として使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/大規模言語モデル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0108",
    "term": "自然言語処理",
    "reading": "しぜんげんごしょり",
    "text": "人間が日常使う言葉（自然言語）を、コンピュータに処理させる技術の総称。翻訳、検索、文章の要約などに応用されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/自然言語処理",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0109",
    "term": "音声認識",
    "reading": "おんせいにんしき",
    "text": "人の声をコンピュータが聞き取り、文字などに変換する技術。スマホの音声入力や、話しかける家電などに使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/音声認識",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0110",
    "term": "ニューラルネットワーク",
    "reading": null,
    "text": "脳の神経細胞のつながりをまねた計算の仕組み。小さな単位が信号を送り合うことで、画像の判別など複雑な仕事ができるようになる。AIの土台の技術。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ニューラルネットワーク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0111",
    "term": "強化学習",
    "reading": "きょうかがくしゅう",
    "text": "試行錯誤を通じて「うまくいく行動」を学ぶ機械学習の方法。ゲームで高得点を目指すAIや、ロボットの動きの学習などに使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/強化学習",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0112",
    "term": "ビッグデータ",
    "reading": null,
    "text": "普通の方法では扱いきれないほど大量で複雑なデータの集まり、またはそれを集めて分析する技術や仕組みのこと。交通や医療、防犯などに応用されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ビッグデータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0113",
    "term": "メタバース",
    "reading": null,
    "text": "コンピュータの中に作られた3次元の仮想空間や、そのサービスのこと。自分の分身（アバター）で動き回り、人と交流したり買い物をしたりできる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/メタバース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0114",
    "term": "自動運転車",
    "reading": "じどううんてんしゃ",
    "text": "人間が運転しなくても、機械が周囲を見て判断し、自動で走る車。カメラやセンサーで状況を把握し、ハンドルやブレーキを操作する。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/自動運転車",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wiki-0115",
    "term": "電子書籍",
    "reading": "でんししょせき",
    "text": "紙ではなく、データとして記録され画面で読む本や雑誌。スマホやタブレット、専用の読書端末で読む。在庫や印刷が不要なのが利点。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子書籍",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wn-0005",
    "term": "ハードディスク",
    "reading": null,
    "text": "コンピュータのデータを保存する装置で、磁気で記録する円盤（ディスク）を内蔵している。HDDとも呼ばれ、大容量の保存が得意。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0006",
    "term": "光ディスク",
    "reading": "ひかりディスク",
    "text": "CDやDVD、ブルーレイなどの総称。表面にレーザー光を当てて、刻まれた小さな凹凸からデータを読み取る仕組みの記録メディア。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0007",
    "term": "磁気ディスク",
    "reading": "じきディスク",
    "text": "磁石の性質を利用してデータを記録する円盤状の記憶装置。ハードディスクの中身がこれにあたる。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0008",
    "term": "バーコード",
    "reading": null,
    "text": "太さの違う縦線の組み合わせで、商品などの情報を表すコード。レジで読み取り機をかざすと、価格や商品情報が一瞬で分かる。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0009",
    "term": "アイコン",
    "reading": null,
    "text": "アプリやファイル、操作の内容を表す小さな絵（シンボル）のこと。文字を読まなくても、見た目で意味が伝わるように工夫されている。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0010",
    "term": "DVD",
    "reading": null,
    "text": "映画などの映像やデータを記録する光ディスクの一種。CDよりたくさんのデータを保存できる。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0011",
    "term": "ポータブルコンピュータ",
    "reading": null,
    "text": "持ち運びできるように作られたパソコンのこと。今のノートパソコンの仲間で、場所を選ばず作業できるのが特徴。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0012",
    "term": "ソフトウェア",
    "reading": null,
    "text": "コンピュータを動かすプログラムや、その手順・ルール、関連する文書の総称。形のある機械（ハードウェア）と対になる言葉。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0013",
    "term": "ダウンロード",
    "reading": null,
    "text": "ネットワークを通じて、他のコンピュータにあるファイルやプログラムを自分の機器に受け取ること。逆に送ることはアップロードという。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0014",
    "term": "キーボード",
    "reading": null,
    "text": "文字や記号のキーが並んだ、コンピュータへの入力装置。キーを押して文字を打ち込むのに使う。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "wn-0015",
    "term": "マウス",
    "reading": null,
    "text": "手で動かして、画面上のカーソル（矢印）の位置を操る入力装置。クリックやドラッグなどの操作もこれで行う。",
    "category": "基礎",
    "sourceName": "日本語 WordNet",
    "sourceUrl": "https://bond-lab.github.io/wnja/jpn/index.html",
    "license": "Japanese WordNet license (BSD-like)"
  },
  {
    "id": "owasp-a02",
    "term": "セキュリティ設定の不備",
    "reading": null,
    "text": "初期設定のまま使ったり、不要な機能を有効にしたままにしたりするなど、設定の甘さが招く欠陥。「買ったままの設定」が危険なこともある。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A02_2025-Security_Misconfiguration/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a03",
    "term": "ソフトウェアサプライチェーンの不備",
    "reading": null,
    "text": "アプリが組み込んでいる外部の部品（ライブラリなど）の弱点を突かれる問題。自分のプログラムが無事でも、部品経由で被害を受けることがある。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A03_2025-Software_Supply_Chain_Failures/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a06",
    "term": "安全性を欠いた設計",
    "reading": null,
    "text": "プログラムの書き方ではなく、設計そのものに安全上の考えが欠けている問題。作る前の段階で「どう攻撃されるか」を考えておくことが大切。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A06_2025-Insecure_Design/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a08",
    "term": "ソフトウェアまたはデータの完全性の不備",
    "reading": null,
    "text": "更新プログラムやデータが「途中で書き換えられていないか」を確かめないまま取り込む欠陥。偽の更新を配られてしまう被害につながる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A08_2025-Software_or_Data_Integrity_Failures/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a09",
    "term": "セキュリティログとアラートの不備",
    "reading": null,
    "text": "攻撃の記録（ログ）を取っていなかったり、異常に気づく仕組みがなかったりする欠陥。侵入されても誰も気づかず、被害が長引く原因になる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A09_2025-Security_Logging_and_Alerting_Failures/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-a10",
    "term": "例外的な状況への不適切な対応",
    "reading": null,
    "text": "エラーや想定外の入力など「いつもと違う状況」への備えが足りない欠陥。おかしな動きが情報漏れや不正操作の入り口になることがある。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10:2025",
    "sourceUrl": "https://top10.owasp.org/2025/ja/A10_2025-Mishandling_of_Exceptional_Conditions/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm02",
    "term": "機密情報の漏洩",
    "reading": "きみつじょうほうのろうえい",
    "text": "AIが、学習データや会話に含まれていた秘密の情報や個人情報を、答えの中に出してしまう問題。本人にそのつもりがなくても起こりうる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm03",
    "term": "サプライチェーン（AI）",
    "reading": null,
    "text": "AIモデルや学習データ、外部の部品など、AIを成り立たせる「調達経路」に潜むリスク。出どころの怪しいモデルを使うと思わぬ弱点を抱え込む。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm032025-supply-chain/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm04",
    "term": "データとモデルの汚染",
    "reading": null,
    "text": "AIの学習データに細工をして、判断をゆがめたり裏口（バックドア）を仕込んだりする攻撃。学ぶ材料そのものが狙われるのが特徴。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm05",
    "term": "不適切な出力処理",
    "reading": null,
    "text": "AIの答えをそのままプログラムや画面に流し込み、悪意ある内容が実行されてしまう問題。AIの出力を「安全な文章」と信じ切ることが原因。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm06",
    "term": "過剰な代理行為",
    "reading": "かじょうなだいりこうい",
    "text": "AIに任せる権限が大きすぎて、誤った判断のまま重要な操作（送信や削除など）まで実行してしまう問題。任せ方の設計が問われる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm07",
    "term": "システムプロンプトの漏洩",
    "reading": null,
    "text": "AIに裏側で与えられている指示文（システムプロンプト）が、利用者への答えに漏れてしまう問題。内部のルールや秘密が知られる原因になる。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm08",
    "term": "ベクトルと埋め込みの弱点",
    "reading": null,
    "text": "AIが文章の意味を数値化して検索する仕組み（埋め込み）の弱点を突く問題。関係ないはずの情報が検索に混ざったり、漏れたりすることがある。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "owasp-llm10",
    "term": "無制限の消費",
    "reading": "むせいげんのしょうひ",
    "text": "AIに大量のリクエストを送りつけて、計算資源や費用を食いつぶす攻撃。サービスを止めたり、高額な利用料を発生させたりする被害がある。",
    "category": "セキュリティ",
    "sourceName": "OWASP Top 10 for LLM Applications 2025",
    "sourceUrl": "https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0001",
    "term": "TCP/IP",
    "reading": null,
    "text": "インターネットで使われる通信の約束事の中心。データを小さく分けて送るTCPと、宛先を指定するIPを組み合わせた仕組みで、世界中の機器が通信できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インターネット・プロトコル・スイート",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0002",
    "term": "IPアドレス",
    "reading": null,
    "text": "ネットワーク上の機器につける住所のような番号。データはこの番号を目印に届けられる。家庭内用とインターネット用で別の番号が割り当てられることも多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/IPアドレス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0003",
    "term": "IPv6",
    "reading": null,
    "text": "IPアドレスの新しい規格。従来のIPv4は約43億個で枯渇が心配されたが、IPv6ではほぼ無限に近い個数を使えるため、機器の増加に対応できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/IPv6",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0004",
    "term": "DHCP",
    "reading": null,
    "text": "パソコンやスマホをネットワークにつなぐと、IPアドレスなどの設定を自動で割り当ててくれる仕組み。手作業で設定しなくても通信を始められる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DHCP",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0005",
    "term": "NAT（ネットワークアドレス変換）",
    "reading": null,
    "text": "家庭や社内の機器が使うプライベートなIPアドレスと、インターネット用のアドレスを変換する技術。1つの回線を複数の機器で共有できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ネットワークアドレス変換",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0006",
    "term": "ポート番号",
    "reading": "ポートばんごう",
    "text": "1台のコンピュータの中で、どのアプリ宛ての通信かを区別する番号。ウェブは80番や443番など、サービスごとに決まった番号が使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ポート_(コンピュータネットワーク)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0007",
    "term": "プロトコル",
    "reading": null,
    "text": "コンピュータ同士が通信するときの手順や言葉の約束事。送り方やデータの形をそろえることで、違うメーカーの機器でもやり取りできる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プロトコル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0008",
    "term": "帯域幅",
    "reading": "たいいきはば",
    "text": "通信回線が一度に運べるデータ量の目安。広いほど速く大量に送れる。道路の車線数に例えられ、動画視聴やダウンロードの快適さに影響する。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/帯域幅",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0009",
    "term": "レイテンシ",
    "reading": null,
    "text": "データを送ってから反応が返るまでの遅れの時間。回線速度が速くてもレイテンシが大きいと、オンラインゲームや通話で遅れを感じやすい。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/レイテンシ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0010",
    "term": "5G（第5世代移動通信システム）",
    "reading": null,
    "text": "4Gの次世代の携帯通信規格。高速なだけでなく、遅れが小さく、多数の機器を同時につなげるのが特徴。スマホや工場、自動運転などでの利用が広がる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/第5世代移動通信システム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0011",
    "term": "ローミング",
    "reading": null,
    "text": "契約している携帯会社のエリア外でも、提携する他の会社の回線を借りて通信できる仕組み。海外旅行で現地の回線につながるのはこのため。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ローミング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0012",
    "term": "テザリング",
    "reading": null,
    "text": "スマホのモバイル回線を中継して、パソコンやタブレットをインターネットにつなぐ機能。外出先でWi-Fiがない場所でもネットが使える。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/テザリング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0013",
    "term": "LAN（ローカルエリアネットワーク）",
    "reading": null,
    "text": "家やオフィスなど、限られた範囲の中だけでつながるネットワーク。パソコンやプリンタを同じLANに入れると、互いにデータをやり取りできる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Local_area_network",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0014",
    "term": "WAN（広域ネットワーク）",
    "reading": null,
    "text": "都市や国をまたぐような広い範囲のネットワーク。離れた場所のLAN同士をつなぐ役割を持ち、インターネットも最大のWANとみなされる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Wide_Area_Network",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0015",
    "term": "スイッチングハブ",
    "reading": null,
    "text": "LANの中で、データの宛先を見て必要な機器にだけ送り分ける装置。関係ない機器にまで送らないため、無駄な通信が減って効率が上がる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スイッチングハブ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0016",
    "term": "FTTH",
    "reading": null,
    "text": "光ファイバーを自宅まで直接引き込むインターネット回線の方式。高速で安定した通信ができるため、日本の家庭向け回線の主流になっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/FTTH",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0017",
    "term": "海底ケーブル",
    "reading": "かいていケーブル",
    "text": "大陸と大陸の間を海の底で結ぶ通信ケーブル。国際的なインターネット通信のほとんどは衛星ではなく、この海底ケーブルを通って運ばれている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/海底ケーブル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0018",
    "term": "データセンター",
    "reading": null,
    "text": "サーバや通信機器を大量に集めて運用する専用施設。停電に備えた電源や冷却、厳重なセキュリティを備え、ネットサービスの裏側を支える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データセンター",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0019",
    "term": "CDN（コンテンツデリバリネットワーク）",
    "reading": null,
    "text": "世界各地に置いた中継サーバから、利用者に近い場所でウェブの内容を届ける仕組み。人気サイトでも表示が速くなり、アクセス集中に強くなる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/コンテンツデリバリネットワーク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0020",
    "term": "負荷分散（ロードバランシング）",
    "reading": "ふかぶんさん",
    "text": "アクセスを複数のサーバに振り分けて、1台に負担が集中しないようにする技術。混雑してもサービスが止まりにくく、故障時の切り替えにも役立つ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サーバロードバランス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0021",
    "term": "プロキシ",
    "reading": null,
    "text": "利用者の代わりにウェブサイトへアクセスする中継サーバ。キャッシュで表示を速くしたり、社内からのアクセスを管理したりする目的で使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プロキシ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0022",
    "term": "FTP",
    "reading": null,
    "text": "サーバとパソコンの間でファイルを送受信するための古くからある通信規約。ウェブサイトのファイルをサーバへアップロードする際などに使われた。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/File_Transfer_Protocol",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0023",
    "term": "SSH",
    "reading": null,
    "text": "離れた場所のコンピュータを安全に遠隔操作するための通信規約。やり取りは暗号化されるため、サーバ管理の現場で広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Secure_Shell",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0024",
    "term": "SMTP",
    "reading": null,
    "text": "電子メールを送るときに使われる通信規約。書いたメールはまずSMTPで相手のメールサーバまで運ばれ、そこから受信者の元へ届く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/SMTP",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0025",
    "term": "IMAP",
    "reading": null,
    "text": "メールをサーバに置いたまま読むための通信規約。スマホとパソコンの両方から同じ受信箱を見られ、既読状態もそろうのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Internet_Message_Access_Protocol",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0026",
    "term": "VoIP",
    "reading": null,
    "text": "音声をデータに変えてインターネット回線で送る通話技術。IP電話やネット会議の声はこの仕組みで届けられ、通話料を抑えやすい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/VoIP",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0027",
    "term": "NFC（近距離無線通信）",
    "reading": null,
    "text": "かざすだけで通信できる近距離無線の規格。交通系ICカードやスマホのタッチ決済はこの技術を使っており、数センチの距離でのみやり取りする。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/近距離無線通信",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0028",
    "term": "RFID",
    "reading": null,
    "text": "電波を使ってICタグの情報を非接触で読み取る技術。商品管理や在庫の確認、入退室の管理など、バーコードより手早く識別したい場面で使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/RFID",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0029",
    "term": "SIMカード",
    "reading": null,
    "text": "スマホに入れる小さなICカードで、契約者情報や通信に必要な鍵が記録されている。差し替えることで、別の端末でも同じ回線を使える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/SIMカード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0030",
    "term": "モデム",
    "reading": null,
    "text": "デジタル信号とアナログ信号を相互に変換する装置。電話回線などでコンピュータが通信するために使われ、名前は変調と復調を組み合わせた言葉。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/モデム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0031",
    "term": "インターネットサービスプロバイダ（ISP）",
    "reading": null,
    "text": "自宅や会社をインターネットにつなぐ接続サービスを提供する事業者。回線の契約先として選び、メールなどのサービスもあわせて提供する。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インターネットサービスプロバイダ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0032",
    "term": "NoSQL",
    "reading": null,
    "text": "表形式のリレーショナルデータベースとは違う仕組みのデータベースの総称。形の決まっていない大量データでも柔軟に保存でき、拡大しやすい。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/NoSQL",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0033",
    "term": "データウェアハウス",
    "reading": null,
    "text": "社内のいろいろなシステムから集めたデータを、時系列でまとめて蓄積する保管庫。日々の業務ではなく、経営判断などの分析に使うために用意される。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データウェアハウス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0034",
    "term": "データマイニング",
    "reading": null,
    "text": "大量のデータの中から、統計やAIの手法で人には見つけにくい傾向や法則を掘り出す技術。購買履歴から商品の組み合わせを見つけるなどに使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データマイニング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0035",
    "term": "データレイク",
    "reading": null,
    "text": "表形式のデータも文章や画像も、加工せず生のまま一か所にためておく保管の考え方。あとから分析やAI学習に使うために、まず集めておく場所。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データレイク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0036",
    "term": "トランザクション",
    "reading": null,
    "text": "分けてはいけない一連の処理をひとまとめにした単位。送金のように途中で止まると困る処理は、全部成功するか全部なかったことにする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/トランザクション",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0037",
    "term": "ACID特性",
    "reading": null,
    "text": "信頼できるデータベース処理に求められる4つの性質の頭文字。不可分性・一貫性・独立性・耐久性をそろえることで、処理の途中でデータが壊れない。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ACID_(コンピュータ科学)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0038",
    "term": "データベース正規化",
    "reading": "データベースせいきか",
    "text": "データの重複や矛盾が起きないよう、表を整理して分ける設計方法。同じ情報を一か所にまとめると、更新漏れによる食い違いを防げる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/関係の正規化",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0039",
    "term": "主キー",
    "reading": "しゅキー",
    "text": "表の中で1行を特定するための列（または列の組）。会員番号のように重複せず空にもならない値が使われ、データを取り出す目印になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/主キー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0040",
    "term": "インデックス（データベース）",
    "reading": null,
    "text": "データベースの検索を速くするための索引。本の索引と同じで、全部の行を調べなくても目的のデータをすぐに見つけられるようになる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インデックス_(データベース)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0041",
    "term": "メタデータ",
    "reading": null,
    "text": "データそのものではなく、データを説明するデータ。写真の撮影日時や場所、本の題名や著者のように、探したり管理したりする手がかりになる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/メタデータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0042",
    "term": "CSV",
    "reading": null,
    "text": "項目をカンマで区切って並べただけのシンプルなデータ形式。表計算ソフトやいろいろなアプリの間でデータを渡すときによく使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Comma-Separated_Values",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0043",
    "term": "XML",
    "reading": null,
    "text": "タグでデータに意味や構造を持たせる記述形式。異なるシステム同士でデータを交換するために使われ、設定ファイルや文書の保存にも用いられる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/XML",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0044",
    "term": "バックアップ",
    "reading": null,
    "text": "データやシステムの状態を複製して保管しておくこと。故障や誤操作、ウイルス被害があっても、複製から元の状態に戻せるようにする備え。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/バックアップ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0045",
    "term": "オープンデータ",
    "reading": null,
    "text": "誰でも自由に使ってよい形で公開されたデータ。自治体の統計や交通情報などが公開され、新しいサービスや研究に活用されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/オープンデータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0046",
    "term": "データ可視化",
    "reading": "データかしか",
    "text": "数字の集まりをグラフや図に変えて、傾向を目で読み取れるようにすること。大量のデータでも、比べたり変化に気づいたりしやすくなる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データ可視化",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0047",
    "term": "表計算ソフト",
    "reading": "ひょうけいさんソフト",
    "text": "縦横のマス目に数値や文字を入れ、自動で集計や計算を行うソフト。家計簿から業務の分析まで幅広く使われ、Excelが代表例。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/表計算ソフト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0048",
    "term": "データサイエンス",
    "reading": null,
    "text": "統計や情報科学の手法を組み合わせて、データから役に立つ知見を引き出す学問分野。ビジネスや研究で、データに基づく判断を支える。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/データサイエンス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0049",
    "term": "オンラインストレージ",
    "reading": null,
    "text": "インターネット上のサーバにファイルを預けるサービス。どの端末からも同じファイルを開け、他の人と共有することもできる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/オンラインストレージ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0050",
    "term": "RAID",
    "reading": null,
    "text": "複数のハードディスクを組み合わせて1台のように使う技術。同じデータを分散して書くことで、1台壊れてもデータを失いにくくする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/RAID",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0051",
    "term": "スレッド（コンピュータ）",
    "reading": null,
    "text": "プログラムの実行の流れの単位。1つのアプリの中で複数のスレッドを動かすと、画面の応答を止めずに裏で重い処理を進められる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スレッド_(コンピュータ)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0052",
    "term": "マルチタスク",
    "reading": null,
    "text": "複数のアプリや処理を短い時間で切り替えながら実行する仕組み。実際は交代で動いていても、人には同時に動いているように見える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/マルチタスク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0053",
    "term": "デッドロック",
    "reading": null,
    "text": "複数の処理が互いに相手の終了を待ち続け、どれも進めなくなる状態。共有する資源の取り合いで起こり、システムが止まったように見える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デッドロック",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0054",
    "term": "割り込み（コンピュータ）",
    "reading": "わりこみ",
    "text": "周辺機器などからの要求に応じて、CPUが実行中の処理を一時中断して優先的に対応する仕組み。キーボード入力や通信の受信で使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/割り込み_(コンピュータ)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0055",
    "term": "デバイスドライバ",
    "reading": null,
    "text": "OSがプリンタやディスプレイなどの機器を操作するための仲介ソフト。ドライバがあることで、アプリは機器ごとの細かい違いを意識せずに済む。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デバイスドライバ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0056",
    "term": "ファームウェア",
    "reading": null,
    "text": "電子機器に組み込まれ、ハードウェアを制御する基本ソフト。電源を切っても消えないメモリに書き込まれ、家電や周辺機器の中で動いている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ファームウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0057",
    "term": "BIOS",
    "reading": null,
    "text": "パソコンの電源を入れた直後に動く基本プログラム。ハードウェアを初期化し、OSを読み込む役割を持ち、長く使われたがUEFIへの移行が進む。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Basic_Input/Output_System",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0058",
    "term": "UEFI",
    "reading": null,
    "text": "BIOSに代わる、OS起動前の基本ソフトの新しい規格。大容量ディスクへの対応や高速な起動、セキュリティ機能の強化が特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Unified_Extensible_Firmware_Interface",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0059",
    "term": "ブート",
    "reading": null,
    "text": "コンピュータの電源を入れてから、OSが読み込まれて使える状態になるまでの一連の流れ。日本語では「起動」とも呼ばれる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ブート",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0060",
    "term": "仮想化",
    "reading": "かそうか",
    "text": "1台のコンピュータの資源を論理的に分け、複数の独立した環境として使う技術。サーバの集約や、テスト用の環境づくりに広く使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/仮想化",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0061",
    "term": "仮想マシン",
    "reading": null,
    "text": "ソフトウェアで作られた、実物のないコンピュータ。1台のパソコンの中でも別のOSを動かせ、物理的な機械とほぼ同じように扱える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/仮想マシン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0062",
    "term": "エミュレータ",
    "reading": null,
    "text": "ある機器やコンピュータの動作を、別のコンピュータ上で真似して再現するソフト。昔のゲーム機のソフトをパソコンで動かす用途が有名。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/エミュレータ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0063",
    "term": "コンパイラ",
    "reading": null,
    "text": "人間が書いたプログラムを、コンピュータが実行できる形に一括で変換するソフト。変換後のプログラムは高速に動くのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/コンパイラ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0064",
    "term": "インタプリタ",
    "reading": null,
    "text": "プログラムを1行ずつ読み取りながら、その場で実行していくソフト。コンパイラと違い事前の変換が不要で、試しながら開発しやすい。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インタプリタ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0065",
    "term": "アセンブリ言語",
    "reading": null,
    "text": "CPUの命令を、人間が読める短い記号で書けるようにした言語。機械語とほぼ一対一に対応し、ハードウェアに近い細かい制御ができる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アセンブリ言語",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0066",
    "term": "機械語",
    "reading": "きかいご",
    "text": "CPUが直接理解して実行できる命令の言葉。0と1の並びで表され、人間が書く高水準言語は最終的にこの形に変換されて動く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/機械語",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0067",
    "term": "API",
    "reading": null,
    "text": "ソフト同士が機能を呼び出し合うための接続口の約束。天気予報のデータを自分のアプリに取り込むように、他者の機能を安全に借りられる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アプリケーションプログラミングインタフェース",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0068",
    "term": "SDK（ソフトウェア開発キット）",
    "reading": null,
    "text": "特定のプラットフォーム向けのアプリを作るために、開発道具やライブラリ、資料をひとまとめにしたセット。開発を始める近道になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソフトウェア開発キット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0069",
    "term": "ソフトウェアフレームワーク",
    "reading": null,
    "text": "アプリ開発でよく使う基本機能や土台をあらかじめ用意した枠組み。土台に乗ることで、開発者はアプリ固有の部分に集中できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソフトウェアフレームワーク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0070",
    "term": "ミドルウェア",
    "reading": null,
    "text": "OSとアプリの間に位置するソフトの総称。データベース管理など、多くのアプリで共通に必要となる機能を受け持つ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ミドルウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0071",
    "term": "ソフトウェアライセンス",
    "reading": null,
    "text": "ソフトを使う人が守るべき条件を定めた許諾のこと。インストール時に同意を求められ、複製や改変の可否などが書かれている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソフトウェアライセンス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0072",
    "term": "コピーレフト",
    "reading": null,
    "text": "著作権を保ちながら、改変した作品も含めて誰もが自由に使えるべきだという考え方。フリーソフトの広がりを支えた仕組みの一つ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/コピーレフト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0073",
    "term": "SaaS",
    "reading": null,
    "text": "ソフトを買って入れるのではなく、ネット経由でサービスとして使う形。メールや表計算などがこの形で提供され、更新も自動で行われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Software_as_a_Service",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0074",
    "term": "IaaS",
    "reading": null,
    "text": "サーバやネットワークなどの基盤そのものを、ネット経由で借りるクラウドの提供形態。借りた基盤の上に自分のシステムを自由に構築できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Infrastructure_as_a_service",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0075",
    "term": "PaaS",
    "reading": null,
    "text": "アプリを動かすための土台（OSや実行環境まで）をネット経由で借りるクラウドの提供形態。開発者はアプリ本体の開発に集中できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Platform_as_a_service",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0076",
    "term": "マイクロサービス",
    "reading": null,
    "text": "大きなアプリを、機能ごとに小さな独立したサービスへ分けて組み合わせる設計手法。部分ごとの開発や更新がしやすくなる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/マイクロサービス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0077",
    "term": "レガシーシステム",
    "reading": null,
    "text": "古くなった技術で作られ、長く使われ続けているシステムのこと。止めるわけにもいかず、維持費や人材不足が問題になりやすい。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/レガシーシステム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0078",
    "term": "スケーラビリティ",
    "reading": null,
    "text": "利用者や処理量が増えても、資源を足すことで規模を広げられる能力のこと。サービスが成長しても作り直さずに済むかどうかの目安になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スケーラビリティ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0079",
    "term": "バッチ処理",
    "reading": "バッチしょり",
    "text": "データをある程度ためてから、まとめて一括で処理する方式。給与計算や夜間の集計など、即時性が要らない処理に向いている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/バッチ処理",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0080",
    "term": "組み込みシステム",
    "reading": "くみこみシステム",
    "text": "家電や自動車など、機器の中に組み込まれた専用のコンピュータ。決まった機能を確実に動かすことに特化して作られている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/組み込みシステム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0081",
    "term": "デーモン（ソフトウェア）",
    "reading": null,
    "text": "Unix系OSで、表に出ず裏側で動き続けるプログラムのこと。通信の待ち受けや定期実行などを担い、名前の末尾にdが付くものが多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デーモン_(ソフトウェア)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0082",
    "term": "ウェブアプリケーション",
    "reading": null,
    "text": "インストール不要で、ブラウザの中で使うアプリのこと。ネットにつながればどの端末でも同じように使えるのが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ウェブアプリケーション",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0083",
    "term": "ウェブサーバ",
    "reading": null,
    "text": "ブラウザからの要求に応じて、ウェブページや画像を送り返すコンピュータやソフト。サイトの裏側で常に待ち受けている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Webサーバ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0084",
    "term": "クライアントサーバモデル",
    "reading": null,
    "text": "機能を提供するサーバと、それを使う側（クライアント）に役割を分ける仕組み。ウェブやメールなど多くのネットサービスがこの形で動く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/クライアントサーバモデル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0085",
    "term": "シングルページアプリケーション（SPA）",
    "reading": null,
    "text": "ページ全体を読み直さず、必要な部分だけを差し替えて動くウェブアプリの作り方。画面遷移がなめらかで、アプリのような使い心地になる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/シングルページアプリケーション",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0086",
    "term": "プログレッシブウェブアプリ（PWA）",
    "reading": null,
    "text": "ウェブサイトでありながら、スマホアプリのようにホーム画面に追加して使える仕組み。通信が不安定でも動くよう工夫できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プログレッシブウェブアプリ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0087",
    "term": "SEO（検索エンジン最適化）",
    "reading": null,
    "text": "検索結果で自分のサイトが上位に出るよう工夫すること。広告ではなく自然な検索結果での表示順位を上げる取り組みを指す。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/検索エンジン最適化",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0088",
    "term": "電子商取引（eコマース）",
    "reading": "でんししょうとりひき",
    "text": "インターネットなどの電子的な手段で行う商取引の総称。ネット通販が代表例で、企業同士や個人間の売買にも広がっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子商取引",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0089",
    "term": "オンラインバンキング",
    "reading": null,
    "text": "銀行の取引をインターネット経由で行うサービス。残高確認や振込が窓口に行かずに済み、時間や場所を選ばず利用できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インターネットバンキング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0090",
    "term": "電子マネー",
    "reading": "でんしマネー",
    "text": "現金の代わりに電子的な価値で支払う仕組み。交通系ICカードのように、あらかじめ入金した分からタッチで支払う形が広く普及している。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子マネー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0091",
    "term": "キャッシュレス決済",
    "reading": null,
    "text": "硬貨や紙幣を使わず、カードやスマホなどで代金を支払うこと。電子マネーやQRコード決済、クレジットカードなどが含まれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子決済",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0092",
    "term": "動画共有サービス",
    "reading": null,
    "text": "利用者が投稿した動画を、多くの人がネットで見られるサービス。投稿する側と見る側の境目が低く、個人の発信が広く届く場になった。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/動画共有サービス",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0093",
    "term": "ポッドキャスト",
    "reading": null,
    "text": "インターネットで配信される音声番組のこと。好きな番組を登録しておくと、新しい回が自動で届き、移動中にも聞ける。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ポッドキャスト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0094",
    "term": "ブログ",
    "reading": null,
    "text": "日記や意見などをウェブに書きためていくサイトの形。個人が手軽に情報発信できる手段として広まり、名前はウェブとログの合成語。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ブログ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0095",
    "term": "ウィキ",
    "reading": null,
    "text": "大勢の利用者がブラウザから直接ページを書き加え、直し合える仕組みのサイト。Wikipediaが代表例で、共同作業で内容が育っていく。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ウィキ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0096",
    "term": "電子掲示板（BBS）",
    "reading": "でんしけいじばん",
    "text": "ネット上に文章を書き込み、他の人が読んで返事を付けられる仕組み。パソコン通信の時代からある、ネット上の意見交換の原点の一つ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子掲示板",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0097",
    "term": "ビデオ会議",
    "reading": null,
    "text": "離れた場所同士を映像と音声でつないで行う会議。テレワークの広がりで急速に普及し、ブラウザやスマホから参加できるサービスが多い。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ビデオ会議",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0098",
    "term": "TLS",
    "reading": null,
    "text": "インターネット通信を暗号化し、相手の確認と改ざん検出を行う約束事。HTTPSの土台であり、鍵マーク表示の裏で働いている。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Transport_Layer_Security",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0099",
    "term": "公開鍵証明書",
    "reading": "こうかいかぎしょうめいしょ",
    "text": "公開鍵とその持ち主が本物であることを、信頼できる第三者機関が保証する電子的な証明書。安全な通信を始める際の身分証の役割を持つ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/公開鍵証明書",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0100",
    "term": "CAPTCHA",
    "reading": null,
    "text": "歪んだ文字の読み取りなどで、操作しているのが人間かプログラムかを見分けるテスト。自動投稿や不正な登録を防ぐために使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CAPTCHA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0101",
    "term": "シングルサインオン（SSO）",
    "reading": null,
    "text": "一度ログインすれば、複数のサービスを追加のログインなしで使える仕組み。パスワード入力の手間が減り、管理も一か所で済む。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/シングルサインオン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0102",
    "term": "OAuth",
    "reading": null,
    "text": "パスワードを渡さずに、あるサービスの機能やデータへのアクセス許可を別のアプリに与えるための標準的な仕組み。「○○でログイン」の土台。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/OAuth",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0103",
    "term": "セッション（コンピュータ）",
    "reading": null,
    "text": "ログインからログアウトまでのような、つながっている間の一連のやり取りをひとまとめにした単位。ウェブでは買い物かごの維持などに使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/セッション_(コンピュータ)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0104",
    "term": "レコメンダシステム",
    "reading": null,
    "text": "利用者の好みや行動から、興味を持ちそうな商品や作品を予測して勧める仕組み。動画や通販サイトの「おすすめ」を動かしている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/レコメンダシステム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0105",
    "term": "A/Bテスト",
    "reading": null,
    "text": "2つの案を実際の利用者に半分ずつ見せ、反応の良かった方を選ぶ実験手法。ボタンの色や文言など、サイト改善の判断に使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/A/Bテスト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0106",
    "term": "アクセシビリティ",
    "reading": null,
    "text": "障害の有無などにかかわらず、誰もが同じようにサービスを使えること。読み上げ対応や文字の大きさなど、ウェブでも配慮が求められる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アクセシビリティ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0107",
    "term": "ユーザビリティ",
    "reading": null,
    "text": "使いやすさの度合いを表す言葉。目的をどれだけ効率よく、迷わず、満足して達成できるかで測られる、製品評価の基本的な物差し。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ユーザビリティ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0108",
    "term": "ダークパターン",
    "reading": null,
    "text": "利用者をだまして、意図しない登録や購入に誘導するよう仕組まれた画面デザインのこと。解約しにくい導線などが問題視されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ダークパターン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0109",
    "term": "チャット",
    "reading": null,
    "text": "ネット越しに文字でリアルタイムに会話すること。掲示板と違い、その場で言葉が行き来する即時性が特徴で、仕事の連絡にも定着した。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/チャット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0110",
    "term": "DoS攻撃",
    "reading": null,
    "text": "サーバやネットワークに過剰な負荷をかけて、サービスを使えなくする攻撃。多数の機器から一斉に行うものはDDoS攻撃と呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DoS攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0111",
    "term": "迷惑メール（スパム）",
    "reading": null,
    "text": "受け取る側の意向を無視して、無差別に大量送信されるメッセージ。広告や詐欺への誘導が多く、メールだけでなくSNSにも広がっている。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スパム_(メール)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0112",
    "term": "スパイウェア",
    "reading": null,
    "text": "利用者の行動や情報を、本人の知らないうちに集めて外部へ送る悪質なソフト。マルウェアの一種で、気づかないうちに入り込む。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スパイウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0113",
    "term": "アドウェア",
    "reading": null,
    "text": "広告を表示することを目的としたソフト。無料ソフトに紛れて入り、勝手に広告を出したり情報を集めたりする悪質なものもある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アドウェア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0114",
    "term": "キーロガー",
    "reading": null,
    "text": "キーボードの入力を記録する仕組みやソフト。パスワードなどの入力を盗む目的で悪用され、気づかないうちに仕掛けられることがある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/キーロガー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0115",
    "term": "ルートキット",
    "reading": null,
    "text": "侵入者が自分の存在や活動を隠し、支配を続けるために使う道具一式。発見が難しく、長期間気づかれないまま悪用されることがある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ルートキット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0116",
    "term": "中間者攻撃",
    "reading": "ちゅうかんしゃこうげき",
    "text": "通信する2者の間に割り込み、やり取りを盗み見たり書き換えたりする攻撃。本人同士で直接話しているように見せかけるのが特徴。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/中間者攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0117",
    "term": "パスワードクラック",
    "reading": null,
    "text": "パスワードを割り出す手法の総称。候補を片端から試す総当たりなどが使われ、管理者が弱いパスワードの点検に使う場合もある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/パスワードクラック",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0118",
    "term": "ソルト",
    "reading": null,
    "text": "パスワードをハッシュ化するときに混ぜるランダムな値。人ごとに違うソルトを使うと、同じパスワードでも保存される値が変わり、解読されにくくなる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソルト_(暗号)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0119",
    "term": "共通鍵暗号",
    "reading": "きょうつうかぎあんごう",
    "text": "暗号化と復号に同じ鍵を使う暗号方式。処理が速いのが長所で、ファイルの暗号化などに使われる。鍵をどう安全に共有するかが課題になる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/共通鍵暗号",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0120",
    "term": "侵入検知システム（IDS）",
    "reading": "しんにゅうけんちシステム",
    "text": "ネットワークやシステムを監視し、不正侵入の兆候を見つけて管理者に知らせる仕組み。自動で遮断まで行うものはIPSと呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/侵入検知システム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0121",
    "term": "WAF（ウェブアプリケーションファイアウォール）",
    "reading": null,
    "text": "ウェブサイトへの通信内容を検査し、脆弱性を狙う攻撃を入り口で防ぐ仕組み。通常のファイアウォールでは見分けない攻撃を検出できる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Web_Application_Firewall",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0122",
    "term": "サンドボックス（セキュリティ）",
    "reading": null,
    "text": "外部から来たプログラムを、隔離された安全な領域で動かす仕組み。怪しいファイルでも、本体に影響を与えずに動作を確認できる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サンドボックス_(セキュリティ)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0123",
    "term": "ハニーポット",
    "reading": null,
    "text": "攻撃者をおびき寄せるために、わざと狙われやすく置いたおとりのシステム。攻撃の手口を観察し、対策に活かすために使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ハニーポット",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0124",
    "term": "CVE（共通脆弱性識別子）",
    "reading": "きょうつうぜいじゃくせいしきべつし",
    "text": "公開された脆弱性の一つひとつに付けられる共通の番号。世界共通の識別子があることで、ソフトの弱点情報を正確に共有できる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/共通脆弱性識別子",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0125",
    "term": "情報漏洩",
    "reading": "じょうほうろうえい",
    "text": "本来外部に出てはいけない情報が漏れてしまうこと。攻撃だけでなく、誤送信や紛失など人のミスが原因になる場合も多い。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/情報漏洩",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0126",
    "term": "水飲み場型攻撃",
    "reading": "みずのみばがたこうげき",
    "text": "標的の人がよく訪れるウェブサイトを改ざんし、訪れたところを感染させる攻撃。動物が水を飲みに来る場所で待ち伏せる様子に例えられた。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/水飲み場型攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0127",
    "term": "最小権限の原則",
    "reading": "さいしょうけんげんのげんそく",
    "text": "人やプログラムには、仕事に必要な最小限の権限だけを与えるという設計の原則。万一乗っ取られても、被害の広がりを抑えられる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/最小権限の原則",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0128",
    "term": "脆弱性報奨金制度（バグバウンティ）",
    "reading": "ぜいじゃくせいほうしょうきんせいど",
    "text": "製品の弱点を見つけて報告した人に、企業が報奨金を払う制度。外部の専門家の目を借りることで、攻撃者に悪用される前に直せる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/脆弱性報奨金制度",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0129",
    "term": "CSIRT",
    "reading": null,
    "text": "セキュリティ事故が起きたときに、被害を抑え、復旧や原因調査を行う専門チームの総称。企業や組織ごとに設置され、有事の中心になる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CSIRT",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0130",
    "term": "セキュリティオペレーションセンター（SOC）",
    "reading": null,
    "text": "組織のシステムや通信を常時監視し、サイバー攻撃の兆候を検出して知らせる専門の拠点。ログを分析し、異常があれば担当者へ通知する。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/セキュリティオペレーションセンター",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0131",
    "term": "ディープフェイク",
    "reading": null,
    "text": "AIで作られた、実在しない人物の映像や音声などの偽メディア。本物そっくりに作れるため、詐欺やデマへの悪用が問題になっている。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ディープフェイク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0132",
    "term": "ショルダーハッキング",
    "reading": null,
    "text": "ATMやスマホの暗証番号入力を、肩越しに盗み見る手口。技術を使わない単純な方法だが、周囲への注意で防げる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ショルダーハッキング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0133",
    "term": "パスワードマネージャー",
    "reading": null,
    "text": "多くのサービスのIDとパスワードを、まとめて安全に保管するソフトやサービス。複雑なパスワードを使い回さずに済むようになる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/パスワードマネージャー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0134",
    "term": "パスキー",
    "reading": null,
    "text": "パスワードの代わりに、指紋や顔認証と公開鍵暗号を組み合わせてログインする新しい認証方式。漏洩や使い回しの心配が少ない。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/パスキー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0135",
    "term": "ワンタイムパスワード",
    "reading": null,
    "text": "一度だけ有効な使い捨てのパスワード。通常のパスワードと組み合わせることで、漏れても再利用できないため安全性が高まる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ワンタイムパスワード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0136",
    "term": "エンドツーエンド暗号化",
    "reading": null,
    "text": "送る側と受け取る側の端末でのみ暗号化と復号を行い、途中のサーバにも内容を読めないようにする方式。メッセージアプリで採用が進む。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/エンドツーエンド暗号化",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0137",
    "term": "クリプトジャッキング",
    "reading": null,
    "text": "他人のコンピュータを無断で使い、暗号資産のマイニングをさせる行為。本人は気づきにくく、電気代や処理能力だけが奪われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/クリプトジャッキング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0138",
    "term": "サプライチェーン攻撃",
    "reading": null,
    "text": "部品やソフトの供給の流れの中で、守りの弱い部分を狙う攻撃。信頼している取引先や更新の経路を経由するため、発見が遅れやすい。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サプライチェーン攻撃",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0139",
    "term": "システムエンジニア（SE）",
    "reading": null,
    "text": "情報システムの設計から開発、運用までを担当する技術者。日本ではIT分野で働く人を広く指す言葉として使われ、SEと略される。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/システムエンジニア",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0140",
    "term": "プログラマ",
    "reading": null,
    "text": "プログラムを書いてコンピュータを動かす仕事をする人。設計をもとにコードを書き、意図どおり動くかを確かめながら形にしていく。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プログラマ",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0141",
    "term": "ウェブデザイナー",
    "reading": null,
    "text": "ウェブサイトの見た目や使い勝手を設計するデザイナー。色や配置だけでなく、利用者が迷わない画面の流れまでを考える仕事。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ウェブデザイナー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0142",
    "term": "プロジェクトマネージャー",
    "reading": null,
    "text": "プロジェクト全体の責任者として、計画や進み具合、関係者の調整を担う役割。自分で作るより、チームが成果を出すための環境を整える。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プロジェクトマネジャー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0143",
    "term": "スクラム",
    "reading": null,
    "text": "短い期間に区切って開発と振り返りを繰り返す、チーム開発の進め方。少しずつ完成に近づけるアジャイル開発の代表的な手法。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/スクラム_(ソフトウェア開発)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0144",
    "term": "ソフトウェアテスト",
    "reading": null,
    "text": "プログラムに仕様と違う動きや不具合がないかを確認する作業。不具合を見つけることはできても、無いことを証明はできないとされる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ソフトウェアテスト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0145",
    "term": "個人情報保護法",
    "reading": "こじんじょうほうほごほう",
    "text": "個人情報を扱うときのルールを定めた日本の法律。氏名や生年月日など、個人が特定できる情報の収集や利用に制限をかけている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/個人情報の保護に関する法律",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0146",
    "term": "著作権",
    "reading": "ちょさくけん",
    "text": "作品を作った人が持つ権利で、どう使われるかを決められる。文章や音楽、プログラムなどが対象となり、無断利用から創作を守る。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/著作権",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0147",
    "term": "特許",
    "reading": "とっきょ",
    "text": "新しい発明をした人に、国が一定期間、その発明を独占的に使う権利を与える制度。出願して審査を通ることで認められる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/特許",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0148",
    "term": "基本情報技術者試験",
    "reading": "きほんじょうほうぎじゅつしゃしけん",
    "text": "IT技術者の基礎知識を問う日本の国家試験。情報処理技術者試験の一つで、IT人材を目指す人の登竜門として知られる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/基本情報技術者試験",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0149",
    "term": "ITパスポート試験",
    "reading": null,
    "text": "働く人全般を対象にした、ITの基礎知識を問う国家試験。技術だけでなく、経営や法律の基礎も含まれる入門レベルの区分。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ITパスポート試験",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0150",
    "term": "デジタル庁",
    "reading": "デジタルちょう",
    "text": "日本のデジタル化を推進するために2021年に発足した行政機関。行政サービスのデジタル化の司令塔として位置づけられる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デジタル庁",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0151",
    "term": "個人番号（マイナンバー）",
    "reading": "こじんばんごう",
    "text": "日本の全住民に割り当てられた12桁の識別番号で、マイナンバーとも呼ばれる。社会保障や税などの手続きで本人確認に使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/個人番号",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0152",
    "term": "電子政府",
    "reading": "でんしせいふ",
    "text": "行政サービスや手続きにコンピュータやネットワークを活用する取り組み。申請のオンライン化などで、効率化と利便性の向上を目指す。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/電子政府",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0153",
    "term": "GDPR（EU一般データ保護規則）",
    "reading": null,
    "text": "EUで適用される個人データ保護の規則。企業に厳しい管理を求め、違反には高額な制裁金があり、世界中のサービスに影響を与えている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/EU一般データ保護規則",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0154",
    "term": "サイバーセキュリティ基本法",
    "reading": null,
    "text": "日本のサイバーセキュリティ対策の基本的な考え方を定めた法律。国や自治体、事業者が果たすべき役割の土台になっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/サイバーセキュリティ基本法",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0155",
    "term": "不正アクセス禁止法",
    "reading": null,
    "text": "他人のIDやパスワードを悪用したログインなどを禁じる日本の法律。本人の許可なくシステムに入る行為そのものが処罰の対象になる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/不正アクセス行為の禁止等に関する法律",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0156",
    "term": "デファクトスタンダード",
    "reading": null,
    "text": "正式な規格として決まったわけではないのに、広く普及したことで事実上の標準になったもの。製品選びに大きな影響を与える。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/デファクトスタンダード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0157",
    "term": "ベンダーロックイン",
    "reading": null,
    "text": "特定メーカーの技術に深く依存した結果、他の製品へ乗り換えにくくなる状態。価格や選択肢の面で不利になりやすい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ベンダーロックイン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0158",
    "term": "ENIAC",
    "reading": null,
    "text": "1940年代にアメリカで開発された初期の電子計算機。真空管を大量に使い、部屋いっぱいの大きさがあったことで知られる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ENIAC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0159",
    "term": "ムーアの法則",
    "reading": null,
    "text": "集積回路に詰め込める部品の数は、およそ2年ごとに2倍になるという経験則。半導体の進歩の目安として長く引用されてきた。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ムーアの法則",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0160",
    "term": "ARPANET",
    "reading": null,
    "text": "1960年代末にアメリカで運用が始まった初期のネットワーク。パケット交換の実用例となり、今日のインターネットの起源とされる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ARPANET",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0161",
    "term": "インターネットの歴史",
    "reading": null,
    "text": "インターネットは1960年代の研究用ネットワークに始まり、ウェブやメールの普及、スマホの登場を経て社会の基盤へと発展してきた。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インターネットの歴史",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0162",
    "term": "アラン・チューリング",
    "reading": null,
    "text": "計算機科学の基礎を築いたイギリスの数学者。計算の仕組みを定式化し、第二次世界大戦では暗号解読でも活躍した。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/アラン・チューリング",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0163",
    "term": "チューリングマシン",
    "reading": null,
    "text": "計算とは何かを考えるためにチューリングが考案した、抽象的な機械のモデル。現代のコンピュータの理論的な土台になっている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/チューリングマシン",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0164",
    "term": "チューリングテスト",
    "reading": null,
    "text": "機械が人間らしく振る舞えているかを判定するテスト。審査員が対話相手を見分けられなければ、機械は知的だとする考え方。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/チューリング・テスト",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0165",
    "term": "ノイマン型コンピュータ",
    "reading": null,
    "text": "プログラムとデータを同じ記憶装置に置く、現代のコンピュータの基本構成。考案者の名前からノイマン型と呼ばれる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ノイマン型",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0166",
    "term": "メインフレーム",
    "reading": null,
    "text": "企業などの基幹業務を担う大型コンピュータ。銀行の勘定系など、止められない重要な処理を大量にこなすために使われてきた。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/メインフレーム",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0167",
    "term": "フロッピーディスク",
    "reading": null,
    "text": "かつて広く使われた、薄い磁気円盤の記録媒体。パソコンのデータ保存の主役だったが、容量の小ささから他の媒体に置き換わった。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/フロッピーディスク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0168",
    "term": "パンチカード",
    "reading": null,
    "text": "紙のカードに開けた穴の位置で情報を表す記録媒体。コンピュータ黎明期の入力やデータ保存に使われ、集計機の時代から活躍した。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/パンチカード",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0169",
    "term": "真空管",
    "reading": "しんくうかん",
    "text": "トランジスタが登場する前に、電子回路の中心だった部品。初期のコンピュータは大量の真空管を使い、大きく発熱も多かった。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/真空管",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0170",
    "term": "2000年問題",
    "reading": null,
    "text": "年を下2桁で記録していたため、2000年を1900年と誤認する恐れがあった問題。世界中で点検と修正が行われ、大きな混乱は避けられた。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/2000年問題",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0171",
    "term": "ドットコム・バブル",
    "reading": null,
    "text": "1990年代末、インターネット関連企業への投資が実態以上に膨らんだ現象。2000年代初めに崩壊し、多くのベンチャーが姿を消した。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/インターネット・バブル",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0172",
    "term": "Web 2.0",
    "reading": null,
    "text": "利用者が情報を受けるだけでなく、発信や共有に参加するウェブのあり方を指す言葉。SNSやブログ、動画共有の広がりを表した。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Web_2.0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0173",
    "term": "ティム・バーナーズ＝リー",
    "reading": null,
    "text": "World Wide Webを考案したイギリスの計算機科学者。URLやHTTP、HTMLといった、ウェブの基本技術の最初の設計者でもある。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ティム・バーナーズ＝リー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0174",
    "term": "プライバシー",
    "reading": null,
    "text": "私生活や個人の事柄を、他者に知られたり干渉されたりしない権利。ネット時代には、自分の情報を自分で管理する権利としても語られる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/プライバシー",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w3-wiki-0175",
    "term": "ヘルプデスク",
    "reading": null,
    "text": "製品やサービスの使い方やトラブルについて、利用者からの問い合わせに対応する窓口業務。電話やメール、チャットなどで支援する。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ヘルプデスク",
    "license": "CC BY-SA 4.0"
  }
];
