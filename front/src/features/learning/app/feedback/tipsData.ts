/**
 * フィードバック生成待ち時間に出す「IT の小ネタ」（tips）のデータ。
 *
 * 出典つきの用語集データ（512件：日本語版 Wikipedia 492件 + OWASP
 * Top 10:2025 10件 + OWASP Top 10 for LLM Applications 2025 10件）。
 * 各 tips は出典名と学習者が開ける出典 URL を必ず持ち、ライセンスを
 * レコード単位で保持する。データの正本と量産手順は社内資料
 * （tips スキーマ文書）を参照。件数の増減はこのデータだけの更新で
 * 行う前提で、import 面はこの単一配列（TIPS）と型（Tip）に固定する。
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
    "id": "w2-0001",
    "term": "インターネット",
    "reading": null,
    "text": "世界中のコンピュータネットワークをつないだ、巨大なネットワーク。共通の約束事（プロトコル）で通信し、世界中どこへでも情報をやり取りできる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%8D%E3%83%83%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0002",
    "term": "ウェブサイト",
    "reading": null,
    "text": "ひとつのドメイン名の下にまとめられた、複数のウェブページの集まり。企業の公式サイトのように、ページ同士がつながった「サイト」全体を指す言葉。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A7%E3%83%96%E3%82%B5%E3%82%A4%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0003",
    "term": "ウェブサーバ",
    "reading": null,
    "text": "ブラウザからのリクエストに応えて、ウェブページのHTMLや画像などのデータを送り返すコンピュータや、そのためのプログラムのこと。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Web%E3%82%B5%E3%83%BC%E3%83%90",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0004",
    "term": "ハイパーリンク",
    "reading": null,
    "text": "ウェブページの中で、別のページへ移動できるように埋め込まれた参照。いわゆる「リンク」で、クリックすると関連する文書へジャンプできる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%82%A4%E3%83%91%E3%83%BC%E3%83%AA%E3%83%B3%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0005",
    "term": "IPアドレス",
    "reading": null,
    "text": "インターネット上で通信相手を見分けるための番号。ネットワークにつながる機器ひとつひとつに割り当てられ、宛先を指定する住所のような役割を持つ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/IP%E3%82%A2%E3%83%89%E3%83%AC%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0006",
    "term": "通信プロトコル",
    "reading": "つうしんプロトコル",
    "text": "コンピュータ同士が通信するときの約束事や手順の決まり。「通信規約」とも呼ばれ、これがそろっていないと相手と正しくデータをやり取りできない。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%80%9A%E4%BF%A1%E3%83%97%E3%83%AD%E3%83%88%E3%82%B3%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0007",
    "term": "TCP",
    "reading": null,
    "text": "データを確実に届けるための通信プロトコル。相手と接続を確認しながら送り、届いた順序どおりに組み立てるので信頼性が高い。ウェブやメールで使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Transmission_Control_Protocol",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0008",
    "term": "IPv6",
    "reading": null,
    "text": "インターネットの住所（IPアドレス）の新しい規格。従来のIPv4では住所が足りなくなるため、桁数を大幅に増やして、ほぼ無限に近い数が使えるようになった。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/IPv6",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0009",
    "term": "USB",
    "reading": null,
    "text": "パソコンに周辺機器をつなぐための代表的な接続規格。マウスやキーボード、USBメモリなど、さまざまな機器を同じ差し口でつなげるのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%A6%E3%83%8B%E3%83%90%E3%83%BC%E3%82%B5%E3%83%AB%E3%83%BB%E3%82%B7%E3%83%AA%E3%82%A2%E3%83%AB%E3%83%BB%E3%83%90%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0010",
    "term": "データセンター",
    "reading": null,
    "text": "サーバなどのIT機器を集中的に置いて運用するための専用施設。停電対策や冷却、セキュリティを整え、たくさんのコンピュータを24時間動かし続ける。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%BC%E3%82%BF%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0011",
    "term": "バックアップ",
    "reading": null,
    "text": "データやシステムの状態を複製して保存しておくこと。故障や誤削除、ウイルス被害などが起きたときに、複製から元へ戻せるようにする備え。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%83%E3%82%AF%E3%82%A2%E3%83%83%E3%83%97",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0012",
    "term": "SSD",
    "reading": null,
    "text": "フラッシュメモリを使った保存装置。モーターで円盤を回すハードディスクと違い動く部品がないため、読み書きが速く、衝撃にも強いのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%AA%E3%83%83%E3%83%89%E3%82%B9%E3%83%86%E3%83%BC%E3%83%88%E3%83%89%E3%83%A9%E3%82%A4%E3%83%96",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0013",
    "term": "マザーボード",
    "reading": null,
    "text": "パソコンの中心になる大きな電子回路基板。CPUやメモリなど主要な部品を取り付ける土台で、部品同士を電気的につなぐ役割を持つ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%B6%E3%83%BC%E3%83%9C%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0014",
    "term": "GPU",
    "reading": null,
    "text": "画面表示のための計算を専門に行うプロセッサ。大量の単純な計算を同時並行で処理するのが得意で、ゲームの3D描画やAIの計算にも使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/GPU",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0015",
    "term": "ディスプレイ",
    "reading": null,
    "text": "コンピュータの文字や画像、映像を表示する装置。モニタとも呼ばれる。液晶や有機ELなどの方式があり、解像度が高いほど細かく表示できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0016",
    "term": "プリンター",
    "reading": null,
    "text": "コンピュータの情報を紙などに印刷して出力する装置。家庭用の小型のものから、大量印刷向けの業務用まで、大きさや方式はさまざま。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AA%E3%83%B3%E3%82%BF%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0017",
    "term": "タッチパネル",
    "reading": null,
    "text": "画面に直接指で触れて操作できる入力装置。表示装置とタッチセンサーを組み合わせたもので、スマートフォンや券売機などで広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%83%E3%83%81%E3%83%91%E3%83%8D%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0018",
    "term": "組み込みシステム",
    "reading": "くみこみシステム",
    "text": "家電や自動車、産業機器などに組み込まれた、その機器専用の機能を動かすコンピュータシステム。炊飯器の制御から車のエンジン制御まで、身の回りに多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%B5%84%E3%81%BF%E8%BE%BC%E3%81%BF%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0019",
    "term": "ムーアの法則",
    "reading": "ムーアのほうそく",
    "text": "半導体の集積度（トランジスタの数）が約2年ごとに倍増するという経験則。インテルの創業者のひとり、ゴードン・ムーアが1965年に示した予測が由来。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%A0%E3%83%BC%E3%82%A2%E3%81%AE%E6%B3%95%E5%89%87",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0020",
    "term": "コンパイラ",
    "reading": null,
    "text": "人間が書いたプログラム（ソースコード）を、コンピュータが実行できる形式に一括で変換するソフトウェア。変換後のプログラムは高速に動く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%91%E3%82%A4%E3%83%A9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0021",
    "term": "インタプリタ",
    "reading": null,
    "text": "プログラムを1行ずつ読み取りながら、その場で解釈して実行するソフトウェア。コンパイラのように一括変換しないため、手軽に試しながら開発できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%97%E3%83%AA%E3%82%BF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0022",
    "term": "アセンブリ言語",
    "reading": "アセンブリげんご",
    "text": "CPUが実行する機械語の命令を、人間が読める記号に置き換えた低水準のプログラミング言語。機械語とほぼ1対1で対応し、ハードウェアに近い制御ができる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%BB%E3%83%B3%E3%83%96%E3%83%AA%E8%A8%80%E8%AA%9E",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0023",
    "term": "機械語",
    "reading": "きかいご",
    "text": "CPUが直接理解して実行できる命令の集まり。0と1の並びで表され、人間には読みにくい。すべてのプログラムは最終的に機械語になって動いている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%A9%9F%E6%A2%B0%E8%AA%9E",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0024",
    "term": "ソースコード",
    "reading": null,
    "text": "プログラミング言語で書かれた、プログラムの設計図にあたる文字列。人間が読み書きするもので、コンパイルや解釈を経てコンピュータで実行される。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%BC%E3%82%B9%E3%82%B3%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0025",
    "term": "シェル",
    "reading": null,
    "text": "利用者の入力を解釈して、OSの機能を呼び出すプログラム。コマンドを打ち込んでコンピュータを操作する窓口で、作業の自動化（スクリプト）にも使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%82%A7%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0026",
    "term": "マルチタスク",
    "reading": null,
    "text": "コンピュータが複数の処理を短い時間で切り替えながら実行する仕組み。実際は高速に交代しているだけでも、人間には同時に動いているように見える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AB%E3%83%81%E3%82%BF%E3%82%B9%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0027",
    "term": "スレッド",
    "reading": null,
    "text": "プログラムの中での処理の流れの単位。ひとつのプログラムの中で複数のスレッドを動かすと、作業を分担して並行に進めることができる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%AC%E3%83%83%E3%83%89_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0028",
    "term": "デッドロック",
    "reading": null,
    "text": "複数の処理がお互いの終了を待ち続けて、どれも先に進めなくなる状態。プログラムの設計ミスで起こる代表的な不具合のひとつ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%83%E3%83%89%E3%83%AD%E3%83%83%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0029",
    "term": "メモリリーク",
    "reading": null,
    "text": "プログラムが使い終わったメモリを解放し忘れ、空き容量が少しずつ減っていく不具合。長時間動かし続けると動作が重くなったり止まったりする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0030",
    "term": "ファームウェア",
    "reading": null,
    "text": "電子機器に組み込まれ、ハードウェアを制御するためのソフトウェア。機器の中のチップにあらかじめ書き込まれていて、電源を入れると最初に動き出す。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%83%BC%E3%83%A0%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0031",
    "term": "BIOS",
    "reading": null,
    "text": "パソコンの電源を入れた直後に動く、最も基本的な入出力のためのプログラム。ハードウェアの確認やOSの起動準備を行う。最近はUEFIに置き換わりつつある。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Basic_Input/Output_System",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0032",
    "term": "ブート",
    "reading": null,
    "text": "コンピュータの電源を入れてから、OSが使える状態になるまでの起動処理のこと。「ブートストラップ」の略で、ブートローダという小さなプログラムが起点になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%BC%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0033",
    "term": "デバイスドライバ",
    "reading": null,
    "text": "プリンターやディスプレイなどの周辺機器を、OSが制御できるようにするためのソフトウェア。略してドライバとも呼ばれ、機器ごとに用意される。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%90%E3%82%A4%E3%82%B9%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0034",
    "term": "ログ",
    "reading": null,
    "text": "システムや機器の動作、利用者の操作などを時系列で記録したデータ。トラブルが起きたときに原因をたどったり、不正アクセスの監視に使ったりする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%BC%E3%82%BF%E3%83%AD%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0035",
    "term": "二進法",
    "reading": "にしんほう",
    "text": "0と1の2種類の数字だけで数を表す方法。位が上がるごとに2倍になる。コンピュータが内部で数を扱う基本の表し方で、10進法と相互に変換できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%BA%8C%E9%80%B2%E6%B3%95",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0036",
    "term": "正規表現",
    "reading": "せいきひょうげん",
    "text": "文字列のパターンをひとつの式で表す書き方。「数字3桁＋ハイフン」のような条件を短く書け、文章の検索や置換、入力チェックなどに広く使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%AD%A3%E8%A6%8F%E8%A1%A8%E7%8F%BE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0037",
    "term": "ディレクトリ",
    "reading": null,
    "text": "ファイルを整理するための「入れ物」。フォルダとも呼ばれる。中にさらにディレクトリを作れるので、階層状にファイルを分類して管理できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%A3%E3%83%AC%E3%82%AF%E3%83%88%E3%83%AA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0038",
    "term": "拡張子",
    "reading": "かくちょうし",
    "text": "ファイル名の末尾につく「.txt」や「.jpg」のような文字列。ファイルの種類を見分ける目印で、どのアプリで開くかを決める手がかりにもなる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%8B%A1%E5%BC%B5%E5%AD%90",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0039",
    "term": "CSV",
    "reading": null,
    "text": "表のデータを、カンマで区切ったテキストで表す形式。拡張子は「.csv」。Excelでもメモ帳でも開ける単純さから、データの受け渡しによく使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Comma-Separated_Values",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0040",
    "term": "XML",
    "reading": null,
    "text": "データにタグで意味や構造を持たせるマークアップ言語。見た目ではなくデータの受け渡しや保存に使われ、用途に合わせてタグを自由に決められる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/XML",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0041",
    "term": "Base64",
    "reading": null,
    "text": "画像などのバイナリデータを、英数字など64種類の文字だけで表す変換方式。文字しか送れない環境でもデータを扱えるようにするための工夫。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Base64",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0042",
    "term": "ZIP",
    "reading": null,
    "text": "複数のファイルをひとつにまとめ、圧縮もできる代表的なファイル形式。Windowsで広く使われ、拡張子は「.zip」。中身は元通りに展開できる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ZIP_(%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0043",
    "term": "JPEG",
    "reading": null,
    "text": "写真などの静止画像を圧縮する代表的な方式・形式。人間の目に気づきにくい部分の情報を削ることで、画質を保ちながらファイルサイズを小さくする。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/JPEG",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0044",
    "term": "PNG",
    "reading": null,
    "text": "画像のファイル形式のひとつ。圧縮しても画質が劣化しない可逆圧縮で、背景を透明にできることから、ロゴやイラスト、画面の保存などによく使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Portable_Network_Graphics",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0045",
    "term": "GIF",
    "reading": null,
    "text": "画像ファイル形式のひとつ。色数が最大256色と少ない代わりに、短いアニメーションを表示できるのが特徴で、ネット上の小さな動く画像によく使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Graphics_Interchange_Format",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0046",
    "term": "MP3",
    "reading": null,
    "text": "音声データを圧縮する方式と、そのファイル形式。人間の耳に聞こえにくい部分を削って容量を大幅に減らす。音楽配信の普及を支えた代表的な形式。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/MP3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0047",
    "term": "ピクセル",
    "reading": null,
    "text": "画面や画像を構成する最小単位の点。「画素」とも呼ばれる。ひとつひとつのピクセルが色の情報を持ち、それが大量に集まって画像になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%94%E3%82%AF%E3%82%BB%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0048",
    "term": "解像度",
    "reading": "かいぞうど",
    "text": "画像の細かさを表す数値。ピクセルの密度が高いほど解像度が高く、文字や写真がなめらかに表示される。「4K」のような表記も解像度の一種。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%A7%A3%E5%83%8F%E5%BA%A6",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0049",
    "term": "フォント",
    "reading": null,
    "text": "コンピュータで文字を表示・印刷するための書体データ。同じ文章でもフォントが変わると印象が大きく変わるため、文書やデザインで使い分ける。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0050",
    "term": "フレームレート",
    "reading": null,
    "text": "動画が1秒間に何枚の画像（フレーム）でできているかを示す数値。単位はfps。数値が高いほど動きがなめらかになり、ゲームでは60fpsなどが目安になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AC%E3%83%BC%E3%83%A0%E3%83%AC%E3%83%BC%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0051",
    "term": "可逆圧縮",
    "reading": "かぎゃくあっしゅく",
    "text": "圧縮して展開すると、元のデータと完全に同じに戻る圧縮方式。ロスレス圧縮とも呼ばれる。文書やプログラムなど、1ビットも変えられないデータに使う。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%8F%AF%E9%80%86%E5%9C%A7%E7%B8%AE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0052",
    "term": "非可逆圧縮",
    "reading": "ひかぎゃくあっしゅく",
    "text": "元のデータの一部を削って圧縮する方式。完全には元に戻らない代わりに、容量を大幅に減らせる。写真のJPEGや音楽のMP3など、画像・音声で使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9D%9E%E5%8F%AF%E9%80%86%E5%9C%A7%E7%B8%AE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0053",
    "term": "情報リテラシー",
    "reading": "じょうほうリテラシー",
    "text": "情報を自分の目的に合わせて使いこなす能力。情報の探し方や真偽の見分け方、発信するときの注意点などを含む、デジタル社会の基礎体力のようなもの。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%83%85%E5%A0%B1%E3%83%AA%E3%83%86%E3%83%A9%E3%82%B7%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0054",
    "term": "デジタルデバイド",
    "reading": null,
    "text": "インターネットなどの情報技術を使える人と使えない人の間に生まれる格差。年齢や地域、経済状況などが原因になり、社会的な問題として扱われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%83%85%E5%A0%B1%E6%A0%BC%E5%B7%AE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0055",
    "term": "フィルターバブル",
    "reading": null,
    "text": "ネットのサービスが好みに合う情報ばかりを優先表示するため、自分の意見や趣味と違う情報が見えなくなる現象。泡（バブル）に包まれた状態に例えられる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A3%E3%83%AB%E3%82%BF%E3%83%BC%E3%83%90%E3%83%96%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0056",
    "term": "電子商取引",
    "reading": "でんししょうとりひき",
    "text": "インターネットなど電子的な手段で行う商取引の総称。eコマース、ECとも呼ばれる。ネットショッピングだけでなく、企業同士の電子的な取引も含む。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E5%95%86%E5%8F%96%E5%BC%95",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0057",
    "term": "オンラインゲーム",
    "reading": null,
    "text": "インターネットを通じて遊ぶコンピュータゲーム。離れた場所のプレイヤーと対戦や協力ができるのが特徴で、対戦格闘から協力型RPGまで種類は幅広い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E3%82%B2%E3%83%BC%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0058",
    "term": "GPS",
    "reading": null,
    "text": "人工衛星からの信号を使って、地球上の現在位置を測る仕組み。アメリカが運用する全地球測位システムで、カーナビや地図アプリの位置表示に使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%83%BB%E3%83%9D%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%BB%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0059",
    "term": "RFID",
    "reading": null,
    "text": "電波を使って、ICタグの情報を非接触で読み取る技術。交通系ICカードや商品の在庫管理などで使われ、かざすだけで識別できるのが特徴。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/RFID",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0060",
    "term": "NFC（近距離無線通信）",
    "reading": null,
    "text": "数センチの距離で通信する近距離無線通信の規格。スマホやカードをかざすだけで決済や改札ができるのはこの技術で、世界共通の仕様として統一されている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%BF%91%E8%B7%9D%E9%9B%A2%E7%84%A1%E7%B7%9A%E9%80%9A%E4%BF%A1",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0061",
    "term": "AIエージェント",
    "reading": null,
    "text": "利用者の代わりに、目的に沿って自分で判断しながら作業を進めるAIソフトウェア。質問に答えるだけでなく、調べ物や手続きなどを自律的にこなすのが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%9F%A5%E7%9A%84%E3%82%A8%E3%83%BC%E3%82%B8%E3%82%A7%E3%83%B3%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0062",
    "term": "API",
    "reading": null,
    "text": "ソフトウェア同士が機能やデータをやり取りするための接続窓口。天気予報のデータを自分のアプリに取り込むなど、他のサービスの力を借りるときに使う。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%97%E3%83%AA%E3%82%B1%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%97%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%9F%E3%83%B3%E3%82%B0%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%95%E3%82%A7%E3%83%BC%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0063",
    "term": "DevOps",
    "reading": null,
    "text": "開発（Development）と運用（Operations）が連携してソフトウェアを作り続ける開発手法。自動化を進めて、速く確実にリリースできる体制を目指す。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DevOps",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0064",
    "term": "eスポーツ",
    "reading": null,
    "text": "コンピュータゲームの対戦をスポーツ競技として捉えたもの。プロリーグや世界大会があり、賞金大会や観戦文化も含めて大きな産業になっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/E%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%84",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0065",
    "term": "eラーニング",
    "reading": null,
    "text": "情報技術を使って行う学習の総称。動画教材やオンライン問題集など、時間や場所を選ばず学べるのが利点で、学校や企業の研修で広く使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/E%E3%83%A9%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0066",
    "term": "Java",
    "reading": null,
    "text": "1996年に登場した代表的なプログラミング言語。どんなコンピュータでも同じプログラムが動くことを目指して設計され、業務システムやAndroidアプリで使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Java",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0067",
    "term": "Python",
    "reading": null,
    "text": "読みやすい文法が特徴の人気プログラミング言語。ウェブサイトの裏側からデータ分析、AI開発まで幅広く使われ、初心者の学習用としても定番。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Python",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0068",
    "term": "WebAssembly",
    "reading": null,
    "text": "ウェブブラウザ上でプログラムを高速に動かすための技術。ブラウザゲームや画像編集など、重い処理をウェブページでも実用的な速さで実行できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/WebAssembly",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0069",
    "term": "オンラインストレージ",
    "reading": null,
    "text": "インターネット上のサーバにファイルを預けて、共有や保存ができるサービス。どの端末からでも同じファイルを開けるのが便利な点。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%AC%E3%83%BC%E3%82%B8",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0070",
    "term": "オープンデータ",
    "reading": null,
    "text": "誰でも自由に利用・再公開できる形で公開されたデータ。政府や自治体の統計などが代表例で、新しいサービスや研究に活用することが期待されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%97%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0071",
    "term": "CSS",
    "reading": null,
    "text": "ウェブページの見た目（色、配置、文字の大きさなど）を指定する言語。文章の構造を書くHTMLと役割分担し、デザインだけをまとめて管理できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CSS_(%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%82%B7%E3%83%BC%E3%83%88%E8%A8%80%E8%AA%9E)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0072",
    "term": "クラウドファンディング",
    "reading": null,
    "text": "インターネットを通じて、不特定多数の人から少しずつ資金を集める仕組み。新製品の開発や地域のプロジェクトなど、共感を集めた企画が実現の手段に使う。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E3%83%95%E3%82%A1%E3%83%B3%E3%83%87%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0073",
    "term": "CDN（コンテンツデリバリネットワーク）",
    "reading": null,
    "text": "ウェブのコンテンツを世界中に分散したサーバから配信する仕組み。利用者に近いサーバから届けることで、人気サイトでも表示を速く保てる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84%E3%83%87%E3%83%AA%E3%83%90%E3%83%AA%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0074",
    "term": "サーバーレスコンピューティング",
    "reading": null,
    "text": "サーバの管理をクラウド事業者に任せ、使った分だけ料金を払う仕組み。実際にはサーバは存在するが、利用者は台数や設定を意識せずにプログラムを動かせる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E3%83%AC%E3%82%B9%E3%83%BB%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0075",
    "term": "スマートウォッチ",
    "reading": null,
    "text": "小型のタッチ画面とCPUを備えた腕時計型の端末。通知の確認や運動・睡眠の記録、電子決済など、スマホと連携した多機能さが特徴。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%82%A6%E3%82%A9%E3%83%83%E3%83%81",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0076",
    "term": "スマートスピーカー",
    "reading": null,
    "text": "声で操作できるAIアシスタント付きスピーカー。「今日の天気は？」と話しかけると答えたり、連携した家電を操作したりできる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%82%B9%E3%83%94%E3%83%BC%E3%82%AB%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0077",
    "term": "フレームワーク",
    "reading": null,
    "text": "アプリ開発でよく使う機能や土台を、あらかじめ部品として用意したもの。土台に乗って開発することで、毎回ゼロから作る手間を省ける。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%95%E3%83%88%E3%82%A6%E3%82%A7%E3%82%A2%E3%83%95%E3%83%AC%E3%83%BC%E3%83%A0%E3%83%AF%E3%83%BC%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0078",
    "term": "タブレット端末",
    "reading": null,
    "text": "板状の薄いコンピュータ。タッチ画面で操作し、動画視聴や読書、メモ書きなどに使う。スマホより大きく、ノートパソコンより手軽な中間の存在。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%96%E3%83%AC%E3%83%83%E3%83%88_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0079",
    "term": "テスト駆動開発",
    "reading": "テストくどうかいはつ",
    "text": "プログラムを作る前にまずテストを書き、そのテストに合格する最小限の実装をしてから磨き上げる開発手法。テストファーストとも呼ばれる進め方。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%82%B9%E3%83%88%E9%A7%86%E5%8B%95%E9%96%8B%E7%99%BA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0080",
    "term": "ディープフェイク",
    "reading": null,
    "text": "AIを使って作られた、実在しない人物や出来事の精巧な偽の映像・音声。本物そっくりに作れるため、詐欺や偽情報への悪用が問題になっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%A3%E3%83%BC%E3%83%97%E3%83%95%E3%82%A7%E3%82%A4%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0081",
    "term": "デジタルツイン",
    "reading": null,
    "text": "現実のモノや設備を、デジタル空間にそっくり再現したモデル。センサーのデータを反映して状態を再現し、故障予測やシミュレーションに使う。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%B8%E3%82%BF%E3%83%AB%E3%83%84%E3%82%A4%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0082",
    "term": "デジタル著作権管理",
    "reading": "デジタルちょさくけんかんり",
    "text": "映画や音楽などのコンテンツが無断でコピー・利用されるのを防ぐ技術や仕組み。DRMとも呼ばれ、決められた機器やアプリでしか再生できないようにする。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%B8%E3%82%BF%E3%83%AB%E8%91%97%E4%BD%9C%E6%A8%A9%E7%AE%A1%E7%90%86",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0083",
    "term": "データサイエンス",
    "reading": null,
    "text": "データから有益な知見を引き出すための学問分野や取り組み。統計学や情報科学、機械学習などを組み合わせて、予測や意思決定に役立てる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%BC%E3%82%BF%E3%82%B5%E3%82%A4%E3%82%A8%E3%83%B3%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0084",
    "term": "ノーコード",
    "reading": null,
    "text": "プログラムを書かずに、画面上の操作や設定だけでアプリを作れる仕組み。専門知識がなくても業務アプリなどを作れるのが強み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8E%E3%83%BC%E3%82%B3%E3%83%BC%E3%83%89%E9%96%8B%E7%99%BA%E3%83%97%E3%83%A9%E3%83%83%E3%83%88%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0085",
    "term": "ハルシネーション",
    "reading": null,
    "text": "生成AIが、事実ではない情報をもっともらしく答えてしまう現象。「幻覚」とも呼ばれる。AIの答えは必ずしも正しいとは限らない、という注意点の代表例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AB%E3%82%B7%E3%83%8D%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3_(%E4%BA%BA%E5%B7%A5%E7%9F%A5%E8%83%BD)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0086",
    "term": "バーチャルYouTuber",
    "reading": null,
    "text": "CGで描かれたキャラクターの姿で、動画投稿や生配信を行う配信者の総称。VTuberとも略され、2016年頃から日本発の文化として広がった。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%BC%E3%83%81%E3%83%A3%E3%83%ABYouTuber",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0087",
    "term": "ビデオ会議",
    "reading": "ビデオかいぎ",
    "text": "離れた場所同士を映像と音声でつないで会議を行う仕組み。Web会議やオンライン会議とも呼ばれ、在宅勤務の普及で日常的な道具になった。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%83%87%E3%82%AA%E4%BC%9A%E8%AD%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0088",
    "term": "ファインチューニング",
    "reading": null,
    "text": "学習済みのAIモデルを、新しいデータでさらに訓練して特定の用途に合わせ込む手法。ゼロから学習し直すより、少ないデータと時間で調整できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%82%A4%E3%83%B3%E3%83%81%E3%83%A5%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0_(%E6%A9%9F%E6%A2%B0%E5%AD%A6%E7%BF%92)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0089",
    "term": "フィンテック",
    "reading": null,
    "text": "金融（Finance）と技術（Technology）を組み合わせた造語で、ITを使った新しい金融サービスの総称。スマホ決済やネット銀行、投資アプリなどが含まれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A3%E3%83%B3%E3%83%86%E3%83%83%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0090",
    "term": "フリーミアム",
    "reading": null,
    "text": "基本機能は無料で提供し、高度な機能には課金するビジネスモデル。無料で広く使ってもらい、一部の利用者の課金で成り立たせる仕組み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AA%E3%83%BC%E3%83%9F%E3%82%A2%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0091",
    "term": "プラグイン",
    "reading": null,
    "text": "ソフトウェアに後から追加して、機能を拡張するための部品プログラム。ブラウザの広告ブロックなど、必要な機能だけを足せるのが便利な点。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%A9%E3%82%B0%E3%82%A4%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0092",
    "term": "マイクロサービス",
    "reading": null,
    "text": "ひとつのアプリを、機能ごとの小さなサービスの集まりとして作る設計手法。小さく分けることで、変更や障害の影響を一部に閉じ込めやすくする。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0093",
    "term": "ライブラリ",
    "reading": null,
    "text": "よく使うプログラムの部品を、再利用できる形でまとめたもの。自分で全部書かずにライブラリを呼び出すことで、開発を速く正確に進められる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%82%A4%E3%83%96%E3%83%A9%E3%83%AA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0094",
    "term": "リファクタリング",
    "reading": null,
    "text": "プログラムの外から見た動作を変えずに、内部のコードを整理すること。読みやすく直しやすい状態を保ち、将来の変更を楽にするための作業。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%95%E3%82%A1%E3%82%AF%E3%82%BF%E3%83%AA%E3%83%B3%E3%82%B0_(%E3%83%97%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%9F%E3%83%B3%E3%82%B0)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0095",
    "term": "レガシーシステム",
    "reading": null,
    "text": "古くなって代替が難しいコンピュータシステムのこと。長年使われてきた基幹システムに多く、維持費の高さや担当者不足が課題になりやすい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%AC%E3%82%B7%E3%83%BC%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0096",
    "term": "ワイヤレス充電",
    "reading": "ワイヤレスじゅうでん",
    "text": "ケーブルをつながずに、置くだけで機器に電力を送る技術。ワイヤレス給電とも呼ばれる。スマホやイヤホンで普及し、接点がないため防水もしやすい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%A4%E3%83%A4%E3%83%AC%E3%82%B9%E9%9B%BB%E5%8A%9B%E4%BC%9D%E9%80%81",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0097",
    "term": "仮想マシン",
    "reading": "かそうマシン",
    "text": "コンピュータの中に作られた、ソフトウェアで再現した仮想のコンピュータ。1台の実機の上で、別のOSや環境を同時に動かすことができる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%BB%AE%E6%83%B3%E3%83%9E%E3%82%B7%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0098",
    "term": "仮想化",
    "reading": "かそうか",
    "text": "コンピュータの資源を論理的に分割・統合して、実物とは違う形で使えるようにする技術。1台のサーバを複数の仮想マシンとして使うのが代表例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%BB%AE%E6%83%B3%E5%8C%96",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0099",
    "term": "仮想現実（VR）",
    "reading": "かそうげんじつ",
    "text": "コンピュータが作った仮想空間を、現実のように体験できる仕組み。VRとも呼ばれ、頭に装着する機器で視界を覆い、ゲームや訓練などに使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%BC%E3%83%81%E3%83%A3%E3%83%AB%E3%83%BB%E3%83%AA%E3%82%A2%E3%83%AA%E3%83%86%E3%82%A3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0100",
    "term": "光学式文字認識（OCR）",
    "reading": "こうがくしきもじにんしき",
    "text": "画像の中の文字を読み取って、テキストデータに変換する技術。紙の書類をスキャンして文字として編集したり、看板の文字を翻訳したりできる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%89%E5%AD%A6%E6%96%87%E5%AD%97%E8%AA%8D%E8%AD%98",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0101",
    "term": "技術的負債",
    "reading": "ぎじゅつてきふさい",
    "text": "開発で「とりあえず簡単な方法」を選び続けた結果、将来の修正コストとしてたまっていく負担のこと。お金の借金と同じで、放置すると利子のように膨らむ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%8A%80%E8%A1%93%E7%9A%84%E8%B2%A0%E5%82%B5",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0102",
    "term": "推薦システム",
    "reading": "すいせんシステム",
    "text": "利用者の好みに合いそうな商品や動画などを予測して「おすすめ」として提示する仕組み。買い物サイトや動画サービスの表示に使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%B3%E3%83%A1%E3%83%B3%E3%83%80%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0103",
    "term": "教師あり学習",
    "reading": "きょうしありがくしゅう",
    "text": "機械学習の手法のひとつ。正解が分かっているデータ（問題と答えのペア）をたくさん見せて学習させ、新しいデータへの答えを予測できるようにする。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%95%99%E5%B8%AB%E3%81%82%E3%82%8A%E5%AD%A6%E7%BF%92",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0104",
    "term": "教師なし学習",
    "reading": "きょうしなしがくしゅう",
    "text": "正解を与えずに、データの中の構造やグループをAI自身に見つけさせる機械学習の手法。似た顧客をグループ分けするような用途で使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%95%99%E5%B8%AB%E3%81%AA%E3%81%97%E5%AD%A6%E7%BF%92",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0105",
    "term": "暗号資産",
    "reading": "あんごうしさん",
    "text": "インターネット上で流通する電子的な資産の総称。ブロックチェーンなどの技術を使い、ビットコインのような暗号通貨やNFTなどが含まれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%9A%97%E5%8F%B7%E8%B3%87%E7%94%A3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0106",
    "term": "検索拡張生成（RAG）",
    "reading": "けんさくかくちょうせいせい",
    "text": "AIが答える前に、外部の資料を検索してその内容を根拠に回答を組み立てる技術。RAGとも呼ばれ、AIの誤答（ハルシネーション）を減らす工夫のひとつ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Retrieval-Augmented_Generation",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0107",
    "term": "機械翻訳",
    "reading": "きかいほんやく",
    "text": "コンピュータが自動で、ある言語を別の言語に翻訳すること。近年のAIの進歩で精度が大きく上がり、ウェブページや会話の翻訳が身近になった。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%A9%9F%E6%A2%B0%E7%BF%BB%E8%A8%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0108",
    "term": "海底ケーブル",
    "reading": "かいていケーブル",
    "text": "海の底に敷かれた通信用のケーブル。大陸同士を結び、国際的なインターネット通信の大部分はこのケーブルを通っている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%B5%B7%E5%BA%95%E3%82%B1%E3%83%BC%E3%83%96%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0109",
    "term": "ドローン（無人航空機）",
    "reading": "ドローン",
    "text": "人が乗っていない航空機の総称。ドローンとも呼ばれ、空撮や測量、荷物の配送実験などに使われる。遠隔操作や自動飛行で動く。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%84%A1%E4%BA%BA%E8%88%AA%E7%A9%BA%E6%A9%9F",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0110",
    "term": "5G",
    "reading": null,
    "text": "4Gの次世代にあたる携帯通信の規格。高速・大容量に加えて、遅延が小さいことや多数の機器を同時につなげることが特徴とされる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%AC%AC5%E4%B8%96%E4%BB%A3%E7%A7%BB%E5%8B%95%E9%80%9A%E4%BF%A1%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0111",
    "term": "統合開発環境（IDE）",
    "reading": "とうごうかいはつかんきょう",
    "text": "プログラム開発に必要な道具（エディタ、実行、間違い探しなど）をひとつにまとめたソフトウェア。IDEとも呼ばれ、開発作業を効率化する。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%B5%B1%E5%90%88%E9%96%8B%E7%99%BA%E7%92%B0%E5%A2%83",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0112",
    "term": "過学習",
    "reading": "かがくしゅう",
    "text": "AIが学習用のデータに合わせすぎて、新しいデータではうまく予測できなくなる状態。暗記はできたが応用が利かない、というイメージ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%81%8E%E5%89%B0%E9%81%A9%E5%90%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0113",
    "term": "量子暗号",
    "reading": "りょうしあんごう",
    "text": "量子力学の性質を利用して、盗み見を検知できる暗号通信の技術。誰かが途中で盗聴すると痕跡が残るため、安全性の高い通信が期待されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%87%8F%E5%AD%90%E6%9A%97%E5%8F%B7",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0114",
    "term": "電子ペーパー",
    "reading": "でんしペーパー",
    "text": "紙のように見やすく、表示内容を電気的に書き換えられる表示媒体。電子書籍リーダーなどで使われ、表示の保持に電力をほとんど使わない。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E3%83%9A%E3%83%BC%E3%83%91%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0115",
    "term": "電子マネー",
    "reading": "でんしマネー",
    "text": "現金の代わりに、電子的なデータで支払う仕組み。交通系ICカードやスマホ決済が代表例で、小銭なしで素早く支払えるのが利点。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E3%83%9E%E3%83%8D%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0116",
    "term": "電子決済",
    "reading": "でんしけっさい",
    "text": "商品やサービスの代金を、現金ではなく電子的なデータのやり取りで支払う仕組み。クレジットカードやQRコード決済、電子マネーなどが含まれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E6%B1%BA%E6%B8%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0117",
    "term": "NFT（非代替性トークン）",
    "reading": null,
    "text": "ブロックチェーン上に記録される、替えのきかない唯一無二のデジタルデータ。デジタルアートやゲームアイテムの「本物証明」のような使われ方をする。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9D%9E%E4%BB%A3%E6%9B%BF%E6%80%A7%E3%83%88%E3%83%BC%E3%82%AF%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0118",
    "term": "顔認識",
    "reading": "かおにんしき",
    "text": "カメラの画像から顔を検出し、誰であるかを識別する技術。スマホのロック解除や空港の本人確認などに使われる一方、プライバシーの議論もある。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%A1%94%E8%AA%8D%E8%AD%98%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0119",
    "term": "CAPTCHA",
    "reading": null,
    "text": "ウェブサイトで「人間かどうか」を確かめるテスト。ゆがんだ文字を読ませたり、信号機の画像を選ばせたりして、自動プログラム（ボット）による悪用を防ぐ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CAPTCHA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0120",
    "term": "CSIRT",
    "reading": null,
    "text": "企業や組織の中で、情報セキュリティの事故（インシデント）に対応する専門チーム。ウイルス感染などが起きたときに被害を抑え、復旧や原因調査を行う。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CSIRT",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0121",
    "term": "DDoS攻撃",
    "reading": null,
    "text": "大量のコンピュータから一斉にアクセスを送りつけて、サーバやサービスを止めてしまう攻撃。DoS攻撃を分散して大規模に行うもので、防御が難しい。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DoS%E6%94%BB%E6%92%83",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0122",
    "term": "DNSスプーフィング",
    "reading": null,
    "text": "ドメイン名とIPアドレスの対応表（DNS）を書き換えて、利用者を偽のサイトへ誘導する攻撃。本物そっくりの偽サイトで情報を盗む手口につながる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DNS%E3%82%B9%E3%83%97%E3%83%BC%E3%83%95%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0123",
    "term": "GDPR（EU一般データ保護規則）",
    "reading": null,
    "text": "EU（欧州連合）で個人データを守るための厳しい法律。企業にデータの扱い方の説明や同意取得を求め、違反すると高額な制裁金が科される。世界中の企業に影響する。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/EU%E4%B8%80%E8%88%AC%E3%83%87%E3%83%BC%E3%82%BF%E4%BF%9D%E8%AD%B7%E8%A6%8F%E5%89%87",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0124",
    "term": "OAuth",
    "reading": null,
    "text": "「このアプリに、自分のアカウントの一部へのアクセスを許可する」仕組みの標準規格。パスワードを渡さずに、限られた権限だけを安全に委ねられる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/OAuth",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0125",
    "term": "OSINT",
    "reading": null,
    "text": "公開されている情報を集めて分析し、役立つ情報にまとめる手法。ニュースやSNS、公開データなど、誰でも見られる情報だけを使うのが特徴。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%97%E3%83%B3%E3%83%BB%E3%82%BD%E3%83%BC%E3%82%B9%E3%83%BB%E3%82%A4%E3%83%B3%E3%83%86%E3%83%AA%E3%82%B8%E3%82%A7%E3%83%B3%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0126",
    "term": "Tor",
    "reading": null,
    "text": "通信の経路を何重にも暗号化して、誰がどこへアクセスしたかを分かりにくくする匿名通信の仕組み。玉ねぎ（Onion）のように層が重なる構造が名前の由来。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Tor",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0127",
    "term": "TLS",
    "reading": null,
    "text": "インターネット通信を暗号化するための代表的なプロトコル。相手が本物かの確認や、内容の盗み見・改ざんの検出を行う。HTTPSの「S」の正体はこれ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Transport_Layer_Security",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0128",
    "term": "アドウェア",
    "reading": null,
    "text": "広告を表示することで無料になっているソフトウェア。なかには利用者に知らせず情報を集める悪質なものもあり、マルウェアと紙一重の場合がある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%89%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0129",
    "term": "エクスプロイト",
    "reading": null,
    "text": "ソフトウェアの弱点（脆弱性）を突いて攻撃するための具体的な手段やコードのこと。弱点が「穴」だとすれば、それを利用する「道具」にあたる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%AF%E3%82%B9%E3%83%97%E3%83%AD%E3%82%A4%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0130",
    "term": "エンドツーエンド暗号化",
    "reading": null,
    "text": "送る人と受け取る人だけが内容を読める暗号化の方式。途中のサーバ運営者でも中身を見られないため、メッセージアプリのプライバシー保護に使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%B3%E3%83%89%E3%83%84%E3%83%BC%E3%82%A8%E3%83%B3%E3%83%89%E6%9A%97%E5%8F%B7%E5%8C%96",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0131",
    "term": "キーロガー",
    "reading": null,
    "text": "キーボードの入力を記録するソフトウェアや装置。悪用されるとパスワードやカード番号が盗まれる。業務用の監視目的で使われる場合もある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%BC%E3%83%AD%E3%82%AC%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0132",
    "term": "クリックジャッキング",
    "reading": null,
    "text": "透明なボタンや偽の画面を重ねて、利用者に意図しないクリックをさせる攻撃。見えているボタンと実際に押されるボタンが違う、という騙し方。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%82%B8%E3%83%A3%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0133",
    "term": "クリプトジャッキング",
    "reading": null,
    "text": "他人のコンピュータを無断で使って暗号資産のマイニング（採掘計算）を行う行為。感染するとパソコンが重くなり、電気代も被害者が負担することになる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AA%E3%83%97%E3%83%88%E3%82%B8%E3%83%A3%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0134",
    "term": "クロスサイトスクリプティング（XSS）",
    "reading": null,
    "text": "ウェブサイトの弱点を突いて悪意あるスクリプトを埋め込み、見た人のブラウザで実行させる攻撃。情報の窃取やなりすましに使われる、代表的なウェブ攻撃。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%82%B9%E3%82%B5%E3%82%A4%E3%83%88%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0135",
    "term": "サイバーセキュリティ",
    "reading": null,
    "text": "コンピュータやネットワークの世界における安全を守ること全般。攻撃からシステムや情報を守る技術・対策・運用の総称として使われる言葉。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%A4%E3%83%90%E3%83%BC%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0136",
    "term": "サイバー戦争",
    "reading": "サイバーせんそう",
    "text": "国家や組織が、インターネットを通じて敵の情報システムを攻撃する行為。インフラの停止や情報の窃取など、現実の戦争と結びつく形で行われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%A4%E3%83%90%E3%83%BC%E6%88%A6%E4%BA%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0137",
    "term": "サポート詐欺",
    "reading": "サポートさぎ",
    "text": "「ウイルスに感染しました」という偽の警告画面を表示し、偽のサポート窓口へ電話させてお金を騙し取る詐欺。日本の特殊詐欺の手口のひとつ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E8%A9%90%E6%AC%BA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0138",
    "term": "シャドーIT",
    "reading": null,
    "text": "会社の管理者が把握していないのに、従業員が業務で使っている私物の機器やクラウドサービスのこと。便利な反面、情報漏洩の入り口になりやすい。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A3%E3%83%89%E3%83%BCIT",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0139",
    "term": "ショルダーハッキング",
    "reading": null,
    "text": "ATMやスマホで暗証番号を入力する様子を、肩越しに盗み見る手口。ハイテクでない古典的な方法だが、単純で効果的な情報の盗み方。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A7%E3%83%AB%E3%83%80%E3%83%BC%E3%83%8F%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0140",
    "term": "シングルサインオン",
    "reading": null,
    "text": "一度のログインで、複数のサービスを続けて使えるようにする仕組み。SSOとも呼ばれる。パスワードを使い回さずに済み、管理も楽になる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%B3%E3%82%B0%E3%83%AB%E3%82%B5%E3%82%A4%E3%83%B3%E3%82%AA%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0141",
    "term": "スケアウェア",
    "reading": null,
    "text": "「危険です！」と恐怖をあおって、お金や個人情報を騙し取る悪質なソフトウェア。偽のセキュリティソフトを買わせる手口が代表的。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%82%B1%E3%82%A2%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0142",
    "term": "スパイウェア",
    "reading": null,
    "text": "利用者の情報を、本人の意図しない形で集めて外部へ送信する悪質なソフトウェア。閲覧履歴や入力内容が、知らないうちに筒抜けになる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%91%E3%82%A4%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0143",
    "term": "スパムメール",
    "reading": null,
    "text": "受信者の意向を無視して、無差別に大量に送りつけられる迷惑なメッセージ。広告や詐欺の誘導が多く、メールだけでなくSNSにも広がっている。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%91%E3%83%A0_(%E3%83%A1%E3%83%BC%E3%83%AB)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0144",
    "term": "セッションハイジャック",
    "reading": null,
    "text": "ログイン中の一連の通信（セッション）を乗っ取る攻撃。ログイン状態を示す情報を盗まれると、パスワードなしでなりすまされてしまう。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%8F%E3%82%A4%E3%82%B8%E3%83%A3%E3%83%83%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0145",
    "term": "ソルト",
    "reading": null,
    "text": "パスワードをハッシュ化して保存するときに混ぜる、ランダムな文字列。同じパスワードでも保存結果が人によって変わり、解析を難しくする工夫。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%AB%E3%83%88_(%E6%9A%97%E5%8F%B7)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0146",
    "term": "タイポスクワッティング",
    "reading": null,
    "text": "有名サイトのURLの打ち間違い（タイポ）を狙って、似たアドレスの偽サイトを用意する手口。うっかり間違えた利用者を偽サイトへ導く。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%82%A4%E3%83%9D%E3%82%B9%E3%82%AF%E3%83%AF%E3%83%83%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0147",
    "term": "ダークパターン",
    "reading": null,
    "text": "利用者を騙して意図しない行動をさせる、巧妙に設計された画面デザイン。解約しにくいボタン配置や、紛らわしい同意画面などが例として挙げられる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%BC%E3%82%AF%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0148",
    "term": "ドライブバイダウンロード",
    "reading": null,
    "text": "ウェブサイトを見ただけで、利用者に気づかれないよう悪質なソフトウェアをダウンロードさせる攻撃。ブラウザや関連ソフトの弱点が悪用される。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%A9%E3%82%A4%E3%83%96%E3%83%90%E3%82%A4%E3%83%80%E3%82%A6%E3%83%B3%E3%83%AD%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0149",
    "term": "ネットワークセキュリティ",
    "reading": null,
    "text": "コンピュータネットワークを不正アクセスなどから守るための方針や対策の総称。通信の監視やアクセス制限などを組み合わせて守る。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AF%E3%83%BB%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0150",
    "term": "ハッカー",
    "reading": null,
    "text": "コンピュータについて高度な技術的知識を持つ人のこと。本来は悪者を指す言葉ではなく、悪用する人は区別して「クラッカー」と呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%83%E3%82%AB%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0151",
    "term": "ハニーポット",
    "reading": null,
    "text": "わざと攻撃されやすい機器をおとりとして公開し、攻撃者をおびき寄せて手口を分析する仕組み。蜂蜜の壺でクマを誘うイメージが名前の由来。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%8B%E3%83%BC%E3%83%9D%E3%83%83%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0152",
    "term": "バグ報奨金（バグバウンティ）",
    "reading": null,
    "text": "製品の脆弱性を見つけて報告した人に、企業が報奨金を払う制度。外部の専門家に「穴探し」を協力してもらうことで、事故を未然に防ぐ狙いがある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%84%86%E5%BC%B1%E6%80%A7%E5%A0%B1%E5%A5%A8%E9%87%91%E5%88%B6%E5%BA%A6",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0153",
    "term": "バッファオーバーフロー",
    "reading": null,
    "text": "プログラムが用意した保存領域（バッファ）を超えるデータを書き込み、メモリを壊してしまう現象や不具合。昔から攻撃に悪用される代表的な弱点。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%83%E3%83%95%E3%82%A1%E3%82%AA%E3%83%BC%E3%83%90%E3%83%BC%E3%83%95%E3%83%AD%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0154",
    "term": "パスキー",
    "reading": null,
    "text": "パスワードに代わる新しいログインの仕組み。公開鍵暗号と指紋・顔認証などを組み合わせ、釣りサイトにパスワードを盗まれる心配がないのが強み。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%82%B9%E3%82%AD%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0155",
    "term": "パスワード",
    "reading": null,
    "text": "本人確認のために入力する、秘密の文字列（合言葉）。文字・数字・記号の組み合わせで作られ、他の人に知られるとなりすましの危険がある。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%82%B9%E3%83%AF%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0156",
    "term": "パスワードリスト攻撃",
    "reading": "パスワードリストこうげき",
    "text": "どこかから漏れたIDとパスワードのリストを使い、他のサービスへのログインを片端から試す攻撃。パスワードの使い回しが被害を広げる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AC%E3%83%87%E3%83%B3%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%BB%E3%82%B9%E3%82%BF%E3%83%83%E3%83%95%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0157",
    "term": "ファジング",
    "reading": null,
    "text": "プログラムにランダムや異常なデータを大量に入力して、不具合が起きないか自動で試すテスト手法。思いがけない入力で弱点を見つけるのに役立つ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%82%B8%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0158",
    "term": "プライバシー",
    "reading": null,
    "text": "自分の私生活や個人の情報を、他人に知られたり干渉されたりしない権利。ネット時代には、自分の情報の訂正や削除を求める権利としても議論される。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%A9%E3%82%A4%E3%83%90%E3%82%B7%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0159",
    "term": "プロキシ",
    "reading": null,
    "text": "内部ネットワークとインターネットの間に立つ「代理」のサーバ。アクセスを中継することで、通信の高速化や安全性の確保に役立つ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AD%E3%82%AD%E3%82%B7",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0160",
    "term": "リバースエンジニアリング",
    "reading": null,
    "text": "製品やソフトウェアを解析して、構造や動作の仕組みを明らかにする技術。互換品の開発や、マルウェアの解析などに使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%90%E3%83%BC%E3%82%B9%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2%E3%83%AA%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0161",
    "term": "ルートキット",
    "reading": null,
    "text": "侵入者がコンピュータへの不正なアクセスを維持するために使う道具一式。自分の痕跡やファイルを隠す機能を持ち、発見を難しくする。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AB%E3%83%BC%E3%83%88%E3%82%AD%E3%83%83%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0162",
    "term": "レインボーテーブル",
    "reading": null,
    "text": "パスワードのハッシュ値から元のパスワードを逆算するために、あらかじめ計算しておいた対応表。保存方法が甘いと、これでパスワードが暴かれてしまう。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%A4%E3%83%B3%E3%83%9C%E3%83%BC%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0163",
    "term": "ワンタイムパスワード",
    "reading": null,
    "text": "一度だけ使える使い捨てのパスワード。ログインのたびに新しいものが発行されるため、盗み見られても再利用できないのが強み。OTPとも呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%B3%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%91%E3%82%B9%E3%83%AF%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0164",
    "term": "中間者攻撃",
    "reading": "ちゅうかんしゃこうげき",
    "text": "通信する2者の間に攻撃者が割り込み、会話を盗み聞きしたり改ざんしたりする攻撃。当事者同士は直接話しているつもりでも、実際は全て筒抜けになる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%B8%AD%E9%96%93%E8%80%85%E6%94%BB%E6%92%83",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0165",
    "term": "侵入検知システム",
    "reading": "しんにゅうけんちシステム",
    "text": "ネットワークやシステムを監視し、不正侵入の兆候を見つけて管理者に知らせる仕組み。IDSとも呼ばれ、防止まで行うものはIPSと呼ばれる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%BE%B5%E5%85%A5%E6%A4%9C%E7%9F%A5%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0166",
    "term": "公開鍵基盤",
    "reading": "こうかいかぎきばん",
    "text": "公開鍵が「本当にその人のものか」を保証するための社会的な仕組み。PKIとも呼ばれ、電子証明書や電子署名を信頼できるものにする土台。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%AC%E9%96%8B%E9%8D%B5%E5%9F%BA%E7%9B%A4",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0167",
    "term": "公開鍵証明書",
    "reading": "こうかいかぎしょうめいしょ",
    "text": "公開鍵とその持ち主が同一であることを証明する電子的な証明書。デジタル証明書とも呼ばれ、ウェブサイトの身元確認などに使われる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%AC%E9%96%8B%E9%8D%B5%E8%A8%BC%E6%98%8E%E6%9B%B8",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0168",
    "term": "共通脆弱性識別子（CVE）",
    "reading": "きょうつうぜいじゃくせいしきべつし",
    "text": "公表されたソフトウェアの脆弱性ひとつひとつに付けられる共通の番号。「CVE-」で始まるIDで、世界中の人が同じ弱点を同じ名前で指せるようにする仕組み。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%B1%E9%80%9A%E8%84%86%E5%BC%B1%E6%80%A7%E8%AD%98%E5%88%A5%E5%AD%90",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0169",
    "term": "共通鍵暗号",
    "reading": "きょうつうかぎあんごう",
    "text": "暗号化と復号に同じ鍵を使う暗号方式。処理が速いのが長所で、ファイルの暗号化などに使われる。鍵をどう安全に相手へ渡すかが課題になる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%B1%E9%80%9A%E9%8D%B5%E6%9A%97%E5%8F%B7",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0170",
    "term": "多層防御",
    "reading": "たそうぼうぎょ",
    "text": "ひとつの対策に頼らず、複数の防御を重ねて守る考え方。ひとつ突破されても次で止める、という発想で、情報セキュリティの基本戦略のひとつ。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%A4%9A%E5%B1%A4%E9%98%B2%E5%BE%A1_(%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0171",
    "term": "情報漏洩",
    "reading": "じょうほうろうえい",
    "text": "外に出てはいけない情報が、何らかの原因で外部に漏れてしまうこと。攻撃だけでなく、誤送信や紛失のような人為的ミスでも起こる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%83%85%E5%A0%B1%E6%BC%8F%E6%B4%A9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0172",
    "term": "水飲み場型攻撃",
    "reading": "みずのみばがたこうげき",
    "text": "標的の人がよく訪れるウェブサイトを改ざんし、訪れたところを感染させる攻撃。動物が水飲み場に集まる習性を、ライオンが待ち伏せする様子に例えた名前。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E9%A3%B2%E3%81%BF%E5%A0%B4%E5%9E%8B%E6%94%BB%E6%92%83",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0173",
    "term": "認証局",
    "reading": "にんしょうきょく",
    "text": "公開鍵証明書を発行する、信頼できる第三者機関。CAとも呼ばれる。証明書があることで、通信相手が本物だと確認できるようになる。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%AA%8D%E8%A8%BC%E5%B1%80",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0174",
    "term": "電子透かし",
    "reading": "でんしすかし",
    "text": "画像や音楽などのデータに、目に見えない形で情報を埋め込む技術。著作権者の情報を入れておき、不正コピーの追跡などに使う。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E9%80%8F%E3%81%8B%E3%81%97",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w2-0175",
    "term": "DMZ（非武装地帯）",
    "reading": null,
    "text": "外部ネットワークと内部ネットワークの間に設ける緩衝地帯。公開サーバをここに置くことで、攻撃されても内部の重要なシステムへ直接届かないようにする。",
    "category": "セキュリティ",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9D%9E%E6%AD%A6%E8%A3%85%E5%9C%B0%E5%B8%AF_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3)",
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
    "id": "w3-wiki-0175",
    "term": "ヘルプデスク",
    "reading": null,
    "text": "製品やサービスの使い方やトラブルについて、利用者からの問い合わせに対応する窓口業務。電話やメール、チャットなどで支援する。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/ヘルプデスク",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0001",
    "term": "ビットレート",
    "reading": null,
    "text": "1秒間に送れるデータの量を表し、単位はbps。大きいほど音声や映像を高品質にできるが、その分通信量も増える。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%83%83%E3%83%88%E3%83%AC%E3%83%BC%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0002",
    "term": "キャッシュ",
    "reading": null,
    "text": "よく使うデータを手近な場所に一時保管し、次に使うとき速く取り出せる仕組み。CPUやブラウザなど幅広く使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%A3%E3%83%83%E3%82%B7%E3%83%A5_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0003",
    "term": "フラッシュメモリ",
    "reading": null,
    "text": "電源を切ってもデータが消えないメモリ。USBメモリやSSD、スマートフォンの保存領域などに使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%A9%E3%83%83%E3%82%B7%E3%83%A5%E3%83%A1%E3%83%A2%E3%83%AA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0004",
    "term": "ルータ",
    "reading": null,
    "text": "家庭や会社のネットワークとインターネットをつなぎ、データの行き先を振り分ける機器。Wi-Fi機能を持つ製品も多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AB%E3%83%BC%E3%82%BF%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0005",
    "term": "ハードディスク",
    "reading": null,
    "text": "磁気を使ってデータを記録する大容量の保存装置。パソコン内のデータを長期間保存する役割を担ってきた。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%BC%E3%83%89%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF%E3%83%89%E3%83%A9%E3%82%A4%E3%83%96",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0006",
    "term": "光ディスク",
    "reading": "ひかりディスク",
    "text": "レーザー光で読み書きする円盤状の記録媒体の総称。CDやDVD、Blu-ray Discなどが代表例である。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%89%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0007",
    "term": "磁気ディスク",
    "reading": "じきディスク",
    "text": "磁気の性質を利用してデータを記録する円盤状の媒体。ハードディスクやフロッピーディスクがこれに当たる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%A3%81%E6%B0%97%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0008",
    "term": "バーコード",
    "reading": null,
    "text": "太さの違う線の並びで情報を表す仕組み。商品の種類や価格を読み取るために、レジや在庫管理の現場で使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%BC%E3%82%B3%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0009",
    "term": "アイコン",
    "reading": null,
    "text": "ファイルやアプリを小さな絵で表したもの。文字を読まなくても、見た目で直感的に操作できるよう工夫されている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0010",
    "term": "DVD",
    "reading": null,
    "text": "CDの後継として登場した光ディスク。大容量を生かして、映画などの映像ソフトを収める媒体として普及した。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/DVD",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0011",
    "term": "ポータブルコンピュータ",
    "reading": null,
    "text": "持ち運んで使えるコンピュータの総称。ノートパソコンが代表例で、場所を選ばず作業できることが特長。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%96%E3%83%AB%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0012",
    "term": "ソフトウェア",
    "reading": null,
    "text": "コンピュータを動かすプログラムや関連する文書の総称。機械そのものであるハードウェアと対比される言葉。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%95%E3%83%88%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0013",
    "term": "ダウンロード",
    "reading": null,
    "text": "ネットワークを通じて、ほかのコンピュータにあるデータを自分の機器へ取り込むこと。反対の操作はアップロード。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%80%E3%82%A6%E3%83%B3%E3%83%AD%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0014",
    "term": "キーボード",
    "reading": null,
    "text": "文字や記号を入力するための装置。キーを押すと、対応する文字や命令がコンピュータに送られる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%BC%E3%83%9C%E3%83%BC%E3%83%89_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "wnr-0015",
    "term": "マウス",
    "reading": null,
    "text": "手で動かして画面上のポインタを操作する入力装置。クリックやドラッグで直感的に操作できるのが特長。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%A6%E3%82%B9_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0001",
    "term": "拡散モデル",
    "reading": "かくさんモデル",
    "text": "ノイズだらけの画像から少しずつノイズを取り除くことで、新しい画像を作り出す生成AIの仕組み。画像生成AIの主流の方式。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%8B%A1%E6%95%A3%E3%83%A2%E3%83%87%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0002",
    "term": "音声合成",
    "reading": "おんせいごうせい",
    "text": "人間の声をコンピュータで人工的に作り出す技術。読み上げソフトや音声案内、バーチャルキャラクターの声などに使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E9%9F%B3%E5%A3%B0%E5%90%88%E6%88%90",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0003",
    "term": "画像生成AI",
    "reading": "がぞうせいせいエーアイ",
    "text": "文章で指示を出すと、それに沿った絵や写真のような画像を作り出すAI。デザインやイラスト制作の現場で活用が広がっている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%BA%BA%E5%B7%A5%E7%9F%A5%E8%83%BD%E3%82%A2%E3%83%BC%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0004",
    "term": "物体検出",
    "reading": "ぶったいけんしゅつ",
    "text": "画像や映像の中から、人や車などの対象を見つけて位置を示す技術。防犯カメラの分析や自動運転の周囲認識に使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%89%A9%E4%BD%93%E6%A4%9C%E5%87%BA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0005",
    "term": "スマートシティ",
    "reading": null,
    "text": "ITや先端技術を使って交通・エネルギー・防災などを効率化し、住みやすく持続可能な都市を目指す取り組み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%82%B7%E3%83%86%E3%82%A3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0006",
    "term": "Society 5.0",
    "reading": null,
    "text": "仮想空間と現実社会を高度に結び付け、経済発展と社会課題の解決を両立させる社会の姿。日本政府が提唱する未来像。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%82%B5%E3%82%A8%E3%83%86%E3%82%A3%E3%83%BC5.0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0007",
    "term": "グループウェア",
    "reading": null,
    "text": "組織の中で予定の共有や連絡、文書の共同編集などをまとめて行えるソフトウェア。チームの業務効率化に使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%A9%E3%83%9C%E3%83%AC%E3%83%BC%E3%83%86%E3%82%A3%E3%83%96%E3%82%BD%E3%83%95%E3%83%88%E3%82%A6%E3%82%A7%E3%82%A2",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0008",
    "term": "クラウドソーシング",
    "reading": null,
    "text": "インターネットを通じて不特定多数の人に仕事を発注する仕組み。デザインやアンケート、データ入力など幅広く利用される。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E3%82%BD%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0009",
    "term": "CAD",
    "reading": null,
    "text": "コンピュータで設計図を描くためのソフトや技術の総称。建築や機械の設計で、正確な図面づくりと修正を助ける。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/CAD",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0010",
    "term": "ゲームエンジン",
    "reading": null,
    "text": "ゲーム開発に必要な描画や物理演算などの共通機能をまとめた土台。使うことで一から作らずにゲームを開発できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0011",
    "term": "レイトレーシング",
    "reading": null,
    "text": "光の反射や屈折を物理的にたどって映像を描く手法。映画やゲームで、現実に近いリアルな質感を表現できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%A4%E3%83%88%E3%83%AC%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0012",
    "term": "ソーシャル・ネットワーキング・サービス",
    "reading": null,
    "text": "インターネット上で人と人がつながり、交流や情報発信ができるサービス。略してSNSと呼ばれ、XやInstagramなどが代表例。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%BB%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%BB%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0013",
    "term": "RSS",
    "reading": null,
    "text": "ウェブサイトの更新情報をまとめて受け取るための仕組み。多数のサイトの新着記事を効率よくチェックできる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/RSS",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0014",
    "term": "GraphQL",
    "reading": null,
    "text": "Web APIのための問い合わせ言語。必要なデータだけを指定して取得できるため、無駄な通信を減らせるのが特長。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/GraphQL",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0015",
    "term": "WebSocket",
    "reading": null,
    "text": "ブラウザとサーバがつながりっぱなしで双方向にデータをやり取りする通信方式。チャットや速報など即時性が要る場面で使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/WebSocket",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0016",
    "term": "YAML",
    "reading": null,
    "text": "設定ファイルなどによく使われる、データを文字で書き表すための形式。人間にとって読みやすく書かれているのが特長。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/YAML",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0017",
    "term": "Markdown",
    "reading": null,
    "text": "記号を使って見出しや箇条書きを表す、軽量な文章の書き方のルール。技術文書やメモ書きに広く使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Markdown",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0018",
    "term": "Web3",
    "reading": null,
    "text": "ブロックチェーン技術を基盤に、利用者同士が直接つながる分散型のウェブを目指す考え方。Web 3.0とも呼ばれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Web3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0019",
    "term": "衛星インターネット",
    "reading": "えいせいインターネット",
    "text": "人工衛星を経由してインターネットにつなぐ仕組み。山間部や海上など、回線を引きにくい場所でも通信できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%A1%9B%E6%98%9F%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%8D%E3%83%83%E3%83%88%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0020",
    "term": "メッシュネットワーク",
    "reading": null,
    "text": "多数の機器が網の目のようにつながり、データを中継し合う通信の形。一部が故障しても迂回して通信を続けやすい。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%83%E3%82%B7%E3%83%A5%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0021",
    "term": "グリッドコンピューティング",
    "reading": null,
    "text": "ネットワークでつないだ多数のコンピュータを束ね、大きな計算を分担して処理する技術。研究分野の大規模計算で使われた。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AA%E3%83%83%E3%83%89%E3%83%BB%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0022",
    "term": "コンピュータ・クラスター",
    "reading": null,
    "text": "複数のコンピュータをつないで、全体を1台の強力なシステムのように働かせる仕組み。サーバの処理能力や信頼性を高める。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF%E3%83%BB%E3%82%AF%E3%83%A9%E3%82%B9%E3%82%BF%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0023",
    "term": "フェイルオーバー",
    "reading": null,
    "text": "機器やシステムに障害が起きたとき、待機していた予備へ自動で切り替えてサービスを止めない仕組み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%82%A4%E3%83%AB%E3%82%AA%E3%83%BC%E3%83%90%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0024",
    "term": "LiDAR",
    "reading": null,
    "text": "レーザー光を当てて跳ね返るまでの時間から、周囲の形や距離を測る技術。自動運転車が周囲を把握する目として使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/LIDAR",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0025",
    "term": "マイクロコントローラ",
    "reading": null,
    "text": "CPUやメモリなどを1つの小さなチップにまとめた部品。家電や自動車など、機器の制御に幅広く組み込まれている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0026",
    "term": "センサ",
    "reading": null,
    "text": "温度や光、動きなどの変化を感じ取って電気信号に変える部品。スマホの傾き検知から工場の監視まで幅広く使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%83%B3%E3%82%B5",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0027",
    "term": "ICカード",
    "reading": "アイシーカード",
    "text": "小さなICチップを埋め込んだカード。交通系ICカードやキャッシュカードなど、本人確認や支払いに広く使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/IC%E3%82%AB%E3%83%BC%E3%83%89",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0028",
    "term": "ファクトチェック",
    "reading": null,
    "text": "広まっている情報が本当に正しいかを検証する取り組み。SNS時代の誤情報やデマへの対策として注目されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%82%AF%E3%83%88%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0029",
    "term": "エコーチェンバー",
    "reading": null,
    "text": "SNSなどで自分と似た意見ばかりに触れ、考えが偏っていく現象。部屋の中で声が反響する様子になぞらえた言葉。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%B3%E3%83%BC%E3%83%81%E3%82%A7%E3%83%B3%E3%83%90%E3%83%BC%E7%8F%BE%E8%B1%A1",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0030",
    "term": "クリエイティブ・コモンズ",
    "reading": null,
    "text": "作品の作者が「条件つきで使ってよい」と意思表示できる仕組みを提供する国際組織。写真や文章の共有を広げた。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AA%E3%82%A8%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%83%BB%E3%82%B3%E3%83%A2%E3%83%B3%E3%82%BA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0031",
    "term": "ウォーターフォールモデル",
    "reading": null,
    "text": "開発を要件定義から設計、実装、テストへと順番に進める手法。滝の水が上から下へ流れるように工程が進むのが名前の由来。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A9%E3%83%BC%E3%82%BF%E3%83%BC%E3%83%95%E3%82%A9%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%A2%E3%83%87%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0032",
    "term": "コードレビュー",
    "reading": null,
    "text": "書いたプログラムを他の人が読み、誤りや分かりにくい点を指摘し合う作業。品質を高め、知識を共有する効果がある。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%83%93%E3%83%A5%E3%83%BC",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0033",
    "term": "バージョン管理",
    "reading": "バージョンかんり",
    "text": "ファイルの変更履歴を記録し、いつでも過去の状態に戻したり、誰が何を変えたかを確認したりできる仕組み。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%BC%E3%82%B8%E3%83%A7%E3%83%B3%E7%AE%A1%E7%90%86%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0034",
    "term": "パッケージ管理システム",
    "reading": null,
    "text": "ソフトウェアの導入や更新、削除をまとめて管理する仕組み。必要な関連部品も自動でそろえてくれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%83%E3%82%B1%E3%83%BC%E3%82%B8%E7%AE%A1%E7%90%86%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0035",
    "term": "デスクトップ環境",
    "reading": "デスクトップかんきょう",
    "text": "ウィンドウやアイコンなど、画面の見た目と操作の基本部分を提供するソフトウェアの集まり。使い心地を左右する。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%B9%E3%82%AF%E3%83%88%E3%83%83%E3%83%97%E7%92%B0%E5%A2%83",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0036",
    "term": "ワードプロセッサ",
    "reading": null,
    "text": "文書を作成・編集するためのソフトウェア。文字の装飾や印刷レイアウトの調整ができ、略してワープロとも呼ばれる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%BC%E3%83%89%E3%83%97%E3%83%AD%E3%82%BB%E3%83%83%E3%82%B5",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0037",
    "term": "テキストエディタ",
    "reading": null,
    "text": "文字だけのファイルを作成・編集するソフトウェア。プログラムを書くときの基本道具の一つで、軽快に動くのが特長。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%82%A8%E3%83%87%E3%82%A3%E3%82%BF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0038",
    "term": "ウェブメール",
    "reading": null,
    "text": "ブラウザ上で使う電子メールサービス。専用ソフトを入れなくても、どの端末からでもメールを確認できる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Web%E3%83%A1%E3%83%BC%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0039",
    "term": "ハイパーテキスト",
    "reading": null,
    "text": "文章の中にリンクを埋め込み、関連する文書へ次々とたどれる仕組み。Webページ同士をつなぐ基本的な考え方。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%82%A4%E3%83%91%E3%83%BC%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0040",
    "term": "マークアップ言語",
    "reading": "マークアップげんご",
    "text": "文章の見出しや段落などの構造をタグで示すための言語。HTMLが代表例で、Webページの骨組みを作るのに使われる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%BC%E3%82%AF%E3%82%A2%E3%83%83%E3%83%97%E8%A8%80%E8%AA%9E",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0041",
    "term": "PDF",
    "reading": null,
    "text": "どの機器でも同じ見た目で文書を表示・印刷できるファイル形式。公的文書や説明書の配布に広く使われている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/Portable_Document_Format",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0042",
    "term": "ベクターグラフィックス",
    "reading": null,
    "text": "図形を点や線の計算式で表す画像形式。どれだけ拡大しても輪郭がぼやけないため、ロゴやアイコンの制作に向いている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%82%AF%E3%82%BF%E3%83%BC%E7%94%BB%E5%83%8F",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0043",
    "term": "コーデック",
    "reading": null,
    "text": "音声や映像のデータを圧縮したり元に戻したりする技術やプログラム。動画配信や通話を軽くするために欠かせない。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%BC%E3%83%87%E3%83%83%E3%82%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0044",
    "term": "スループット",
    "reading": null,
    "text": "単位時間に処理できるデータ量や仕事量のこと。回線の実質的な速さや、システムの処理能力を表す指標になる。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%AB%E3%83%BC%E3%83%97%E3%83%83%E3%83%88",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0045",
    "term": "ゲートウェイ",
    "reading": null,
    "text": "ルールの異なるネットワーク同士をつなぐ中継地点。異なる通信方式の間を取り持ち、データを行き来させる役割を持つ。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%B2%E3%83%BC%E3%83%88%E3%82%A6%E3%82%A7%E3%82%A4",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0046",
    "term": "中央銀行デジタル通貨",
    "reading": "ちゅうおうぎんこうデジタルつうか",
    "text": "国の中央銀行が発行するデジタル形式のお金。現金や民間サービスと異なる公的なデジタル決済手段として各国で検討されている。",
    "category": "現代",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%B8%AD%E5%A4%AE%E9%8A%80%E8%A1%8C%E7%99%BA%E8%A1%8C%E3%83%87%E3%82%B8%E3%82%BF%E3%83%AB%E9%80%9A%E8%B2%A8",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0047",
    "term": "ワークステーション",
    "reading": null,
    "text": "研究や設計など高度な作業のために作られた高性能なコンピュータ。一般向けより処理能力や信頼性が重視される。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%BC%E3%82%AF%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0048",
    "term": "チェックサム",
    "reading": null,
    "text": "データから計算した確認用の数値。受け取ったデータで同じ計算をして比べることで、通信や保存の誤りを見つけられる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%82%B5%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0049",
    "term": "レジスタ",
    "reading": null,
    "text": "CPUの中にある、最も速く読み書きできる小さな記憶回路。計算の途中の値や次の命令などを一時的に保持する。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%B8%E3%82%B9%E3%82%BF_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0050",
    "term": "キャッシュメモリ",
    "reading": null,
    "text": "CPUと主記憶の間にある高速なメモリ。よく使うデータを置いておくことで、処理の待ち時間を大きく減らす。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%A3%E3%83%83%E3%82%B7%E3%83%A5%E3%83%A1%E3%83%A2%E3%83%AA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0051",
    "term": "16進法",
    "reading": "じゅうろくしんほう",
    "text": "0から9とAからFの16種類の記号で数を表す方法。2進数と相性がよく、色の指定やメモリの内容表示に使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%8D%81%E5%85%AD%E9%80%B2%E6%B3%95",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0052",
    "term": "論理回路",
    "reading": "ろんりかいろ",
    "text": "ANDやORなどの論理演算を行う電子回路。コンピュータ内部の計算や判断は、この回路の組み合わせで実現されている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%AB%96%E7%90%86%E5%9B%9E%E8%B7%AF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0053",
    "term": "イメージスキャナ",
    "reading": null,
    "text": "紙の文書や写真を読み取り、デジタル画像としてコンピュータに取り込む装置。略してスキャナと呼ばれる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%A1%E3%83%BC%E3%82%B8%E3%82%B9%E3%82%AD%E3%83%A3%E3%83%8A",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0054",
    "term": "液晶ディスプレイ",
    "reading": "えきしょうディスプレイ",
    "text": "液晶という素材を使って映像を表示する薄型の画面。消費電力が少なく、テレビやパソコンの画面に広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%B6%B2%E6%99%B6%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0055",
    "term": "有機EL",
    "reading": "ゆうきイーエル",
    "text": "電気を流すと光る有機材料を使った表示技術。薄くできて色が鮮やかなため、スマートフォンやテレビに採用されている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E6%9C%89%E6%A9%9F%E3%82%A8%E3%83%AC%E3%82%AF%E3%83%88%E3%83%AD%E3%83%AB%E3%83%9F%E3%83%8D%E3%83%83%E3%82%BB%E3%83%B3%E3%82%B9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0056",
    "term": "パーソナルコンピュータ",
    "reading": null,
    "text": "個人が使うことを前提にしたコンピュータ。略してパソコンやPCと呼ばれ、仕事から趣味まで幅広く使われている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%BC%E3%82%BD%E3%83%8A%E3%83%AB%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0057",
    "term": "ノートパソコン",
    "reading": null,
    "text": "画面とキーボードが一体になった持ち運べるパソコン。薄型でバッテリーを内蔵し、外出先でも使えるのが特長。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%8E%E3%83%BC%E3%83%88%E3%83%91%E3%82%BD%E3%82%B3%E3%83%B3",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0058",
    "term": "主記憶装置",
    "reading": "しゅきおくそうち",
    "text": "CPUが直接読み書きする記憶装置で、メインメモリとも呼ばれる。電源を切ると内容が消える性質がある。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E4%B8%BB%E8%A8%98%E6%86%B6%E8%A3%85%E7%BD%AE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0059",
    "term": "補助記憶装置",
    "reading": "ほじょきおくそうち",
    "text": "データを長く保存しておくための記憶装置。SSDやハードディスクが代表例で、電源を切っても内容が残る。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%A3%9C%E5%8A%A9%E8%A8%98%E6%86%B6%E8%A3%85%E7%BD%AE",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0060",
    "term": "データベース管理システム",
    "reading": null,
    "text": "大量のデータを効率よく保管・検索・更新するためのソフトウェア。略してDBMSと呼ばれ、多くのサービスの裏側で働く。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%BC%E3%82%BF%E3%83%99%E3%83%BC%E3%82%B9%E7%AE%A1%E7%90%86%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0061",
    "term": "応用情報技術者試験",
    "reading": "おうようじょうほうぎじゅつしゃしけん",
    "text": "情報処理技術者試験の一つで、基本情報より一歩進んだ知識と応用力が問われる国家試験。ITエンジニアの登竜門とされる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%BF%9C%E7%94%A8%E6%83%85%E5%A0%B1%E6%8A%80%E8%A1%93%E8%80%85%E8%A9%A6%E9%A8%93",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0062",
    "term": "知的財産権",
    "reading": "ちてきざいさんけん",
    "text": "発明や作品などの創作物に対する権利の総称。特許権や著作権が含まれ、作った人の利益を守るために認められている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E7%9F%A5%E7%9A%84%E8%B2%A1%E7%94%A3%E6%A8%A9",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0063",
    "term": "ファイル",
    "reading": null,
    "text": "コンピュータでデータを扱うときの基本単位。文書や画像などのデータに名前を付けて、ひとまとまりとして保存する。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0064",
    "term": "テキストファイル",
    "reading": null,
    "text": "文字だけが記録されたファイル。特別なソフトがなくても開けて読めるため、設定ファイルやメモなど幅広く使われる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0065",
    "term": "アーカイブ",
    "reading": null,
    "text": "複数のファイルを一つにまとめたり、古い記録を保管したりすること。圧縮と組み合わせて使われる場面も多い。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%BC%E3%82%AB%E3%82%A4%E3%83%96_(%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF)",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0066",
    "term": "実行ファイル",
    "reading": "じっこうファイル",
    "text": "コンピュータが直接実行できる形式のプログラムファイル。アプリを起動するときに読み込まれる本体に当たる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%AE%9F%E8%A1%8C%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0067",
    "term": "論理演算",
    "reading": "ろんりえんざん",
    "text": "「かつ」「または」「でない」といった条件の組み合わせを扱う演算。プログラムの条件分岐や回路の動作の基礎になる。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E8%AB%96%E7%90%86%E6%BC%94%E7%AE%97",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0068",
    "term": "フリップフロップ",
    "reading": null,
    "text": "1ビットの情報を保持できる基本的な論理回路。コンピュータのメモリが値を記憶できる仕組みの土台になっている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AA%E3%83%83%E3%83%97%E3%83%95%E3%83%AD%E3%83%83%E3%83%97",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0069",
    "term": "半導体メモリ",
    "reading": "はんどうたいメモリ",
    "text": "半導体の集積回路で作られた記憶装置の総称。主記憶やフラッシュメモリなど、現在のメモリの主流となっている。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%8D%8A%E5%B0%8E%E4%BD%93%E3%83%A1%E3%83%A2%E3%83%AA",
    "license": "CC BY-SA 4.0"
  },
  {
    "id": "w4-0070",
    "term": "光学ドライブ",
    "reading": "こうがくドライブ",
    "text": "CDやDVDなどの光ディスクを読み書きするための装置。レーザー光でディスクの記録面を読み取る仕組みを持つ。",
    "category": "基礎",
    "sourceName": "日本語版 Wikipedia",
    "sourceUrl": "https://ja.wikipedia.org/wiki/%E5%85%89%E5%AD%A6%E3%83%89%E3%83%A9%E3%82%A4%E3%83%96",
    "license": "CC BY-SA 4.0"
  }
];
