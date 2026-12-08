// --- 作品データ ---
// 作品を増やすときは、下の「コピー用」をまるごとコピーして、
// worksData の [ のすぐ下に貼り、/* と */ の行を消して書き換えます。
// 一覧には上から順に、3列で並びます。
//
// type（作品の種類）：一覧の絞り込みと作品ページに表示されます。
//   1つなら type: "Prototype"、複数なら type: ["Artwork", "Exhibition"] のように書きます。
//   使う種類は site_data.js の workTypes に並べておきます。
//
// 画像の書き方：
//   "images/work01/01.jpg"                       … 同じフォルダ内の画像
//   { src: "images/work01/01.jpg", caption: "…" } … キャプション付き
//   { video: "https://www.youtube.com/embed/…" }  … YouTube / Vimeo の埋め込み
//   ""                                           … 空にすると灰色の仮画像（作成中に便利）
//
// 作品ページのしくみ：
//   左の列 … タイトル / 種類・年・素材・役割 / リード文 / 01, 02, 03 … の文章 / クレジット
//   右の列 … topImages（全体写真）→ セクションごとの写真
//   ※ site_data.js の detailLayout が "story"（初期設定）のときは縦1列：
//     thumbnail（横幅いっぱい）→ タイトル・概要 → topImages → 01 文章 → その写真 → 02 … → gallery
//   gallery … 最後にまとめて並べる写真（どちらの配置でも一番最後に出ます）
//   各セクションで使えるもの：
//     text   … 説明文（段落ごとに配列）
//     points … 箇条書き（なくてもOK）
//     images … 写真（右の列に縦に並びます）
//     notes  … そのセクションの注釈（*1 など）。文章のすぐ下に出る
//     cols: 2  … 写真を2列に並べたいとき（3列なら cols: 3）
//     { row: [写真, 写真] } … 特定の2枚だけを横に並べたいとき

/* ===== コピー用（空の作品） =====
    {
        id: "work00",
        titleEn: "",
        title: "",
        type: "Artwork",
        year: "",
        materials: "",
        role: "",
        exhibitions: [      // 展示・発表・受賞（1行に1つ。“展示名” 会場, 都道府県 の形で）
            // "会場名「展示名」出展",
            // { text: "〇〇アワード 入選", url: "https://…" }   ← リンクを付けたいとき
        ],
        thumbnail: "",
        lead: "",
        topImages: [""],
        gallery: [],        // 最後にまとめて並べる写真（3列）
        sections: [
            { title: "背景", titleEn: "Background", text: [""], images: [] },
            { title: "コンセプト", titleEn: "Concept", text: [""], images: [] },
            { title: "仕組み", titleEn: "System", text: [""], points: [], images: [] },
            { title: "制作プロセス", titleEn: "Process", text: [""], images: [] },
            { title: "展示", titleEn: "Exhibition", text: [""], images: [] }
        ],
        notes: [            // 注釈（*1 など）。なければ []
            // { text: "関連する作品・論文など", url: "?id=work00" }   ← 自分の別の作品へリンク
        ],
        credits: []
    },
===== ここまで ===== */

// ※ 画像は今は Adobe Portfolio のサーバー（cdn.myportfolio.com）から読み込んでいます。
//   Adobe Portfolio を解約すると表示されなくなるので、公開までに
//   元の画像を images/ フォルダに入れて、パスを書き換えてください。
const CDN = "https://cdn.myportfolio.com/ee3eead9-6124-4c34-b31e-4d339fdc8d2f/";

const worksData = [
    {
        id: "awai-no-kotoba",
        titleEn: "",
        title: "あわいの言葉",
        type: ["Artwork", "Exhibition"],
        year: "2026",
        materials: "iPad、紙、感熱プリンタ",
        role: "企画・制作・展示",
        exhibitions: [
            "“発酵メディア研究ゼミ展 てんてん、してん” BaBaBa, 東京"
        ],
        // 作品ページいちばん上（横幅いっぱい）と一覧のサムネイル
        thumbnail: "images/awai-no-kotoba/header.jpg",
        focusY: 0.386,      // 写真の上から38.6%の位置をヘッダー・一覧の中心にする（以前のAdobeの切り抜きと同じ）
        mediaRows: [1, [2, 2], 1],   // 写真の並び：1枚目を大きく、ウェブ画面4枚を2枚ずつ（ひとまとまり）、展示風景を大きく
        // リード文：\n のところで改行される（文の切れ目で改行）
        lead: [
            "私が過ごした一日に、いくつの題名がつくだろう。",
            "「自分で書いたはずの日記に、小説を読むような気持ちで出会い直したい。」",
            "同じ小説を読み返すと、昔は気にならなかった一行が、今はなぜか心に残ることがあります。日記でもそんなふうに、あの日、何気なく書いたひと言に、今日の私がなぜか励まされることがある。もしかしたら書いたときの気持ちを、少し勘違いして受け取ることもあるかもしれません。時間と距離を隔てて「読む」ことで、過ぎたはずの一日は、あとから少し変わって現れます。",
            "『あわいの言葉』は、過去の日記をAIが短い読み物に語り直し、それを読んで書いた一行のあとがきから、その日の題名が生まれていく作品です。もとは私が自分の日記を読み返すためのツールとしてつくり、展示では「読んで、あとがきを書く」役を来場者にひらきました。"
        ],
        // ヘッダーと同じ写真は載せない
        topImages: [],
        sections: [
            {
                title: "仕組み",
                titleEn: "System",
                text: [
                    "もともとは、私が自分の日記を読み返すためにつくったツールです。*1",
                    "まず、過去の日記からキーワードを抽出してバラバラに配置し、AIがだれかの視点から語り直します。届くのは、題名のない短い読み物です。",
                    "誰かの話のように自分の日記を読んでみる。テクノロジーが生むその距離に、ふと昔の自分を見つける。そのとき心に残ったことを、今の私が一行のあとがきにします。",
                    "あの日の日記と、今日のあとがき。AIがこの二つの言葉から、その一日に初めて題名をつけます。"
                ],
                // 注釈（*1）：文章のすぐ下に出る。作品のウェブサイトへのリンク
                notes: [
                    { mark: "*1", text: "『あわいの言葉』ウェブサイト（デモ版）", url: "https://class.ephemere.io/grads2026/yamamotodemo.html" }
                ],
                images: [
                    { src: "images/awai-no-kotoba/01-ipad.jpg", caption: "" },
                    { src: "images/awai-no-kotoba/02-web1.jpg", caption: "" },
                    { src: "images/awai-no-kotoba/02-web2.jpg", caption: "" },
                    { src: "images/awai-no-kotoba/02-web3.jpg", caption: "" },
                    { src: "images/awai-no-kotoba/02-web4.jpg", caption: "" }
                ]
            },
            {
                title: "展示",
                titleEn: "Exhibition",
                text: [
                    "展示では、この「読んで、あとがきを書く」役を来場者にひらきました。",
                    "会場には、私の3か月分の日記の断片を綴じた一冊「無題の日々」があります。ページを開くと、その日の日記から拾った言葉だけが、余白のあちこちに散らばっています。",
                    "来場者はiPadのアプリで短い読み物を読み、一行のあとがきを書きます。AIがつけた題名は感熱プリンタで栞に刷られ、日記帳の同じ日付のページに挟まれます。同じ日を何人かが読むと、一つのページにいくつもの題名が重なっていきます。",
                    "あとで私がそのページを開くと、そこにあるのは、あの日の私が書いた言葉の断片と、誰かが読んで残した題名です。この人は、どの言葉に立ち止まったのだろう。栞とページの言葉を行き来しながら、私もまた、自分が過ごした一日を想像します。",
                    "最後に冊子をとじると、これまでの日々の言葉と、挟まれた栞の堆積が透けて浮かび上がります。"
                ],
                images: [
                    { src: "images/awai-no-kotoba/03-space.jpg", caption: "発酵メディア研究ゼミ「てんてん、してん」展示風景" }
                ]
            }
        ],
        gallery: [],
        notes: [],
        credits: []
    },

    {
        id: "alternative-isu",
        titleEn: "",
        title: "オルタナティブイス",
        type: ["Artwork", "Exhibition"],
        year: "2026",
        materials: "椅子、スピーカー、声、パフォーマンス",
        role: "共同制作（5名）",
        exhibitions: [
            "“CCBT × 舞台芸術祭「秋の隕石」Future Ideations Camp Vol.9” 東京芸術劇場, 東京"
        ],
        thumbnail: "images/alternative-isu/header.jpg",
        // リード文（段落ごとに配列で）
        lead: [
            "公園や広場のようなパブリックスペースに座ると、都市のなかに小さなプライベートスペースが生まれる。しかしそのあわいは、あまりに脆い。\n隣に誰かが座れば伝わる体温、どこかから聞こえくる音。\n気配に触れられた身体は揺らぎ、私と他者のあわいが少しずつ押し広げられていく。",
            "立ち去ることも追い払うこともできない椅子の上で、介入されると同時に介入してもいる、関係性のせめぎあいに身を置く。\nプライベートは共存するのか。体験者もまた、誰かにとっての他者かもしれない。",
            "立ち上がったあとに残るのは、誰のものともつかない痕跡だけ。\n次にパブリックスペースで腰を下ろすとき、隣の席との関係は、どのようになっているだろうか。"
        ],
        topImages: [],
        sections: [
            {
                title: "背景",
                titleEn: "Background",
                text: [
                    "池袋の街を歩いていると、いろいろなところが椅子にされている様子を見かける。時には階段、時には花壇の端、時には三角コーンも。誰かが近くにいると座りづらいこともあるかもしれないけれど、誰かが座っているから、ここは座ってもいいのだと安心することもある。",
                    "座るという行為において、人と人、そしてものの関係性はどのように語ることができるか、を考える。"
                ],
                images: [
                    { src: "images/alternative-isu/01-1.jpg", caption: "" }
                ]
            },
            {
                title: "パフォーマンス",
                titleEn: "Performance",
                text: [
                    "会話を流すスピーカーを人が持って移動する。座っている人がその場にとどまっていても、声の聞こえてくる位置と距離が変わる。人の身体と紐づいているはずの声が、バラバラに扱われた時、そこで生まれるのは声による距離感か、身体による距離感か。"
                ],
                // Googleドライブの動画（「リンクを知っている全員」が見られる共有設定にしておく）
                images: [
                    { video: "https://drive.google.com/file/d/1OxWxEMTdUAoMiO6s851KZHjon5z3kCKo/preview", caption: "パフォーマンス記録" }
                ]
            },
            {
                title: "展示",
                titleEn: "Exhibition",
                text: [
                    "ベンチに座ると、真横のスピーカーが自分を挟んで会話が始まる。普段だとありえないような状況だが、実際に座ってみると、自分を無視されて挟んで行われる状態から、もしかしたら真横の人に私はみえていないのではないか？という疑問が現れる。もしかしたら自分はオバケなのかもしれない。いや、むしろ両隣の声がオバケなのか？",
                    "公共空間でありえない状況を作り出すことで、普段は見えてこない公共空間がそこに立ち上がるのではないだろうか。"
                ],
                images: [
                    { src: "images/alternative-isu/03.jpg", caption: "" },
                    { src: "images/alternative-isu/03-1.jpg", caption: "" },
                    { src: "images/alternative-isu/03-2.jpg", caption: "" },
                    // コラージュ椅子と、その構想スケッチを横に並べる
                    { row: [
                        { src: "images/alternative-isu/03-3.jpg", caption: "オルタナティブ椅子：街中の座れるかもしれない場所のコラージュ椅子" },
                        { src: "images/alternative-isu/03-4.jpg", caption: "構想スケッチ：座れそうな場所を、座る人の視点で撮った写真を同じ方向に貼る" }
                    ] }
                ]
            }
        ],
        gallery: [],
        notes: [],
        credits: [
            { label: "Members", value: "貝ヶ石奈美 / Kaigaishi Nami、八木勇城 / Yagi Isaki、山本桐依 / Yamamoto Kirie、林文萱 / Lin Wenxuan、watakou" },
            { label: "Photo", value: "今井竜也" }
        ]
    },

    {
        id: "broken-cup",
        titleEn: "",
        title: "壊れたカップはなにかのすみか？",
        type: "Workshop",
        year: "2026",
        materials: "粘土、日用品の小物、パンフレット、3Dプリント道具",
        role: "企画・開催",
        exhibitions: [
            "“にちなんいろフェス” 日南町役場, 鳥取"
        ],
        thumbnail: "images/broken-cup/header.jpg",
        // 写真の並び：1行に何枚並べるか。[2, 2] のように [ ] で囲むと、その行をひとまとまりにして上下を少し空ける
        mediaRows: [1, 1, 1, 1, 1, 1, 1, 2],
        lead: "崩れたブロックの隙間をすみかにすると言われているオオサンショウウオ。変形は「こわれ」ではなく、新しい使い道の始まりかもしれません。ワークショップでは、身体やへんてこな道具を使った日常の動きで、粘土のカップを変形させます。生まれたゆがみやでこぼこを、別のモノのすみかとして見つめ直しませんか？",
        topImages: [],
        sections: [
            {
                title: "背景",
                titleEn: "Background",
                text: [
                    "日南町の川では、水の流れが護岸ブロックを削り、そこにできた隙間がオオサンショウウオのすみかになることがあります。人にとっては修理したい「こわれ」が、そこに身を寄せる生きものにとっては、ちょうどよい形になっている。その関係に興味を持ちました。",
                    "彼らの生活を人間スケールで取り出してみたい。すると身近なカップでも、同じことを体験できるかもしれないと考えました。カップとして見ると気になる割れやへこみも、そこに小物をひとつ置いてみると、その小物がぴたりと収まる場所に見えてきます。普段なら捨ててしまう形でも、視点を変えてみると他の使われ方があるかもしれない、それを自分の手で探してみる体験を企画しました。"
                ],
                images: []
            },
            {
                title: "プログラム",
                titleEn: "Program",
                text: [
                    "参加者は動詞カードを選び、そこに書かれた動きを、身体やへんてこな道具を使って試します。レベル1から3へと進むうちに、粘土のカップには思いがけないへこみや隙間ができます。",
                    "今度は、小物を手に取って、そのでこぼこにあててみます。どの小物が、どんな向きなら収まるだろう。ぴたりとくる居場所が見つかったら、その「すみか」に名前をつけます。最後に、小物がそこに収まった様子を撮影し、記録を残していきます。"
                ],
                images: []
            },
            {
                title: "当日の様子",
                titleEn: "Workshop",
                text: [],
                images: [
                    { src: "images/broken-cup/boards.jpg", caption: "" },
                    { src: "images/broken-cup/pamphlet-1.jpg", caption: "" },
                    { src: "images/broken-cup/pamphlet-2.jpg", caption: "パンフレットより「川のすみかのひみつ」" },
                    { src: "images/broken-cup/pamphlet-3.jpg", caption: "パンフレットより「WSのながれ」" },
                    { src: "images/broken-cup/pamphlet-4.jpg", caption: "" },
                    { src: "images/broken-cup/cup.jpg", caption: "粘土のカップ" },
                    { src: "images/broken-cup/table.jpg", caption: "" },
                    { src: "images/broken-cup/dougu.jpg", caption: "へんてこ道具" },
                    { src: "images/broken-cup/tools-table.jpg", caption: "カップの変形に使う、3Dプリントした道具" },
                    { src: "images/broken-cup/sakuhin1.jpg", caption: "" },
                    { src: "images/broken-cup/sakuhin2.jpg", caption: "" },
                    { src: "images/broken-cup/sakuhin3.jpg", caption: "" },
                    { src: "images/broken-cup/record-sheet.jpg", caption: "" }
                ]
            }
        ],
        gallery: [],
        notes: [],
        credits: [
            { label: "企画・制作", value: "早稲田大学大学院 基幹理工学研究科 表現工学専攻 橋田研究室　山本桐依、大山晴生、本田亮斗" },
            { label: "協力", value: "日南町教育委員会 事務局 主幹学芸員 伊田直起" }
        ]
    },

    {
        id: "dekoboko-shoes",
        titleEn: "",
        title: "でこぼこ靴で街を歩く",
        type: ["Workshop", "Prototype"],
        year: "2026",
        materials: "",
        role: "",
        thumbnail: "images/dekoboko-shoes/header.jpg",   // 作品一覧の写真
        focusY: 0.84,
        hero: "images/dekoboko-shoes/hero.jpg",          // 作品ページ上部の写真（一覧と別にしたいときだけ）
        heroFocusY: 0.68,
        lead: [
            "「靴底の形が変わったら、歩きたくなる場所も変わるだろうか」",
            "岩の隙間をすみかにするオオサンショウウオを手がかりに、でこぼこの靴底で街を歩きながら、自分の足にとっての「すみか」を探してみるワークショップのアイデアです。",
            "鳥取県日南町でのワークショップを考えるなかで、オオサンショウウオが川底の岩と岩の心地よい隙間を探し、暮らしていることに興味を持ちました。\n街を歩くとき、私たちは平らで歩きやすいアスファルトを選んでいます。でも、自然の中で拾った小石や枝が、靴底についていたらどうでしょう。いつもなら歩きづらいと感じるでこぼこした山道や砂利道に、むしろ足を置いてみたくなるかもしれません。",
            "そうして気がつけば、オオサンショウウオのように、自分が心地よく収まるでこぼこを探し、勝手に足が動き出していきます。道で拾った小石が、いつもの道に心地よいと思える場所を増やしてくれる、そんな体験を考えています。",
            "オオサンショウウオの体を真似るのではなく、彼らが心地よいと感じる場所の選び方を、自分の足で追体験してみる。そこから、だれかの暮らしを想像することを目指しています。"
        ],
        topImages: [
            { src: "images/dekoboko-shoes/shoe.jpg", caption: "" },
            { src: "images/dekoboko-shoes/roots.jpg", caption: "" },
            { src: "images/dekoboko-shoes/making.jpg", caption: "" }
        ],
        sections: [],
        credits: []
    },

    {
        id: "touch-leaves",
        titleEn: "",
        title: "葉っぱを触ってみる",
        type: "Prototype",
        year: "2026",
        materials: "",
        role: "",
        thumbnail: "images/touch-leaves/01-crayon.jpg",
        hero: false,   // 上部の大きな写真は出さず、写真はすべて右の列に並べる
        lead: [
            "葉の表面をこすると、葉にどんな変化が起きるのかを試した。",
            "やすりで葉をこすると、やすりの目に葉の繊維が入り込み、クレヨンで塗ったように色が移った。こする範囲や向きを変えると、色が付く場所や形を変えることができる。",
            "一方、こすった葉の方を見ると、その部分だけ水をはじかなくなっていた。葉の表面は本来水をはじくが、こすることでその性質が失われたようだ。ただ、やすりは削る力が強く、葉がすぐに薄くなってしまう。そこで、こする道具を歯ブラシに変えてみた。",
            "歯ブラシで軽くこすった部分は、乾いているあいだは周りと見分けがつかない。ところが水で濡らすと、そこにだけ水が染み込み、色の違いとして形が浮かび上がった。例えば葉を三角形にこすって濡らすと、三角形だけが現れた。",
            "この性質を使えば、普段は見えず、雨や水やりで濡れたときに初めて浮かび上がる形をつくれるかもしれない。"
        ],
        mediaRows: [1, 2, 2],
        topImages: [],
        sections: [
            {
                title: "実験",
                titleEn: "Experiments",
                hideTitle: true,   // 文章はリードにまとめたので、見出しは出さない
                text: [],
                images: [
                    { src: "images/touch-leaves/01-crayon.jpg", caption: "クレヨンのように色素が移る" },
                    { src: "images/touch-leaves/02-1-file.jpg", caption: "やすりで丸部分をこすった" },
                    { src: "images/touch-leaves/02-2-file-wet.jpg", caption: "濡らした後" },
                    { src: "images/touch-leaves/03-1-brush.jpg", caption: "歯ブラシで三角部分をこすった" },
                    { src: "images/touch-leaves/03-2-brush-wet.jpg", caption: "濡らした後" }
                ]
            }
        ],
        credits: []
    },

    {
        id: "mirror",
        titleEn: "",
        title: "心の奥が映し出される鏡",
        type: "Prototype",
        year: "2026",
        materials: "鏡、UVレジン",
        role: "",
        thumbnail: CDN + "381dfd6e-571f-408d-9366-ffeafccf5d1b_rwc_0x59x1197x935x1197.png?h=8fedcc9cb0f641ba75022a808033ad52",
        lead: [
            "鏡に映った頬を、しずくが伝っているように見えます。それは涙にも、汗にも、ただの水滴にも見えます。鏡面にUVレジンでしずくの形をつくり、同じ鏡をのぞいても、見る人やそのときの気持ちによって違うものが見えてくる体験を探りました。",
            "実験で鏡に水をつけてみると、水が自分の肌を流れているようで涼しく感じる人もいれば、涙が流れているように悲しく感じる人もいました。",
            "今日はただの水滴に見えたものが、別の日には涙に見える。そんなしずくの見え方に、そのときの自分の気持ちがふと映ることがあるのではないかと考えました。"
        ],
        topImages: [
            { src: CDN + "85f36d0b-f3f7-4a7b-bf77-93a42d0511cb_rw_1200.png?h=344de7765237d6512b6ecddb49042f39", caption: "実際に使用している例" }
        ],
        sections: [],
        credits: []
    },

    {
        id: "wave-boundary",
        titleEn: "WAVE BOUNDARY",
        title: "水の向こうの私",
        type: ["Artwork", "Exhibition"],
        year: "2025",
        materials: "water, half mirror, camera, projector",
        role: "",
        thumbnail: CDN + "421d6231-5251-4e95-ac88-5e94b5550345_rw_1920.jpg?h=784dac15023e56e88c84745e11e7a0f0",
        lead: "水とハーフミラー、カメラ、プロジェクターを用いて、自己像が複数の時間と層を持って重なって現れる状況を表現したインスタレーション。",
        topImages: [
            { video: "https://www-ccv.adobe.io/v1/player/ccv/Jznyd6zkNIp/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "展示の様子" },
            { video: "https://www-ccv.adobe.io/v1/player/ccv/CE9BNQWEemk/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View" }
        ],
        sections: [
            {
                title: "背景",
                titleEn: "Background",
                text: [
                    "水面に映る自分の像は、鏡のようにそこにある一方で、波紋によって簡単に揺らぎ、不確かなものにもなる。",
                    "幼い頃水たまりをのぞきこんだときに、少しの揺れで自分ではない何かが写っているように感じられる瞬間があった。そしてそれを見た時、少し怖いような、でも綺麗なといった不思議な感覚を覚えた記憶が今も残っている。そこから、自分と自分ではないものの境界が揺らぐ場所に興味を持つようになった。"
                ],
                images: []
            },
            {
                title: "仕組み",
                titleEn: "System",
                text: [
                    "この作品では、水とハーフミラー、カメラ、プロジェクターを用いて、自己像が複数の時間と層を持って重なって現れる状況を表現した。",
                    "水と鏡によって揺らぐ反射像、ハーフミラー越しに捉えられる身体、そして少し前の自分の動きが投影として重なり合うことで、現在の自分の手、反射された自分の手、過去の動きの痕跡の映像を同時に見ることができる。"
                ],
                images: [
                    { src: CDN + "421d6231-5251-4e95-ac88-5e94b5550345_rw_1920.jpg?h=784dac15023e56e88c84745e11e7a0f0", caption: "水に映像（光）を投影することによって生まれる反射光のゆらめき" },
                    { src: CDN + "422e8d7b-8809-4773-b7fd-4d380318283e_rw_1920.png?h=d1091d08ff9621ca26d70c559696c51e", caption: "システム概要図" }
                ]
            },
            {
                title: "コンセプト",
                titleEn: "Concept",
                text: [
                    "私はこの作品を通して、自分の動きが空間の中に痕跡として残りつづける感覚や、自己像が一つに定まらず揺れ続ける感覚を体験として立ち上げる、という試みを行った。",
                    "像を見ることは単に自分を見ることではなく、むしろ自分の輪郭が曖昧になっていく過程を見ることでもある。その不確かさに触れることを通して、身体と像、現在と過去、自分と自分ではないものの境界についてさらに考えることにつながるだろう。"
                ],
                images: []
            }
        ],
        credits: []
    },

    {
        id: "akasaki-actor",
        titleEn: "AKASAKI - とろい",
        title: "AKASAKI - とろい ＜Actor＞",
        type: "Performance",
        year: "2025",
        materials: "ダンス、ロトスコープ・アニメーション",
        role: "Dancer・Rotoscope Actor",
        exhibitions: [
            "AKASAKI公式YouTube／2025年10月19日公開"
        ],
        thumbnail: "images/akasaki-actor/01.jpg",
        hero: false,   // 上部の大きな写真は出さず、動画から始める
        lead: [
            "「とろい」は、記憶のなかの人と風景を描いた、AKASAKIのリリックビデオ。監督とアニメーションはSorao Sakimuraが担当した。",
            "私はダンサー・ロトスコープアクター（ロトスコープは、実写の動きをなぞってアニメーションにする手法）として参加し、アニメーションのもとになる振り付けをつくり、撮影で実際に踊った。"
        ],
        topImages: [
            { video: "https://www.youtube.com/embed/BLthD0waKH0" }
        ],
        gallery: [],
        sections: [
            {
                title: "映像",
                titleEn: "Stills",
                hideTitle: true,
                text: [],
                images: [
                    { src: "images/akasaki-actor/01.jpg", caption: "" },
                    { src: "images/akasaki-actor/02.jpg", caption: "" },
                    { src: "images/akasaki-actor/03.jpg", caption: "" },
                    { src: "images/akasaki-actor/04.jpg", caption: "" },
                    { src: "images/akasaki-actor/05.jpg", caption: "" },
                    { src: "images/akasaki-actor/06.jpg", caption: "" }
                ]
            }
        ],
        credits: [
            { label: "Music & Words", value: "AKASAKI" },
            { label: "Director・Animator", value: "Sorao Sakimura" },
            { label: "Dancer・Rotoscope Actor", value: "Kirie Yamamoto" },
            { label: "Photographer", value: "Tomohiro Hayashi" }
        ]
    },

    {
        id: "ozm-sis-02",
        titleEn: "OZM_SIS Vol.02",
        title: "",
        type: "Performance",
        year: "2025",
        materials: "",
        role: "Dancer",
        thumbnail: CDN + "1045b201-3fb6-48c3-a852-46e32fe97736_rwc_472x0x2261x1768x2261.png?h=f54324f08023c5783e1e95f057fe80ae",
        lead: "ダンサーとして、身体の動きからリアルタイムに映像を生成するパフォーマンスプロジェクトに参加した。映像を司るVJと、身体を司るダンサーが互いに反応し合いながら、その場で変化し続ける空間表現をつくる試み。",
        topImages: [
            { video: "https://www.youtube.com/embed/Y7insDEBOO4?list=PLmxz7z2JTVzXsFllX0cdyZmLnxeDdrIgU" },
            CDN + "f15eca3d-0be0-4dd0-a6c1-975b21a29976_rw_1920.jpeg?h=6fe6df95b530974cc2e1e896d09ed2a4"
        ],
        sections: [
            {
                title: "構成",
                titleEn: "Structure",
                text: [
                    "パフォーマンスは、初めに音だけが流れる状態から始まる。ダンサーは鑑賞者が座る空間の中を縫うように動き始め、鑑賞者の中に演者が混ざり込むことで、「見る人」と「見られる人」の境界が少しずつ曖昧になっていく。"
                ],
                images: [
                    CDN + "4ab5d990-d98b-4546-917f-01f2f0da9d2e_rw_1920.jpeg?h=0a2883fd9b59eb1eb9e83ce271e14ace",
                    CDN + "b8cb527d-9bf3-4fae-9e80-13747755fe92_rw_1920.jpeg?h=681152ddbc37550f280dcf9f6cfbc737"
                ]
            },
            {
                title: "コンセプト",
                titleEn: "Concept",
                text: [
                    "身体の動きは映像に影響を与え、映像の変化はまたダンサーの動きや空間の印象に影響を与える。この作品では、ダンサー、VJ、音、映像、鑑賞者の反応が相互に関わり合うことで、表現が固定されず、その場だけの今しかない表現の誕生を全員で作り上げる。",
                    "鑑賞者も単に作品を見る存在ではなく、空間の中にいることで表現の一部となる。"
                ],
                images: [
                    CDN + "5a62e41c-516b-42da-8cdf-44fcad624bde_rw_1200.jpeg?h=a87485ec17475456e07f99db07023739"
                ],
            }
        ],
        credits: [
            { label: "Dancer", value: "山本桐依" },
            { label: "VJ", value: "上手勇輝" },
            { label: "DJ", value: "後藤汰誓" }
        ]
    },

    {
        id: "time-edge",
        titleEn: "time edge",
        title: "",
        type: "Prototype",
        year: "2024",
        materials: "Processing",
        role: "",
        thumbnail: CDN + "c00ee6fe-9176-4407-9b47-e934dabbd2cf_rwc_241x0x2041x1596x2041.png?h=89221770c3de5fcaea6d66bb97b765af",
        lead: "【書くこと】元サイトに説明文がなかったので空けてあります。2つの映像実験に共通するテーマ。",
        topImages: [],
        sections: [
            {
                title: "過去の自分と出会える輪郭",
                titleEn: "Processing",
                text: ["【書くこと】この実験で試したこと。"],
                images: [
                    { video: "https://www-ccv.adobe.io/v1/player/ccv/Q2MZWRzq9DY/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View" }
                ]
            },
            {
                title: "ドット化する自分",
                titleEn: "Processing",
                text: ["【書くこと】この実験で試したこと。"],
                images: [
                    { video: "https://www-ccv.adobe.io/v1/player/ccv/Nm3EwgYmt8Y/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View" }
                ]
            }
        ],
        credits: []
    },

    {
        id: "melodic-creator",
        titleEn: "Melodic Creator",
        title: "",
        type: "Prototype",
        year: "2024",
        materials: "Processing, Arduino, M5Stick",
        role: "",
        thumbnail: CDN + "837bc66c-add7-4b16-a3f1-0b8eb25dc1cd_rw_1200.png?h=248283578c048aecea9bf2795ceaa1f3",
        lead: "デバイスの傾きによって画面上の点を動かし、生成されたイラストに触れることで音と視覚効果が生まれる演奏体験を制作。",
        topImages: [
            CDN + "837bc66c-add7-4b16-a3f1-0b8eb25dc1cd_rw_1200.png?h=248283578c048aecea9bf2795ceaa1f3",
            { video: "https://www-ccv.adobe.io/v1/player/ccv/JyR65EV5ZyL/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View" }
        ],
        sections: [
            {
                title: "仕組み",
                titleEn: "System",
                text: [
                    "画面上に現れるイラストは、生成されるたびに位置や色が変化するため、同じ操作をしても毎回異なる音が生まれる。"
                ],
                points: [
                    "Processing + Arduino で制作",
                    "M5Stick を入力とし、Arduino を通じて Processing に動作の加速度や傾きの情報を送信"
                ],
                images: []
            },
            {
                title: "コンセプト",
                titleEn: "Concept",
                text: [
                    "この作品で目指したのは、ゲームのように正解やゴールを達成する体験ではなく、偶然生まれる音や動きを楽しみながら、その場にいる人同士がゆるやかに関わっていく体験である。",
                    "操作する人は、音を正確に鳴らす演奏者というよりも、画面の中の図形と出会いながら、音や映像の変化を探っていく存在になる。"
                ],
                images: []
            },
            {
                title: "展望",
                titleEn: "Next",
                text: [
                    "今後は、複数人が同時に参加し、それぞれの操作によって生まれる音や視覚効果が重なり合うことで、一人ではつくれない即興的な演奏空間へと発展させたいと考えている。"
                ],
                images: []
            }
        ],
        credits: []
    }
];
