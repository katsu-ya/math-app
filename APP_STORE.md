# App Store 申請の下書き（けいさん れんしゅう）

作成：2026-10-28　対象：iPhone・iPad（App Store）
更新：2026-10-28　料金を「30日間 無料お試し（0円）→ 月額300円の自動更新サブスクリプション」にし、とけい・ひっさん を足したのに合わせて書き直した（ステップ7）
Bundle ID：`jp.katsuya.keisanrenshu`

> App Store Connect の項目名や質問は変わることがあります。入力するときは、画面の説明と最新の「App Review ガイドライン」（1.3 キッズカテゴリ、5.1.4 子ども）を確かめてください。
> 「★要決定」は、あなたが決める項目です。
> **スクリーンショットには、値段にふれる言葉（無料・お試し・円・Free・trial など）を入れない**（ガイドライン 2.3.7。2026-11-25 に同じシリーズの「にっぽん ちず たんけん」が「無料」で却下された。1.3 で直した。9章）。
> 料金を書く文章（説明文・プロモーションテキスト）は、App Store Connect に登録する価格（月額300円）と食いちがわないようにしてください。価格を変えたら、ここと `index.html` の `PRICE_TEXT`、`legal/support.html`、`legal/tokushoho.html` も直します。

---

## 0. 公開した URL

| 用途 | URL |
|---|---|
| プライバシーポリシー URL | https://katsu-ya.github.io/keisan-renshu/privacy.html |
| サポート URL | https://katsu-ya.github.io/keisan-renshu/support.html |
| 特定商取引法に基づく表記（App Store Connect には入れない。サポートからリンク。1.1 からはアプリの中でも読める） | https://katsu-ya.github.io/keisan-renshu/tokushoho.html（2026-10-31 公開） |
| マーケティング URL（任意） | 空欄でよい |

- 2つのページは、公開用のリポジトリ `katsu-ya/katsu-ya.github.io` の `keisan-renshu/` にあります（2026-10-28 に移した。math-app を非公開にしても見られる）。
- 本文の元は math-app の `legal/privacy.html`・`legal/support.html` です。直したら `tools/publish-legal.sh` で公開用のリポジトリに写します。
- 前の URL（`katsu-ya.github.io/math-app/privacy.html` など）は、新しい URL への案内に置きかえました。math-app を非公開にすると、前の URL は見られなくなります（無料プランでは非公開のリポジトリの GitHub Pages は止まる）。

- 問い合わせのメールアドレス：katsu.rx.101@gmail.com（2つのページに入れた。2026-10-28）。アプリの中で読むプライバシーポリシーでは、リンクにせず文字だけで出ます。
- 運営者名は「katsu-ya（個人で開発しています）」です（著作権の表記と同じ）。
- 2つのページのアプリ名は「たまごと けいさん れんしゅう」にしました。

---

## 1. App Store に載せる文章

### アプリ名（30文字まで）

**たまごと けいさん れんしゅう**（15文字・2026-10-28 に決定）

検討した案：

| 案 | 文字数 | ひとこと |
|---|---|---|
| **たまごと けいさん れんしゅう**（決定） | 15 | キャラクターが名前に入り、同じ名前のアプリと区別しやすい |
| けいさん れんしゅう - たまごと いっしょ | 22 | 今の名前を先に出す |
| けいさん れんしゅう | 10 | 今の名前のまま。似た名前のアプリが多く、検索で埋もれやすい |

- ホーム画面に出る名前（`けいさん れんしゅう`）は、ストアの名前と別でかまいません。
- 決める前に、App Store で同じ名前・似た名前がないか検索してください。

### サブタイトル（30文字まで）

**広告なしの計算練習｜九九・筆算・時計**（18文字。1.3 から）

- 1.0〜1.2 は「広告なし｜計算・九九・筆算・時計」（16文字）。漢字の「計算練習」で検索すると下のほうに出ていた（ひらがなの「けいさんれんしゅう」では上に出る）ので、「計算練習」をひと続きで入れた（2026-11-25 に決めた）。キーワードは変えない（サブタイトルの言葉は、キーワードに書かなくても検索の対象になる）。

ほかの案（1.0 のとき）：
- 広告なし｜たし算・ひき算・九九・時計（19文字）
- 広告なしの算数ドリル 筆算・時計も（17文字）

### プロモーションテキスト（170文字まで・審査なしでいつでも変えられる）

30日間 無料でためせます（0円・自動で課金されません）。広告なし、記録は端末の中だけ。たまごから生まれたキャラクターといっしょに、計算・九九・文章題・筆算・時計を毎日少しずつ練習しましょう。

### 説明文（4000文字まで）

```
小学生のための、計算練習アプリです。
たし算・ひき算・かけ算（九九）・わり算、文章題、筆算、時計の読み方を練習できます。
たまごから生まれたキャラクターといっしょに、毎日少しずつ続けられます。

■ 30日間 無料でためせます
・保護者向けの画面で「30日間 無料で ためす（0円）」を押した日から30日間、すべての機能を無料で使えます
・お試しは0円です。お試しが終わっても、自動で課金されることはありません
・続けて使うときは、月額300円（税込）の登録で、すべての機能を使えます（無料版・有料版の区別はありません）
・お試しの前でも、最初の1回（10問）は練習を体験できます
・お試しをしないで、すぐに登録することもできます（お試しは、はじめての方のみご利用いただけます）
・お試しや登録をしないときも、記録（キャラクター・バッジ・カレンダー・学習レポート）はなくならず、見ることとバックアップはいつでもできます

■ 保護者の方へ：安心して使っていただくために
・広告はありません
・お試し・登録・解約などの購入の操作は、保護者用の暗証番号で開く画面の中だけにあります。お子さまが使う画面には、購入の案内や外部へのリンクはありません
・記録や名前は、お使いの端末の中だけに保存します。外部に送ることはありません
・アクセス解析やトラッキングも使っていません
・インターネットにつながっていなくても使えます

■ おもな機能
【けいさん】
・たし算・ひき算・かけ算・わり算から選び、むずかしさを4段階から選べます（1けた〜2けた）
・かけ算は、九九の段を選んで「じゅんばん」「ばらばら」で練習できます
・答えは大きな数字ボタンで入力。正解・不正解は音と表示で分かります
・前に間違えた問題を、ときどき混ぜて出します

【ぶんしょうだい】
・「あわせて」「のこりは」「〜ずつ」などの文章題で、式の選び方も練習できます
・数が分かる絵がつき、問題文の読み上げもできます（端末の中の声を使います）

【ひっさん】
・たし算・ひき算（2けた・3けた）、かけ算（2けた×1けた・3けた×1けた）の筆算
・位がそろったマス目に、紙と同じように一の位から答えを入れます
・くり上がり・くり下がりの小さい数字もメモできます（書かなくても答えられます）
・まちがえたときは、どの位でまちがえたかが分かり、ヒントが出ます

【とけい】
・時計の絵を見て「なんじ なんぷん」を答える・4つから選ぶ・はりを指で動かして合わせる
・ちょうど・はん／5分きざみ／1分きざみ／何分後・何分前 の4段階
・正しい読み方の読み上げつき

【つづける楽しみ】
・正解すると経験値がたまり、たまごのキャラクターが成長します
・たくさんのバッジ（集めると、ひみつのバッジも現れます）
・毎日の問題数がカレンダーに記録され、10問で「○」、20問で「花丸」がつきます

【おうちのかたへ（保護者向け）】
・学習レポート：取り組み、種類ごとの正答率、九九の段ごとの正答率、よく間違える問題、筆算でまちがえた位
・お試しの終わりが近づくと「この30日間のふりかえり」（解いた問題の数、正答率の伸び、苦手の改善など）
・記録のバックアップ（機種変更のときに引き継げます）
・お子さまの名前とよびかたの設定
・プライバシーポリシーと特定商取引法に基づく表記も、アプリの中で読めます
・保護者向けの画面は、大人向けの確認問題と保護者用の暗証番号（4けた）で守られています

■ お子さまに
・表示はひらがな中心で、低学年でも読みやすくしています
・文字を大きくする設定もあります

■ 料金と自動更新について
・30日間 無料お試し：0円（はじめての方のみ・1回だけ。お試しが終わっても自動で課金されません）
・けいさん れんしゅう 月額：月額300円（税込）。1か月ごとに自動で更新されます
・お支払いは、購入の確認のときに Apple ID に請求されます
・更新日の24時間前までに解約しないと、自動で更新されます。更新の料金は、更新日の24時間前から請求されます
・登録の確認と解約は、iPhone・iPad の「設定」→ 自分の名前 →「サブスクリプション」から、またはアプリの「おうちのかたへ」→「登録の確認・解約」からできます
・ファミリー共有に対応しています

利用規約（Apple の標準 EULA）：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
プライバシーポリシー：https://katsu-ya.github.io/keisan-renshu/privacy.html
```

- 誇張した言葉（「必ず成績が上がる」など）や、あおる言葉（「今すぐ登録しないと…」など）は使っていません。
- 機能を変えたら、ここも合わせて直してください（例：バッジの数、単元）。
- App Store Connect の「利用規約（EULA）」は、Apple の標準のまま（独自の規約を登録しない）にします。説明文の最後に、標準 EULA へのリンクを書いておきます（サブスクリプションの審査で、利用規約へのリンクを求められるため）。

### キーワード（100文字まで、カンマ区切り・スペースなし）

**1.1 から（2026-11-08 に決めた）**：アプリ名・サブタイトルと重なる言葉（計算・九九・筆算・時計・けいさん）を外し、ひらがな・学年・目的の言葉に入れかえた。

```
算数,さんすう,足し算,引き算,掛け算,割り算,たし算,ひき算,文章題,とけい,時刻,くく,ひっさん,小学生,小1,小2,小3,1年生,2年生,3年生,宿題,家庭学習,ドリル,暗算,くりあがり,知育
```

- 99文字です（1.0 の45文字・111バイトのキーワードがそのまま入ったので、入力欄は文字数で数えていると考えています）。
- **入力欄が「100をこえている」と出たとき**は、次の短い案にします（48文字・112バイト。これでもバイトで数えて入らないときは、うしろから外します）：
  ```
  算数,足し算,引き算,掛け算,割り算,文章題,小1,小2,小3,宿題
  ```
- アプリ名・サブタイトルにある言葉は、キーワードに入れなくても検索の対象になります。
- 「無料」「人気」など中身と関係ない言葉や、ほかのアプリの名前は入れません。
- 1.0 で使ったキーワード：`算数,計算,九九,足し算,引き算,掛け算,割り算,文章題,筆算,時計,ドリル,小学生,知育`

### このバージョンの新機能（1.3・4000文字まで）

```
・「おうちのかたへ」は、保護者用の暗証番号で開くようにしました（Face ID・Touch ID は使わなくなりました）。暗証番号をお忘れのときは、暗証番号の画面の「暗証番号をわすれた」から決め直せます
・そのほか、細かな改善をしました
```

- 英語は 9-3。

### このバージョンの新機能（1.1・4000文字まで）

```
・「おうちのかたへ」から、特定商取引法に基づく表記を読めるようにしました（「ご利用のプラン」からも読めます）
・お試しをしないで、すぐに月額の登録をすることもできるようにしました。30日間の無料お試しは、はじめての方のみご利用いただけます
・そのほか、細かな改善をしました
```

- 評価のお願い（保護者画面の中だけ）とプライバシーマニフェストは、見た目の機能ではないので書いていません。

### そのほかの項目

| 項目 | 下書き |
|---|---|
| プライマリカテゴリ | 教育 |
| キッズカテゴリ | キッズ・**6〜8歳**（理由は 3-2） |
| 価格 | 無料（App 内課金あり。下の 1-2） |
| 配信する国 | アプリは**日本だけ**（2026-10-28 に決定。「価格および配信状況」で日本だけを選ぶ）。**App 内課金は2つとも、すべての国と地域**（2026-11-05 に変えた。審査は日本以外の Sandbox で行われることがあり、日本だけだと商品が読みこめないため。アプリが日本だけなので、ほかの国の人は買えない） |
| App 内課金 | 30日間 無料お試し（0円・非消耗型）、月額300円（自動更新サブスクリプション） |
| 著作権 | © 2026 katsu-ya |
| コンテンツ配信権 | 第三者のコンテンツは使っていない（絵・音・キャラクターはすべて自作。STORE_CHECK 5章） |
| バージョン | 1.0（2026-11 に公開）→ 1.1（5-2）→ 1.2（英語版・7章）→ 1.3（9章） |
| サインインが必要か | 不要（アカウントなし） |

### 1-2. App 内課金の登録内容（ステップ8で App Store Connect に入れる）

アプリ（`index.html` の `TRIAL_ID`・`MONTHLY_ID`、`ios/App/App/KeisanStorePlugin.swift`）と、試し用の設定ファイル `ios/App/Keisan.storekit` は、この製品 ID で作っています。**製品 ID は一度作ると変えられない**ので、そのまま写してください。

| 項目 | 30日間 無料お試し | 月額 |
|---|---|---|
| 種類 | 非消耗型 | 自動更新サブスクリプション |
| 製品 ID | `jp.katsuya.keisanrenshu.trial30` | `jp.katsuya.keisanrenshu.monthly` |
| 参照名（ストアには出ない） | Trial 30 days | Monthly |
| サブスクリプション グループ | — | けいさん れんしゅう（参照名 `Keisan`） |
| 期間 | — | 1か月 |
| 価格 | 0円（無料） | 300円（日本。ほかの国は自動で換算。アメリカは $1.99） |
| 配信状況 | すべての国と地域 | すべての国と地域 |
| 表示名（日本語） | 30日間 無料お試し | けいさん れんしゅう 月額 |
| 説明（日本語・45文字まで） | 30日間すべての機能を0円で。自動で課金されません | すべての機能を使えます（1か月ごとに自動更新） |
| ファミリー共有 | オン | オン |
| 無料トライアル（導入オファー） | — | **つけない**（お試しは非消耗型の0円の購入で行うため。両方あると30日を2回使えてしまう） |
| 審査用のスクリーンショット | 「おうちのかたへ」の「ご利用のプラン」（お試しの前）を iPhone で撮ったもの | 同じ欄の、お試し中（小さめの「月額300円（税込）で登録する」が出ている状態）を撮ったもの |
| 審査メモ | 下の 2. と同じ内容でよい | 同じ |

- 英語の表示名・説明も入れておくと、英語の端末でも名前が出ます（例：`30-Day Free Trial`／`All features for 30 days at no cost. No automatic charge.`、`Monthly`／`All features, renews monthly.`）。
- サブスクリプション グループの表示名（日本語）は「けいさん れんしゅう」にします。
- はじめての App 内課金は、アプリのバージョン 1.0 と一緒に審査に出します（バージョンのページの「App 内課金とサブスクリプション」で2つを選んでから提出）。
- お試しの期間（30日）は、App Store には登録しません。アプリが、お試しを買った日（購入の記録の `originalPurchaseDate`）から30日を数えます（ガイドライン 3.1.1 の「期間を区切った無料お試し」を、0円の非消耗型で行う方法）。

---

## 2. 審査担当へのメモ（App Review に関する情報 → メモ）

審査担当は日本語が読めないことがあるので、**英語で書きます**。下の英文を、そのまま貼れます。メモの欄は **4000文字まで** です（下の英文は 1.1 の内容で約3400文字。2026-11-08 に書きかえた）。足すときは文字数を確かめてください。

**審査用の暗証番号の伝え方**：このアプリの暗証番号は、端末ごとに最初に開いたときに決めるもので、決まった番号はありません。そのため、「最初に大人向けの確認問題に答え、好きな4けた（例：1234）を決めてください」と伝えます。確認問題は日本語の指示なので、6種類の指示の英訳と答え方の例を書きます。

```
Thank you for reviewing this app.

This is a math practice app for elementary school children (Kids category, ages 6-8).
- No ads, no analytics/tracking, no third-party payment SDKs. No sign-in or demo account needed.
- No network requests of its own. All data is stored only on the device.
- Children's screens have no external links and no purchase prompts.

IN-APP PURCHASES (StoreKit 2 only, all inside the parent area behind the parental gate)
- "30-Day Free Trial" (non-consumable, price 0): a time-limited free trial (Guideline 3.1.1),
  30 days from the purchase. It never charges and never converts to a subscription.
  First-time users only: it is hidden for an Apple ID that has subscribed before.
- "Monthly" (auto-renewable, JPY 300/month, e.g. $1.99 in the US): all features.
- Both products are available in all storefronts.
- Before the trial starts, one 10-question practice session is available as a taste.
- Without trial/subscription, practice is locked, but all records can still be viewed and backed up.
  The child's screen only says "ask your parent" (おうちのかたに きいてね). Tapping it opens
  the parental gate; it never shows prices or purchase buttons.
- The plan card shows the period, price, auto-renewal and how to cancel, with links to the
  privacy policy, the Terms of Use (Apple's standard EULA, after a confirmation) and the
  Japanese commercial disclosure (特定商取引法に基づく表記, shown inside the app).
- It also has "Restore Purchases" (購入を復元) and "Manage / Cancel" (登録の確認・解約).
- In the parent area only, the app may call Apple's rating prompt (requestReview) once per
  version, e.g. on the next visit after subscribing. It is never shown to children.

HOW TO FIND AND TEST THE PURCHASES (sandbox)
1. On first launch, tap "お試しの準備をする" (Prepare the trial) on the page for parents.
   Otherwise, scroll to the bottom of the start screen and tap "おうちのかたへ" (For parents).
2. Pass the parental gate (below). The first card, "ご利用のプラン" (Your plan), has:
   - "30日間 無料で ためす（0円）" (Try free for 30 days, price 0): after confirming, the card
     shows "お試し中：あと30日" (Trial: 30 days left).
   - "月額300円（税込）で登録する" (Subscribe for JPY 300/month): a smaller button next to it,
     shown before and during the trial. Subscribing starts the subscription that day.
   The trial is tied to the Apple ID; to test again, clear the sandbox purchase history.

PARENTAL GATE
The first time, five digits are shown with a Japanese instruction ending in "してください"
(please). Enter the answer with the keypad. Find the instruction by its key character:
  上の数字を「降」順に… (降) = digits in descending order   e.g. 3 7 1 5 2 -> 75321
  上の数字を「昇」順に… (昇) = digits in ascending order    e.g. -> 12357
  上の数字を「逆」順に… (逆) = digits in reverse order      e.g. -> 25173
  奇数番目の数字だけ…  (starts with 奇) = 1st, 3rd, 5th digits   e.g. -> 312
  末尾の三桁を逆順に…  (starts with 末) = last three, reversed    e.g. -> 251
  各桁に一を加えて…    (starts with 各) = add 1 to each digit     e.g. -> 48263
A wrong answer shows a new question. Then choose any 4-digit PIN (e.g. 1234) and enter it
twice; from then on the parent area opens with this PIN. If you forget it, tap
"暗証番号をわすれた" (Forgot PIN) and answer a new question.

The parental gate uses only the adult question and the 4-digit PIN. Face ID, Touch ID and
the device passcode are not used.

The app is in Japanese. Text for children is written in hiragana.
```

日本語の控え（貼らなくてよい）：
- 購入（0円のお試し・月額300円）は、保護者画面の「ご利用のプラン」だけにある。お試しの前は1回（10問）だけ体験できる。審査の人も、最初の説明の画面 →「お試しの準備をする」→ 確認問題 → 暗証番号 →「30日間 無料で ためす（0円）」の順に試せる。
- 1.1 から：お試しの前でも、となりの小さめの「月額300円（税込）で登録する」で、すぐに月額を試せる。お試しは、前に登録したことがある Apple ID には出ない。特商法の表記もアプリの中で読める。評価のお願いは保護者画面の中だけ。
- 確認問題の指示は、見分けるための漢字1文字（降・昇・逆・奇・末・各）を書きそえた（1.0 の審査で「月額が見つからない」と言われたときの返信と同じ）。
- 保護者画面は、はじめの画面のいちばん下の「おうちのかたへ」から開く。
- 最初は大人向けの確認問題に答えてから、好きな4けたの暗証番号を2回入れて決める。
- 保護者確認は、確認問題と4けたの暗証番号だけ。Face ID・Touch ID・端末のパスコードは使わない（1.3 から。9章）。
- 連絡先（App Review 用の名前・電話・メール）は、App Store Connect の同じ画面に入力する（★要入力。公開はされない）。

---

## 3. App Store の質問の答え

### 3-1. App のプライバシー

| 質問 | 答え |
|---|---|
| このアプリ、または第三者のパートナーは、このアプリからデータを収集しますか？ | **いいえ、このアプリからデータを収集しません** |
| プライバシーポリシー URL | https://katsu-ya.github.io/keisan-renshu/privacy.html |

これで「データの収集なし」と表示されます。理由は次のとおりです。
- 名前・記録・設定は端末の中だけにあり、開発者にも第三者にも送りません。Apple の定義では、端末の外に送らないデータは「収集」に当たりません。
- 広告・解析ツール・トラッキングの部品は入っていません。入れている部品は、ファイルの保存と共有（`@capacitor/filesystem`・`@capacitor/share`）、端末の中への保存（`@capacitor/preferences`）、アプリの情報（`@capacitor/app`。評価のお願いでバージョンを調べる）だけで、どれも外部に送信しません。
- 読み上げは、アプリでは端末の中の声だけを使います（STORE_CHECK 2-4）。
- 購入（お試し・月額）は Apple の StoreKit だけで行い、開発者のサーバーや外部の課金サービスは使いません。アプリが受け取るのは、端末の中での「お試しを始めた日・登録中かどうか」だけで、開発者には送りません。購入の履歴は Apple が扱うもので、開発者が「収集」するデータには当たりません（★申告するときに、App Store Connect の質問の説明を確かめてください）。

### 3-2. 年齢制限レーティング

すべての質問に「なし」（または「いいえ」）と答えます。結果は **4+** になる見こみです。

| 区分 | 主な質問 | 答え |
|---|---|---|
| アプリの中の機能 | 制限のないウェブアクセス／ユーザーが作るコンテンツ／メッセージ・チャット／広告 | すべて「いいえ」 |
| 暴力 | アニメ・空想・リアルな暴力、武器など | なし |
| 大人向けのテーマ | 下品な言葉・ホラー・アルコール・たばこ・薬物 | なし |
| 性的な内容・ヌード | | なし |
| 医療・ウェルネス | 医療の情報・健康の話題 | なし |
| ギャンブル・くじ | 模擬ギャンブル・コンテスト・ルートボックス | なし |
| 保護者による管理（ペアレンタルコントロール） | | ★フォームの説明を見て決める。このアプリの鍵は「保護者向けの画面に入れないようにする」ためのもので、子どもに見せる内容を制限する機能ではないので、「いいえ」が近いと考えています |
| 年齢の確認（Age Assurance） | | いいえ |

- 確認問題に正解する・バッジをもらう・カレンダーの花丸は、ゲームの中のごほうびで、くじやギャンブルではありません。

### 3-3. キッズカテゴリの年齢帯

**おすすめ：6〜8歳**

| 年齢帯 | 合っている点 | 合わない点 |
|---|---|---|
| 5歳以下 | — | 九九・わり算・文章題は小学校の内容。表示もひらがなを読める前提 |
| **6〜8歳**（小1〜小3） | たし算・ひき算（小1〜2）、九九（小2）、わり算（小3）と、学ぶ時期がほぼ重なる。ひらがな中心の表示も合う | — |
| 9〜11歳（小4〜小6） | 2けたの計算の復習には使える | 内容がやさしすぎる。ひらがなの表示が幼く見える |

キッズカテゴリの注意：
- 広告・第三者の解析・外部リンク・課金の扱いについて、キッズカテゴリのルール（ガイドライン 1.3）を守る必要があります。今のアプリは守っています（STORE_CHECK 1章）。
- キッズカテゴリを一度選ぶと、あとでカテゴリを外しても、子ども向けのルールを守り続けるよう求められます（申請時にガイドライン 1.3 の文言を確かめてください）。購入の入口（お試し・登録・復元・解約）と利用規約のボタンは、すべて保護者の確認の先に置いています（STORE_CHECK 1-7）。

---

## 4. スクリーンショットの撮り方

### 4-1. 必要な機種とサイズ

| 端末 | 必須か | 撮るシミュレーター | 画像の大きさ（縦向き） |
|---|---|---|---|
| iPhone（App Store Connect の欄は「Dynamic Island 搭載 iPhone（中型ディスプレイ）」） | **必須** | iPhone 18 Pro Max で撮り、画像は 1206×2622 で作る | 1206×2622（1179×2556 も可） |
| iPad 13インチ | **必須**（iPad に対応しているため） | iPad Pro 13-inch (M5) | 2064×2752 |

- 2026-10-30：App Store Connect の iPhone の欄は「Dynamic Island 搭載 iPhone（中型ディスプレイ）」だけで、6.9インチ（1320×2868）の欄はなかった。そのため iPhone の画像は 1206×2622 で作る（`compose.py` の `SIZE`）。撮影は今までどおり iPhone 18 Pro Max で、縦横の比はほぼ同じ。
- どちらもこの Mac のシミュレーターで、上の大きさで撮れることを確かめました。小さい画面用の画像は、App Store がこれを縮めて使うので、撮らなくてかまいません。
- 1端末につき1〜10枚まで載せられます。おすすめは5〜6枚です。
- iPad は縦・横どちらで撮ってもかまいません。そろえると見栄えがよくなります。

### 4-0. まとめて作る（おすすめ）

```
! tools/screenshots/make-screenshots.sh
```

見本の記録（今日の日付）を作り、iPhone 18 Pro Max と iPad Pro 13-inch (M5) で画面を自動で撮ります。そのあと、キャッチコピー入りの画像10枚を `~/Desktop/keisan-screenshots/iphone/`・`ipad/` に作ります（10分ほど）。

- ファイル名の番号が、App Store Connect に並べる順番です：01 はじめの画面「たまごと いっしょに けいさん れんしゅう」（広告なし・外部リンクなし・データは端末の中だけ）／02 レベルアップ／03 カレンダー／04 文章題／05 九九の段／06 とけい／07 ひっさん／08 正解／09 ふりかえり／10 学習レポート
- 撮るときは、開発用の切りかえで「登録中」にしています（シミュレーターには App Store の購入がないため）。保護者画面の「ご利用のプラン」・ふりかえり・特商法の欄と、バックアップのお知らせの「ご利用のプランは…戻ります」の文は隠します（画面に「お試し」や値段・買い物の言葉が出ないように）。「開発用：…」の表示も写りません。
- **2026-11-26 に撮り直した（1.3）**：ガイドライン 2.3.7 に合わせて、1枚目の「30日間 無料で ためせる」をやめた（英語の「Try it free for 30 days」と、サブの「Ad-free」も）。撮ったあと、文字認識（macOS の Vision）と目で、60枚に値段・課金の言葉がないことを確かめた。**撮り直したら、毎回この確かめをする**。
- 2026-10-30 に撮り直した（ステップ9）：「追加の課金なし」をやめ、1枚目を「30日間 無料で ためせる」に（1.3 でやめた）。とけい・ひっさんを足し、「おおきな ボタンで こたえよう」は外した（10枚まで）。画像には料金を書いていない（ストアの表示と食いちがわないように）。
- 終わると、シミュレーターにはふつうのアプリが入り直します。時計の表示（9:41）を戻すときは `xcrun simctl status_bar booted clear`。
- 画像は GitHub に上げません（出力先はリポジトリの外）。
- キャッチコピーや順番は `tools/screenshots/compose.py` の `SLIDES`、撮る画面は `tools/screenshots/capture.js` で変えます。アプリにない機能は書かないでください。
- 画面の作りを変えると、iPad の切りとる範囲（`compose.py` の `crop_box`）や、自動の操作（`capture.js`）を直す必要があることがあります。撮れた画像を必ず見て確かめてください。

- **英語（1.2 から）**：ことばを書くと、`出力先/ことば/` に作ります。
  ```
  ! tools/screenshots/make-screenshots.sh ~/Desktop/keisan-screenshots ja en-US en-GB
  ```
  - `en-US` は English (U.S.)・English (Canada)、`en-GB` は English (U.K.)・English (Australia) に入れます（カレンダーの週の始まり〈日曜／月曜〉と、コピーの math／maths がちがう）。
  - 英語の画面は、開発用の切りかえ（`?lang=` と同じしくみ）で英語にし、子どもの名前は「Sam」にします。キャッチコピーは `compose.py` の `SLIDES_EN`（値段は書かない）。
  - 文章題の画面でお金の問題（$・£）が出たときは、撮り直します（ほかの国の画像に使えないため）。九九の画面は、英語では「4」を選びます（7列の右はしだと、選んだ印が切れるため）。
  - ことばごとにアプリを作り直すので、3つの言語で30分ほどかかります。

### 4-1-b. 手で撮るとき

下の 4-2〜4-4 の手順で撮ります。

### 4-2. 撮り方

1. `! npm run ios` を実行し、Xcode で **iPhone 18 Pro Max** を選んで ▶ を押します。
2. 上の時計などの表示をきれいにそろえます（時刻 9:41・電池満タン・電波最大）。
   ```
   ! xcrun simctl status_bar booted override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3
   ```
3. 見本の記録を作ります（下の「4-4」）。名前は見本の名前（例：「ゆう」）にします。**本当のお子さまの名前や記録は写さないでください。**
4. 撮りたい画面を出して、シミュレーターのメニュー「File → Save Screen」（⌘S）を押します。デスクトップに PNG が保存されます。
   - コマンドで撮るときは `! xcrun simctl io booted screenshot ~/Desktop/iphone-1.png`
5. iPad は、Xcode で **iPad Pro 13-inch (M5)** を選び、2〜4 をくり返します。
6. 撮った画像の大きさは、Finder で画像を選んで ⌘I（情報を見る）で確かめられます。

### 4-3. 撮るとよい画面（おすすめ順）

| # | 画面 | 伝えたいこと | 見せ方のこつ |
|---|---|---|---|
| 1 | はじめの画面 | 何ができるアプリか、かわいいキャラクター | キャラクターを「ひよこ」以上に育てた状態。カレンダーに○と花丸がいくつかある状態 |
| 2 | 計算の問題 | 大きな数字ボタンで答える | 答えを入れかけの状態 |
| 3 | 正解したところ | 「◯ ゆうさん、すごい！」と音で分かる | 正解の表示が出ている瞬間 |
| 4 | 文章題 | 文章題と、数が分かる絵 | かけ算かわり算の、絵が囲まれているもの |
| 5 | 結果の画面 | 10問のふりかえり（◯✕） | 全問正解か、1問だけまちがい |
| 6 | 九九の段を選ぶ画面か、結果の段ごとの表 | 九九の練習ができる | |
| 7 | バッジ一覧か、レベルアップ | 続けたくなるしかけ | |
| 8 | おうちのかたへ（学習レポート） | 保護者が様子を見られる | グラフに数字が入った状態 |

- App Store の画像には、文字（例：「広告なし・データは端末の中だけ」）を入れた画像を使うこともできます。そのまま撮った画面だけでもかまいません。**値段にふれる言葉（無料・お試し・円・課金なし・Free・trial など）は、画像に書かないでください**（ガイドライン 2.3.7）。
- 画面の中身と違う機能を書いたり、ほかの端末（Android など）の枠を使ったりしないでください。

### 4-4. 見本の記録

`tools/make-sample-backup.py` で、見本の記録（バックアップのファイル）を作り、「きろくを よみこむ」で入れます。アプリのコードは変えません。

- 中身：名前「ゆう」（よびかた「さん」）、14日ぶん・176問の記録（最後の12日は続けて解いている）、カレンダーに ○ と花丸（20問以上）が4つ、キャラクター Lv.4「げんきな ひよこ」（あと 60 でレベルアップ）、バッジ 9こ、全問正解 7回、よく間違える問題（7×8・6×7・13−6）。
- 日付は**作った日**から数えます。撮る日に作り直してください（日がたつと、カレンダーの連続や「きょう は 12もん」がずれます）。

手順（シミュレーターを1台だけ起動しておく）：
1. `! python3 tools/make-sample-backup.py --sim` を実行します。起動しているシミュレーターの「ファイル」アプリ（このiPhone内）に `keisan-sample.json` が入ります。
2. アプリで「おうちのかたへ」→「📂 きろくを よみこむ」→「ファイルを選択」（または「ブラウズ」）→「このiPhone内」→ `keisan-sample.json` を選び、「よみこむ」を押します。
3. アプリが開き直し、「ゆうさん、きょうも がんばろう！」と出れば入っています。
4. iPad でも同じようにします（iPad では「このiPad内」）。

- Mac にファイルを作るだけなら `! python3 tools/make-sample-backup.py`（デスクトップに `keisan-sample.json` ができます）。
- 撮り終わったら、シミュレーターのアプリを長押しして削除すれば、見本の記録は消えます。

---

## 5. 申請の前に残っていること

| # | 内容 | 重要度 |
|---|---|---|
| ~~A~~ | ~~アプリの中からプライバシーポリシーを見られるようにする~~ → **した**（2026-10-28）。「おうちのかたへ」→「▶ プライバシーポリシーを読む」で、`legal/privacy.html` の本文をアプリの中で読める（リンクにしない） | 高 |
| ~~B~~ | ~~問い合わせのメールアドレスを決めて、`legal/privacy.html`・`legal/support.html` に入れる~~ → **した**（katsu.rx.101@gmail.com） | 高 |
| ~~C~~ | ~~`Info.plist` に `ITSAppUsesNonExemptEncryption = NO` を書く~~ → **した**（2026-10-28。暗証番号のハッシュは暗号化に当たらない） | 中 |
| D | 実機で確かめる：バックアップの保存と読みこみ（STORE_CHECK 3-4）、アップデートしても記録が残るか（2-5）（Face ID は 1.3 でなくした） | **高** |
| ~~E~~ | ~~Apple Developer Program に登録し、App Store Connect でアプリを作る。署名（Team）を選び、アップロード~~ → **した**（2026-10-30。アップロードは `tools/upload-testflight.sh`。8-7） | 高 |
| F | Web 版をどうするか → **決めた**（2026-10-28）：App Store 版の公開の日に、Web 版の「おうちのかたへ」に終了の案内を出す（ステップ10）。Android の家庭のため、Google Play 版を出すまでは Web 版を残す | 中 |
| ~~G~~ | ~~App 内課金を2つ登録する・有料アプリ契約・口座・税・お試し・登録・復元・解約の確認~~ → **した**（2026-10-30。TestFlight の実機で確かめた。8-6） | 高 |
| ~~H~~ | ~~新しいプライバシーポリシーとサポートのページを公開する~~ → **した**（2026-10-30。`main` には `legal/` がなく、前の URL の案内ページだけなので、合わせる作業はなし） | 高 |
| ~~I~~ | ~~スクリーンショットを撮り直す~~ → **した**（2026-10-30。4-0） | 高 |
| ~~J~~ | ~~特定商取引法に基づく表記を作って公開する~~ → **した**（2026-10-31。`legal/tokushoho.html`。販売事業者・運営責任者は Shinjo Katsuya（2026-11-07 に漢字からローマ字に変えた。App Store の販売者名と同じ並び）、所在地・電話番号は請求があれば開示。動作環境の iOS 15.0 はアプリの最低バージョン `IPHONEOS_DEPLOYMENT_TARGET`・部品と同じ。最低バージョンを変えたら表記も直す） | 高 |

### 5-2. 1.1 でやること（2026-11-08 に決めた。ステップごとに確かめて進める）

| # | すること | 状態 |
|---|---|---|
| 0 | 公開した 1.0 (3) に `v1.0` のタグ（コミット `57b3432`） | した |
| 1 | プライバシーマニフェスト `ios/App/App/PrivacyInfo.xcprivacy`（データの収集なし・トラッキングなし・UserDefaults は CA92.1・ファイルの日付は C617.1） | した（`41d6c80`） |
| 2 | 特商法の表記をアプリの中（おうちのかたへ・ご利用のプラン）で読めるようにする（下の 5-1） | した（`53f56c7`） |
| 3 | お試しの前にも小さく「月額300円（税込）で登録する」。登録したことがある Apple ID には、お試しを出さず「お試しは、はじめての方のみご利用いただけます」 | した（`1ffda96`） |
| 4 | 保護者画面の中で App Store の評価をお願いする（登録してから次に開いたとき・ふりかえりに伸びがあるとき） | した（`8462620`） |
| 5 | 文章：キーワード・このバージョンの新機能・説明文・審査メモ・課金の配信地域・README・STORE_CHECK | した |
| 6 | 確かめる：パソコンの1画面（高さ600〜900px）、iPhone・iPad のシミュレーター、StoreKit の設定で「お試しをせずに登録 → 終わる → お試しが出ない」、評価の画面が出るか。前の記録とバックアップ。バージョン 1.1 にして `tools/upload-testflight.sh` → TestFlight の実機で確かめる | した（2026-11-08。シミュレーターで購入・評価の画面・登録が終わったときを確かめ、1.1 (4) を TestFlight の実機で確かめた） |
| 7 | ★ App Store Connect：バージョン 1.1 を作る、キーワード・新機能・説明文・審査メモを入れる、ビルドを選んで審査へ。**公開された日に**、`legal/support.html`・`legal/tokushoho.html` の表示日を直して `tools/publish-legal.sh` で公開する（「お試しは、はじめての方のみ」を書いたので、1.1 が出るまで公開しない） | した（2026-11-09。審査を通って公開。特商法の表示日を11月9日にして、サポートと一緒に公開。サポートには表示日の行はない） |

### 5-1. 1.1 の計画：特定商取引法に基づく表記をアプリでも見られるようにする（2026-11-08 にした）

1.0 では、表記は公開のページ（サポートからリンク）だけに置く。1.1 で、アプリの「おうちのかたへ」からも読めるようにする。

| # | すること | 場所 |
|---|---|---|
| 1 | 「おうちのかたへ」の「▶ プライバシーポリシーを読む」の下に「▶ 特定商取引法に基づく表記を読む」を足す。「ご利用のプラン」の「プライバシーポリシー」「利用規約」のボタンの横にも「特定商取引法に基づく表記」を足す（購入の前に見られるように） | `index.html` |
| 2 | 今のプライバシーポリシーの画面（`privacy`）を使い回す。`renderPrivacy()` を「どの文書を読むか（`privacy`／`tokushoho`）」で切りかえられるようにし、見出しも変える。リンクは今と同じく文字にする（メールアドレス・Apple の返金のページも文字だけ。外部へのリンクを置かない） | `index.html` |
| 3 | 新しい画面は作らないので `PARENT_SCREENS` はそのまま（`privacy` が入っている）。保護者の確認の先からだけ開ける | `index.html` |
| 4 | Web 版には購入がないので、Web 版ではボタンを出さない（`isNativeApp` のときだけ） | `index.html` |
| 5 | オフラインでも読めるように `sw.js` の `FILES` に `./legal/tokushoho.html` を足す（`package.json` の `build` は `legal/` をまるごと写すので、そのままでよい） | `sw.js` |
| 6 | README・STORE_CHECK（1-7 など）・審査メモ（保護者画面の中身）を直す。パソコンで1画面に収まるか、iPhone・iPad のシミュレーターで見え方を確かめる | |
| 7 | バージョンを 1.1 にし、`tools/upload-testflight.sh` → TestFlight で確かめる → 審査へ | |

- 表記の本文を直したときは、`legal/tokushoho.html` を直して `tools/publish-legal.sh` で公開する（アプリの中の表記は、次のアップデートで新しくなる）。
- 価格を変えたときは、ここ（1章）・`index.html` の `PRICE_TEXT`・`legal/support.html` に加えて、`legal/tokushoho.html` も直す。

---

## 6. ステップ8：App Store Connect と Sandbox の手順

> 画面の名前やボタンの位置は変わることがあります。見つからないときは、App Store Connect のヘルプで項目名を検索してください。
> ★ のついたところは、あなたの操作が必要なところです（こちらからは App Store Connect を操作できません）。

### 8-1. 契約・税・口座 ★

1. App Store Connect →「ビジネス」（または「契約／税金／口座情報」）で、**有料 App の契約（Paid Applications Agreement）** に同意します。
2. 同じ画面で、銀行口座と税の情報を入れます。
3. 状態が「有効」になるまで待ちます（数日かかることがあります）。**有効になるまで、App 内課金は Sandbox でも読みこめません**（アプリの「ご利用のプラン」のボタンを押しても「商品が見つかりません」になります）。

### 8-2. アプリを作る ★

「マイ App」→「＋」→「新規 App」：

| 項目 | 入れるもの |
|---|---|
| プラットフォーム | iOS |
| 名前 | たまごと けいさん れんしゅう |
| 主言語 | 日本語 |
| バンドル ID | `jp.katsuya.keisanrenshu`（一覧にないときは、先に Xcode で Team を選んで一度ビルドするか、Apple Developer の「Identifiers」で作る） |
| SKU | `keisanrenshu-ios`（自分用の管理番号。ストアには出ない） |
| ユーザアクセス | フルアクセス |

### 8-3. 価格および配信状況 ★

- 価格：**無料**（アプリ本体は0円。料金は App 内課金で）
- 配信する国：**日本だけ**を選ぶ（2026-10-28 に決定。アプリ本体の話。App 内課金はすべての国と地域にする。下の 8-4）

### 8-4. App 内課金を2つ作る ★

1-2 の表のとおりに入れます。製品 ID は一度作ると変えられないので、コピーして貼ってください。

**① 30日間 無料お試し**（「App 内課金」→「＋」→ 非消耗型）
1. 参照名 `Trial 30 days`、製品 ID `jp.katsuya.keisanrenshu.trial30`
2. 価格：0円（「無料」）。配信状況は**すべての国と地域**（2026-11-05 に変えた。日本だけだと、日本以外の Sandbox で審査されたときに商品が読みこめない）
3. ファミリー共有：オン
4. ローカリゼーション（日本語）：表示名「30日間 無料お試し」、説明「30日間すべての機能を0円で。自動で課金されません」
5. 審査に関する情報：スクリーンショットに `~/Desktop/keisan-iap-review/1-お試し（trial30）用.png`、メモは 2. の英文の「IN-APP PURCHASES」の部分

**② 月額**（「サブスクリプション」→ サブスクリプション グループを作る → その中にサブスクリプションを作る）
1. グループの参照名 `Keisan`。グループのローカリゼーション（日本語）：表示名「けいさん れんしゅう」
2. 参照名 `Monthly`、製品 ID `jp.katsuya.keisanrenshu.monthly`、期間「1か月」
3. 価格：日本 300円。配信状況は**すべての国と地域**（同じ理由）
4. ファミリー共有：オン
5. ローカリゼーション（日本語）：表示名「けいさん れんしゅう 月額」、説明「すべての機能を使えます（1か月ごとに自動更新）」
6. 導入オファー（無料トライアル）は**作らない**
7. 審査に関する情報：スクリーンショットに `~/Desktop/keisan-iap-review/2-月額（monthly）用.png`、メモは①と同じ

- 2つとも、状態が「提出準備完了」（Ready to Submit）になれば入力は足りています。「メタデータが不足」のときは、足りない項目が表示されます。
- 審査用のスクリーンショット（iPhone 18 Pro Max で撮ったもの・1320×2868）は、Sandbox で試す前でも使えるように、こちらで撮っておきました（`~/Desktop/keisan-iap-review/`。GitHub には上げない）。見本の記録（ゆう）で、保護者画面の「ご利用のプラン」を写したものです。

### 8-5. Sandbox のテスターを作る ★

1. App Store Connect →「ユーザとアクセス」→「Sandbox」→「テスター」→「＋」
2. メールアドレスは、Apple ID として使っていない新しいものにします（Gmail なら `katsu.rx.101+sandbox1@gmail.com` のように「+」をつけると、同じ受信箱に届きます）。地域（国）は**日本**
3. iPhone の「設定」→「App Store」→ いちばん下の「Sandbox アカウント」で、このテスターでサインインします（ふだんの Apple ID はそのままでかまいません）

### 8-6. Sandbox で試す（実機の iPhone がおすすめ）

1. `! npm run ios` → Xcode で、上のスキームを **「App-Sandbox」** に切りかえます。
   - 「App」のスキームは、お金のかからない試し用の設定（`Keisan.storekit`）を使うので、Sandbox にはつながりません。「App-Sandbox」はその設定を外したスキームです（2026-10-28 に足した）。
2. iPhone をつないで ▶（はじめての実機は、Xcode の「Signing & Capabilities」で Team を選ぶ）
3. 次の順に確かめます。

| # | すること | こうなれば OK |
|---|---|---|
| 1 | 最初の説明 →「お試しの準備をする」→ 確認問題 → 暗証番号 →「30日間 無料で ためす（0円）」 | Apple の確認（[Sandbox] と出る・0円）→「お試しを始めました（○月○日まで…自動で課金されません）」→「お試し中：あと30日」。はじめの画面で練習できる |
| 2 | 小さめの「月額300円（税込）で登録する」 | Apple の確認（300円）→「登録しました」→「登録中」 |
| 3 | 「登録の確認・解約」 | Apple のサブスクリプションの画面が開く。ここで解約できる |
| 4 | 5分ほど待つ（Sandbox では1か月が数分で進む） | 解約したなら、登録が終わって「お試し中」に戻る（お試しの30日はまだ残っているため）。解約しないと、自動で更新が続く |
| 5 | アプリを削除して入れ直す →「おうちのかたへ」 | 最初の説明はとばされ、「お試し中」または「登録中」のまま（Apple ID の購入の記録から戻る）。戻らないときは「購入を復元」で戻る。記録は消える（端末の中だけのため）ので、「記録の保存」の欄に「入れ直したときは『きろくを よみこむ』で続きから使える」とオレンジの枠で出る |
| 6 | 機内モードで開く | 前に受け取った状態のまま使える |

**確かめた結果（2026-10-30・TestFlight のビルド 1.0 (2)・iPhone の実機）**：1〜6 すべて OK。
- 5：入れ直すと名前の入力から始まり（記録は消える）、「おうちのかたへ」は「登録中」に自動で戻った（「購入を復元」は押さなくてよかった）
- 6：機内モードでも「登録中」のまま練習できた
- シミュレーターでは、Sandbox のテスターのサインインのあと購入が進まなかった（シミュレーターではよくある）。実機（TestFlight）で確かめるのが確実
- TestFlight では、ふだんの Apple ID のままで購入が0円になる（Sandbox のテスターはいらない）

- お試しの30日は、アプリが本当の日にちで数えるので、Sandbox でも早送りできません。「お試しが終わった」状態の見た目は、Web 版の `?access=expired`（README の「開発用」）で確かめてあります。
- テスターの購入の記録を消すと（App Store Connect のテスターの設定 →「購入履歴を消去」）、もう一度お試しの前から試せます。
- うまくいかないときは、出たメッセージと、どの手順だったかを教えてください。

### 8-7. 審査に出す前に

1. **プライバシーポリシーとサポートのページを公開する**（2026-10-28 に、ステップ8で公開すると決めた）：
   `! tools/publish-legal.sh` で公開用のリポジトリに写します。`main` の `legal/` も同じ内容にします（こちらでやります。合図をください）。
2. ステップ9：スクリーンショットを撮り直す（「追加の課金なし」をやめる・とけい・ひっさんを足す）
3. アーカイブしてアップロードする：
   ```
   ! tools/upload-testflight.sh
   ```
   - ビルド番号（`CURRENT_PROJECT_VERSION`）を1つ上げ、Web のファイルを写し、署名なしでアーカイブ（Release）してから、配布用の署名をしてアップロードします。終わったら、変わった `project.pbxproj` をコミットします
   - Xcode の「Product → Archive」は使いません。チームに iPhone が登録されていないと、開発用の署名が作れずに「Your team has no devices from which to generate a provisioning profile.」で止まるためです（配布用の署名には iPhone の登録はいりません）。このスクリプトなら iPhone をケーブルでつながなくてよいです
   - 配布用の証明書は、Xcode が自動で作る「Cloud Managed Apple Distribution」です（期限 2027-10-30。期限が来ても、スクリプトを動かせば作り直されます）
   - アーカイブは Release で作るので、`Keisan.storekit` は入りません
   - 1.0 (1)・(2) は TestFlight で確かめたビルドです。**審査には 1.0 (3)** を選びます（2026-10-30 にアップロード。入れ直しの案内などが入った最新のもの）
   - 失敗したときは、表示されたメッセージと、`$TMPDIR/keisan-upload-work/` の `archive.txt`・`upload.txt` を見ます。アップロードだけやり直すときは `--no-bump`
4. バージョン 1.0 のページ ★：スクリーンショット、説明文・キーワード・サポート URL など（1章）、「App 内課金とサブスクリプション」で①②を選ぶ、App Review に関する情報（2章のメモ・連絡先）、App のプライバシー（3-1）、年齢制限（3-2）、キッズカテゴリ（3-3）、著作権
5. 「審査用に追加」→「審査へ提出」
6. ステップ10：公開の日に、Web 版に終了の案内を出す

---

## 7. 1.2（英語版）の App Store の情報（2026-11-13 に下書き）

計画は `CLAUDE.local.md` の「1.2（英語版）の計画」。言語の追加は、App Store Connect の「App 情報」と「バージョン」のページで、右上の言語から「English (U.S.)」「English (U.K.)」「English (Australia)」「English (Canada)」を足します。

| 言語 | 中身 | 使う国 |
|---|---|---|
| English (U.S.) | 下の「アメリカ向け」（math） | アメリカ |
| English (Canada) | 「アメリカ向け」と同じ | カナダ |
| English (U.K.) | 下の「イギリス向け」（maths・practise） | イギリス |
| English (Australia) | 「イギリス向け」と同じ | オーストラリア |

### 7-0. 英語の URL

| 用途 | URL |
|---|---|
| プライバシーポリシー URL（英語の4つの言語） | https://katsu-ya.github.io/keisan-renshu/en/privacy.html |
| サポート URL（英語の4つの言語） | https://katsu-ya.github.io/keisan-renshu/en/support.html |

- 公開は `tools/publish-legal.sh`（審査に出す前。公開の日に「Effective」「Last updated」と日本語のプライバシーポリシーの改定日を、その日に直す）。

### 7-1. 名前・サブタイトル

| 項目 | 文字 | 文字数 |
|---|---|---|
| アプリ名（4つの言語とも） | **Tamago Math: Times Tables** | 25 |
| サブタイトル（アメリカ向け） | **Ad-free math practice for kids** | 30 |
| サブタイトル（イギリス向け） | **No-ads maths practice for kids** | 30 |
| ホーム画面の名前 | Tamago Math（アプリの中の `en.lproj/InfoPlist.strings`） | — |

- **名前と商標の確認**（2026-11-13 にウェブで調べた）：「Tamago Math」という名前のアプリは見つからなかった。App Store の「Tamago」は卵をたたくゲームなどで、学習アプリではない。アメリカの商標では、「TAMAGO」の入ったものはレストラン（区分43）のものだけが見つかり、ソフトウェア（区分9）のものは見つからなかった。
- **★申請の前に、各国の公式のデータベースで「TAMAGO」「TAMAGO MATH」を区分9・41で確かめる**：アメリカ（USPTO Trademark Search）、イギリス（UKIPO）、オーストラリア（IP Australia）、カナダ（Canadian Trademarks Database）。バンダイの「TAMAGOTCHI」とは別の言葉だが、似ていると言われないかも見ておく（たまごの絵・名前の出し方を、たまごっちに似せない）。
- App Store Connect でアプリ名を入れたときに「すでに使われている」と出ないかも確かめる。

### 7-2. プロモーションテキスト（170文字まで）

アメリカ向け（168文字）：
```
Try it free for 30 days, no automatic charge. No ads; records stay on your device. Practice math, times tables, word problems, column math and clocks with an egg buddy.
```
イギリス向け（170文字）：
```
Try it free for 30 days, no automatic charge. No ads; records stay on your device. Practise maths, times tables, word problems, column maths and clocks with an egg buddy.
```

### 7-3. 説明文（4000文字まで）

- 値段は書かない（国ごとにちがい、App Store の「App 内課金」の欄とアプリの中に出るため。値段を変えても説明文を直さなくてよい）。自動更新の説明は入れる（ガイドライン 3.1.2）。
- あおる言葉や、ほかのアプリの名前は入れていない。

アメリカ向け（3903文字）：
```
A math practice app for elementary school kids.
Practice addition, subtraction, times tables, division, word problems, column math and telling the time, a little each day, with an egg buddy that grows as your child learns.

■ TRY IT FREE FOR 30 DAYS
- Start the free trial from the parent area. Every feature is free for 30 days.
- The trial costs nothing, and you won't be charged automatically when it ends.
- To keep using the app after that, subscribe monthly. The price for your country is shown in the app and by Apple before you pay.
- Before starting the trial, your child can try one round (10 problems).
- You can also subscribe right away without the trial (the trial is for first-time users only).
- Without a trial or subscription, records (character, badges, calendar and learning report) are never deleted, and you can always view them and make backups.

■ FOR PARENTS: MADE TO BE SAFE
- No ads.
- Starting the trial, subscribing and cancelling are only inside the parent area, which opens with a parent passcode. The screens your child uses have no purchase prompts and no links to other websites.
- Records and names are saved only on your device and are never sent anywhere.
- No analytics and no tracking.
- Works without an internet connection.

■ WHAT'S INSIDE
[Numbers]
- Choose addition, subtraction, multiplication or division, at 4 levels (1 and 2 digits).
- Times tables: pick a table (1 to 12) and practice in order or mixed up.
- Problems your child missed before come back now and then.

[Word problems]
- Short stories with everyday things (apples, stickers, money and more). Your child picks the right operation, then the answer.
- Pictures help with counting, and the problem can be read aloud (using voices on your device).

[Column math]
- Addition and subtraction with 2 and 3 digits, and multiplication (2-digit × 1-digit and 3-digit × 1-digit).
- Enter the answer in lined-up boxes, starting from the ones, just like on paper.
- Small boxes for carried and borrowed numbers (optional).
- If a place is wrong, it's highlighted with a helpful hint.

[Clock]
- Read the clock and pick from 4 answers, type the time, or move the hands yourself.
- 4 levels: o'clock and half past, 5 minutes, 1 minute, and minutes later/earlier.

[Keep going, a little each day]
- Right answers earn XP, and the egg buddy hatches and grows.
- Lots of badges to collect (with secret badges to discover).
- The calendar shows a circle for 10 problems in a day and a flower for 20.

[For Parents]
- Learning report: activity, accuracy by type and by times table, common mistakes, and column places that need practice.
- Near the end of the trial, a 30-day look back (problems solved, accuracy changes, tricky areas that improved).
- Backups to move records to a new device.
- The parent area is protected by a question for grown-ups and a 4-digit passcode.

■ FOR KIDS
- Simple English and big buttons. A large-text option is available.
- Also available in Japanese (follows your device language, or choose in the parent area).

■ PRICE AND AUTO-RENEWAL
- 30-Day Free Trial: free (first-time users only, once). No automatic charge when it ends.
- Monthly subscription: all features, renews automatically every month. The price for your country is shown before you subscribe.
- Payment is charged to your Apple ID when you confirm the purchase.
- The subscription renews automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the end of the current period.
- Manage or cancel in iPhone/iPad Settings → your name → Subscriptions, or in the app: For Parents → Manage or cancel.
- Family Sharing is supported.

Terms of Use (Apple's standard EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://katsu-ya.github.io/keisan-renshu/en/privacy.html
```

イギリス向け（3907文字。math → maths、practice（動詞）→ practise、elementary school kids → primary school children だけがちがう）：
```
A maths practice app for primary school children.
Practise addition, subtraction, times tables, division, word problems, column maths and telling the time, a little each day, with an egg buddy that grows as your child learns.

■ TRY IT FREE FOR 30 DAYS
- Start the free trial from the parent area. Every feature is free for 30 days.
- The trial costs nothing, and you won't be charged automatically when it ends.
- To keep using the app after that, subscribe monthly. The price for your country is shown in the app and by Apple before you pay.
- Before starting the trial, your child can try one round (10 problems).
- You can also subscribe right away without the trial (the trial is for first-time users only).
- Without a trial or subscription, records (character, badges, calendar and learning report) are never deleted, and you can always view them and make backups.

■ FOR PARENTS: MADE TO BE SAFE
- No ads.
- Starting the trial, subscribing and cancelling are only inside the parent area, which opens with a parent passcode. The screens your child uses have no purchase prompts and no links to other websites.
- Records and names are saved only on your device and are never sent anywhere.
- No analytics and no tracking.
- Works without an internet connection.

■ WHAT'S INSIDE
[Numbers]
- Choose addition, subtraction, multiplication or division, at 4 levels (1 and 2 digits).
- Times tables: pick a table (1 to 12) and practise in order or mixed up.
- Problems your child missed before come back now and then.

[Word problems]
- Short stories with everyday things (apples, stickers, money and more). Your child picks the right operation, then the answer.
- Pictures help with counting, and the problem can be read aloud (using voices on your device).

[Column maths]
- Addition and subtraction with 2 and 3 digits, and multiplication (2-digit × 1-digit and 3-digit × 1-digit).
- Enter the answer in lined-up boxes, starting from the ones, just like on paper.
- Small boxes for carried and borrowed numbers (optional).
- If a place is wrong, it's highlighted with a helpful hint.

[Clock]
- Read the clock and pick from 4 answers, type the time, or move the hands yourself.
- 4 levels: o'clock and half past, 5 minutes, 1 minute, and minutes later/earlier.

[Keep going, a little each day]
- Right answers earn XP, and the egg buddy hatches and grows.
- Lots of badges to collect (with secret badges to discover).
- The calendar shows a circle for 10 problems in a day and a flower for 20.

[For Parents]
- Learning report: activity, accuracy by type and by times table, common mistakes, and column places that need practice.
- Near the end of the trial, a 30-day look back (problems solved, accuracy changes, tricky areas that improved).
- Backups to move records to a new device.
- The parent area is protected by a question for grown-ups and a 4-digit passcode.

■ FOR KIDS
- Simple English and big buttons. A large-text option is available.
- Also available in Japanese (follows your device language, or choose in the parent area).

■ PRICE AND AUTO-RENEWAL
- 30-Day Free Trial: free (first-time users only, once). No automatic charge when it ends.
- Monthly subscription: all features, renews automatically every month. The price for your country is shown before you subscribe.
- Payment is charged to your Apple ID when you confirm the purchase.
- The subscription renews automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the end of the current period.
- Manage or cancel in iPhone/iPad Settings → your name → Subscriptions, or in the app: For Parents → Manage or cancel.
- Family Sharing is supported.

Terms of Use (Apple's standard EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://katsu-ya.github.io/keisan-renshu/en/privacy.html
```

### 7-4. キーワード（100文字まで）

- アプリ名・サブタイトルの言葉（math・maths・times tables・practice・kids）は入れていない。
- アメリカ向け（99文字。学年は grade）：`multiplication,addition,subtraction,division,word problems,clock,grade 1,grade 2,grade 3,homeschool`
- イギリス向け（100文字。学年は year、KS1 は Key Stage 1）：`multiplication,addition,subtraction,division,word problems,clock,year 2,year 3,year 4,homeschool,KS1`

### 7-5. このバージョンの新機能（1.2）

日本語：
```
・英語に対応しました（iPhone・iPad の言語が英語のときは英語で表示します）。これまでお使いのご家庭は、日本語のままです。「おうちのかたへ」の「言語 / Language」で切りかえられます
・そのほか、細かな改善をしました
```
英語（4つの言語）：
```
- Tamago Math is now available in English! It follows your device language, and you can also change it in For Parents → Language.
- Word problems with everyday things and money, times tables from 1 to 12, and clocks with o'clock, half past and quarter past.
- Read aloud with English voices.
```

### 7-6. App 内課金の英語（下の文は、表示名30文字・説明45文字以内。上限は入力欄で確かめる）

App 内課金とサブスクリプション グループのページで、言語「English (U.S.)」「English (U.K.)」「English (Australia)」「English (Canada)」を足し、同じ文を入れる。

| 項目 | 30日間 無料お試し | 月額 |
|---|---|---|
| 表示名 | 30-Day Free Trial | Tamago Math Monthly |
| 説明 | Free for 30 days. No automatic charge. | All features. Renews every month. |
| サブスクリプション グループの表示名 | — | Tamago Math |

- `ios/App/Keisan.storekit` にも英語（en_US）の名前を入れてある（30-Day Free Trial / Monthly Plan）。表示名は App Store Connect の方が使われる。

### 7-7. 価格と配信状況

- **配信する国**：「価格および配信状況」で、日本に **アメリカ・イギリス・カナダ・オーストラリア** を足す。EU の国は選ばない（EU の「トレーダーの登録（DSA）」はいらない）。
- **月額の価格**（サブスクリプションの「価格」→ 国ごとに手で変える）：日本 300円（今のまま）、アメリカ **$1.99**、イギリス **£1.99**、カナダ **CA$2.99**、オーストラリア **A$2.99**。★入れる前に、App Store Connect が自動で出す換算の値段も見て、最終に決める。
- **0円のお試し**：4つの国でも 0 になっているか確かめる（今は「すべての国と地域」で0円）。
- **税**：アメリカで売るので、「契約・税・口座」でアメリカの税の書類（W-8BEN）が出してあるか確かめる。4つの国の消費税・売上税は Apple が集めて納める。
- アプリの中の値段は StoreKit から受け取るので、価格を変えてもアプリを直す必要はない。

### 7-8. 審査メモ（1.2・英語。4000文字まで・3319文字。1.3 では 9-4 の 262文字を上に足して 3583文字）

```
Thank you for reviewing this update.

ENGLISH SUPPORT (added in 1.2)
- The app is now in English and Japanese. It follows the device language (Japanese -> Japanese, otherwise English).
  It can also be changed in the parent area ("言語 / Language") or in Settings -> Apps -> Tamago Math -> Language.
- Families who used the app before keep Japanese.
- English content: word problems, times tables 1-12, clock (o'clock / half past / quarter past), column math.
- English privacy policy and support pages.

ABOUT THE APP (unchanged)
Math practice for elementary school children (Kids category, ages 6-8).
- No ads, no analytics/tracking, no third-party payment SDKs. No sign-in or demo account needed.
- No network requests of its own. All data is stored only on the device.
- Children's screens have no external links and no purchase prompts.

IN-APP PURCHASES (StoreKit 2 only, inside the parent area behind the parental gate)
- "30-Day Free Trial" (non-consumable, price 0): a time-limited free trial (Guideline 3.1.1), 30 days from the purchase.
  It never charges and never converts to a subscription. First-time users only (hidden for an Apple ID that has subscribed before).
- "Monthly" (auto-renewable): all features. The price shown in the app comes from StoreKit (displayPrice).
- Before the trial starts, one 10-question practice session is available as a taste.
- Without trial/subscription, practice is locked, but records can still be viewed and backed up.
  The child's screen only says "Ask your grown-up". Tapping it opens the parental gate; it never shows prices or purchase buttons.
- "Your plan" shows the period, price, auto-renewal and how to cancel, with links to the privacy policy and the Terms of Use
  (Apple's standard EULA, after a confirmation). The Japanese commercial disclosure is shown only for the Japan storefront.
- It also has "Restore purchases" and "Manage or cancel".
- In the parent area only, the app may call Apple's rating prompt (requestReview) once per version.

HOW TO TEST THE PURCHASES (sandbox, English device)
1. On first launch, tap "Set up the trial" on the page for parents.
   Otherwise, tap "For Parents" at the bottom of the start screen.
2. Pass the parental gate (below). The first card, "Your plan", has:
   - "Start the 30-day free trial": after confirming, it shows "Free trial: 30 days left".
   - "Subscribe for ... a month": a smaller button, shown before and during the trial.
   The trial is tied to the Apple ID; to test again, clear the sandbox purchase history.

PARENTAL GATE
The first time, five digits are shown with an instruction, for example
"Type the digits above from largest to smallest" (3 7 1 5 2 -> 75321).
Other instructions: smallest to largest, reverse order, only the 1st/3rd/5th digits, the last three digits reversed,
each digit plus one. A wrong answer shows a new question.
Then choose any 4-digit passcode (not too simple, e.g. 7391) and enter it twice.
If you forget it, tap "Forgot passcode" and answer a new question.
On a Japanese device the instructions are in Japanese: 降 = descending, 昇 = ascending, 逆 = reverse,
奇 = 1st/3rd/5th digits, 末 = last three reversed, 各 = add 1 to each digit.

The parental gate uses only the question for grown-ups and the 4-digit passcode. Face ID, Touch ID and the device passcode are not used.
```

### 7-9. そのほか（1.2 で確かめること）

- **年齢制限レーティング・キッズの年齢帯**：内容は変えていないので、今のまま（4+、6〜8歳）。質問が新しくなっていたら答え直す。
- **App のプライバシー**：「データの収集なし」のまま（言語の設定や、App Store の値段・国は端末の中だけ）。
- **スクリーンショット**：英語の4つの言語に英語の画像を入れる（ステップ10）。
- **App 内課金の審査用スクリーンショット**：英語の「Your plan」を撮ったものを足してもよい（必須ではない）。
- **英語の声**：TestFlight で、英語の iPhone の声が自然か確かめる。

---

## 8. 1.2（英語版）の申請前のチェックリスト（2026-11-13）

文章は 7章、課金の英語は 7-6、価格と配信地域は 7-7、審査メモは 7-8 にあります。上から順に進めて、終わったら [x] にします。

### 8-1. TestFlight で確かめる（ビルド 1.2 (5)）：2026-11-14 済み

- [x] TestFlight にビルド 1.2 (5) が届いた
- [x] **日本語の iPhone**：前の記録が残っていた（アップデートで確かめた）
- [x] **英語の iPhone**：画面が英語になった
- [x] **英語の読み上げの声**：自然だった
- [x] **課金**：表示が正しかった
- [x] **アメリカのストアで特定商取引法に基づく表記が出ない**：Xcode の試し用の設定（`Keisan.storekit` の Storefront を United States）で確かめた（2026-11-13。Privacy Policy と Terms of Use だけが出た）。本物の iPhone では確かめていない（TestFlight の App Store の国は、サインインしている Apple アカウントの国になるため。ケーブルを使った Sandbox のテスターでの確認はしないことにした）
- [x] 英語の「Read the privacy policy」で英語の本文が出る（アプリの中のファイル）

### 8-2. 名前と商標（7-1）

- [ ] USPTO・UKIPO・IP Australia・CIPO で「TAMAGO」「TAMAGO MATH」（区分9・41）を検索して、ぶつかるものがない
  - 検索するところ：アメリカ https://tmsearch.uspto.gov/ ・イギリス https://trademarks.ipo.gov.uk/ipo-tmtext ・オーストラリア https://search.ipaustralia.gov.au/trademarks/search/quick ・カナダ https://ised-isde.canada.ca/cipo/trademark-search/srch
  - 2026-11-14 にウェブで調べた結果：「TAMAGO」だけの区分9・41の登録は見つからなかった。「TAMAGO」を含むものは、アメリカの食べ物（TAMAGO JAPAN EGG・TAMAGO PAN など）だけ。**バンダイの「TAMAGOTCHI」**はイギリスで区分28・41（データベースによっては9も）に登録があり、ほかの3つの国にもあると思われる。言葉は別だが、似ているかどうかは法律の判断なので、心配なら申請の前に弁理士に相談する。アプリでは、たまごっちを思わせる見せ方（機械の形・「育てるペット」を強く打ち出すなど）をしない
- [ ] App Store Connect でアプリ名「Tamago Math: Times Tables」を入れて、「すでに使われている」と出ない

### 8-3. App Store Connect：アプリ・バージョン

- [ ] 「App Store」タブで、新しいバージョン **1.2** を作り、ビルド **1.2 (5)** を選ぶ
- [ ] 日本語の「このバージョンの新機能」を 7-5 の日本語にする（日本語のほかの文章と画像は、そのままでよい）
- [ ] 右上の言語から、英語の4つを足す：

| 言語 | 名前・サブタイトル・プロモーション・説明文・キーワード（7-1〜7-4） | 新機能（7-5） | スクリーンショット（iPhone・iPad） |
|---|---|---|---|
| English (U.S.) | アメリカ向け | 英語 | `~/Desktop/keisan-screenshots/en-US/iphone`・`ipad` |
| English (Canada) | アメリカ向け | 英語 | `en-US` と同じ |
| English (U.K.) | イギリス向け（maths） | 英語 | `~/Desktop/keisan-screenshots/en-GB/iphone`・`ipad` |
| English (Australia) | イギリス向け（maths） | 英語 | `en-GB` と同じ |

- [ ] 4つの言語とも、「サポート URL」は `https://katsu-ya.github.io/keisan-renshu/en/support.html`
- [ ] 「App 情報」で、4つの言語の「プライバシーポリシー URL」は `https://katsu-ya.github.io/keisan-renshu/en/privacy.html`（日本語はそのまま）
- [ ] 画像は iPhone が 1206×2622（10枚）、iPad が 2064×2752（10枚）。ファイル名の番号の順に並べる（`ja/` は 1.1 と同じ内容なので、入れかえなくてよい）
- [ ] 「App 情報」のカテゴリ（教育・キッズ 6〜8歳）と年齢制限レーティング（4+）は変えない。質問が新しくなっていたら答え直す
- [ ] 「App のプライバシー」は「データの収集なし」のまま

### 8-4. App 内課金とサブスクリプション（7-6）

- [ ] 「30日間 無料お試し」に英語の4つの言語：表示名 `30-Day Free Trial`、説明 `Free for 30 days. No automatic charge.`
- [ ] 「月額」に英語の4つの言語：表示名 `Tamago Math Monthly`、説明 `All features. Renews every month.`
- [ ] サブスクリプション グループに英語の4つの言語：表示名 `Tamago Math`
- [ ] 新しい課金は作らない（製品 ID は今のまま。審査に一緒に出すものもない）

### 8-5. 価格と配信状況（7-7）

- [ ] 「契約・税・口座」で、アメリカの税の書類（W-8BEN）が「有効」になっている
- [ ] 月額の価格：日本 300円（そのまま）、アメリカ $1.99、イギリス £1.99、カナダ CA$2.99、オーストラリア A$2.99（自動の換算も見て、最終に決める）
- [ ] 0円のお試しが、4つの国でも 0（無料）になっている
- [ ] アプリの「価格および配信状況」で、日本に **アメリカ・イギリス・カナダ・オーストラリア** を足す（EU の国は選ばない）

### 8-6. 審査メモ（7-8）

- [ ] 「App Review に関する情報 → メモ」を、7-8 の英文（1.2）に入れかえる
- [ ] 連絡先（名前・電話・メール）がそのまま入っている

### 8-7. 申請の日

- [x] **英語のページを公開する**：2026-11-14 に公開した（4つの URL が開け、中身が legal/ と同じことを確かめた。GitHub Pages の公開の作業が GitHub 側の一時的なエラーで1回失敗したので、もう一度動かした）
  1. `legal/en/privacy.html` の「Effective」「Last updated」、`legal/en/support.html` の「Last updated」、`legal/privacy.html` の「改定日」を、その日の日付にしてコミット
  2. `tools/publish-legal.sh` で `katsu-ya.github.io/keisan-renshu/` に公開（日本語のプライバシーポリシーの追記も、ここで一緒に公開される）
  3. 1〜2分後に、4つの URL（`en/privacy.html`・`en/support.html`・`privacy.html`・`support.html`）が開けることを確かめる
- [ ] 1.2 の「審査用に追加」→「審査に提出」
- [ ] 「バージョンのリリース」は「手動でリリース」がおすすめ（審査が通ったあと、自分のタイミングで出せる）

### 8-8. 公開のあと

- [ ] App Store で、4つの国の英語のページと、日本語のページを見て確かめる（名前・画像・値段）
- [x] `english` ブランチを `ios-app` にまとめた（2026-11-17。早送りでまとめた。Web 版の `main` には入れていない）
- [x] `CLAUDE.local.md` の「進み具合」に公開の日を書き、iCloud Drive の控え（`math-app-private/CLAUDE.local.md`）も新しくした（2026-11-17）

---

## 9. 1.3 の申請（2026-11-25 に決めた）

同じシリーズの「にっぽん ちず たんけん」1.0 (2) が、2026-11-25 に App Review で次の2つの指摘で却下された。けいさんアプリにも同じところがあったので、1.3 で直す（見本：chiri-app の `5ace2e4`）。上から順に進めて、終わったら [x] にする。

- **Guideline 1.3（キッズカテゴリの保護者確認）**：Face ID・Touch ID は不十分 → 部品ごとなくし、大人向けの確認問題と4けたの暗証番号だけにした。1.2 まで Face ID をオンにしていた家庭も、暗証番号は Face ID をオンにする前に決めているので、そのまま開ける（オン・オフの設定は、開いたときに消す）
- **Guideline 2.3.7（スクリーンショットの値段の言葉）**：「無料」も値段の話として扱われる → 1枚目のコピーを変え、撮るときの状態を「登録中」にした（4-0）。説明文・プロモーションテキストの「30日間無料」の説明は、そのままでよい
- あわせて、日本語のサブタイトルに「計算練習」を入れる（9-1）

### 9-1. サブタイトル（日本語だけ）

| | 文字 | 文字数 |
|---|---|---|
| 1.2 まで | 広告なし｜計算・九九・筆算・時計 | 16 |
| **1.3 から** | **広告なしの計算練習｜九九・筆算・時計** | 18 |

- 英語のサブタイトル（7-1）は変えない。キーワード（1章・7-4）も変えない。

### 9-2. スクリーンショット

- 出力先：`~/Desktop/keisan-screenshots-1.3/`（`ja/`・`en-US/`・`en-GB/` の `iphone/`・`ipad/`。各10枚）。前の画像（`~/Desktop/keisan-screenshots/`）は残してある
- 1枚目：日本語「たまごと いっしょに けいさん れんしゅう」（サブ：こうこく なし・あんしんの けいさん れんしゅう）、英語「Practice math with your egg buddy」（サブ：Safe math practice with no ads）。イギリス向けは maths
- 2026-11-26：60枚を文字認識（macOS の Vision・日本語と英語）と目で確かめ、値段・課金の言葉（無料・お試し・円・料金・課金・購入・登録・月額・プラン・free・trial・price・$・£ など）が1つもないことを確かめた

### 9-3. このバージョンの新機能（1.3）

日本語は1章の「このバージョンの新機能（1.3）」。英語（4つの言語）：
```
• "For Parents" now opens with the parent passcode only (Face ID and Touch ID are no longer used). If you forgot the passcode, tap "Forgot passcode" on the passcode screen to choose a new one.
• Other small improvements.
```

### 9-4. 審査メモ

7-8 の英文（「PARENTAL GATE」の最後の行は 1.3 用に直した）の、いちばん上に次を足す：
```
CHANGES IN 1.3
- Guideline 1.3: Face ID and Touch ID have been removed. The parental gate is now only
  the question for grown-ups and the 4-digit passcode.
- Guideline 2.3.7: The screenshots no longer contain any words about price (such as
  "free" or "trial").
```

### 9-5. 申請前のチェックリスト

- [ ] TestFlight でビルド 1.3 を確かめる（2026-11-27：シミュレーターで 1.2 (5) → 1.3 (6) のアップデートを試し、記録6つと暗証番号が残り、Face ID の設定だけ消えることを確かめた。WebView の記録が消えても Preferences から戻る）：アップデートで前の記録が残る／1.2 で Face ID をオンにしていた iPhone でも、暗証番号の画面になって開ける／保護者画面に Face ID の欄がない／日本語・英語
- [x] **プライバシーポリシーとサポートを公開する（申請の前）**：2026-11-27 に日付をその日にして（`c3353b2`）公開し、4つの URL が手元の `legal/` と同じになったことを確かめた
  1. 公開する日が 2026-11-26 でなければ、`legal/privacy.html` の「改定日」、`legal/support.html` の「最終更新日」、`legal/en/privacy.html`・`legal/en/support.html` の「Last updated」をその日にしてコミット
  2. `tools/publish-legal.sh` で公開
  3. 1〜2分後に、4つの URL（`privacy.html`・`support.html`・`en/privacy.html`・`en/support.html`）が開けて、Face ID の説明が新しくなっていることを確かめる
- [ ] App Store Connect で新しいバージョン **1.3** を作り、ビルドを選ぶ
- [ ] **日本語**：サブタイトル（9-1）、新機能（1章）、説明文の「保護者向けの画面は、大人向けの確認問題と…」の行（1章）、スクリーンショット（`ja/iphone`・`ja/ipad` を全部入れかえる）
- [ ] **English (U.S.)・(Canada)**：新機能（9-3）、説明文の「The parent area is protected by a question for grown-ups…」の行（7-3）、スクリーンショット（`en-US/`）
- [ ] **English (U.K.)・(Australia)**：同じく。スクリーンショットは `en-GB/`
- [ ] 審査メモ（9-4）
- [ ] 「審査用に追加」→「審査に提出」。「バージョンのリリース」は「手動でリリース」

### 9-6. 公開のあと

- [ ] App Store で、日本語と英語のページ（サブタイトル・画像）を見て確かめる
- [ ] 2〜4週間たったら、App Store Connect の「App 分析」で、App Store の検索から見つかった数を 1.3 の前とくらべる（「計算練習」で検索したときの順位も見る）
- [ ] `CLAUDE.local.md` の「次のアップデートで直すこと」を済みにし、iCloud Drive の控え（`math-app-private/CLAUDE.local.md`）も新しくする
