// --- サイト全体の情報（名前・メニュー・プロフィール・連絡先） ---
// ここを書き換えるだけで、ヘッダー・Profile・Contactに反映されます。

const siteData = {
    name: "KIRIE YAMAMOTO",       // 左上のロゴ文字
    nameJa: "山本 桐依（やまもと きりえ）",
    copyright: "© 2026 Kirie Yamamoto. All rights reserved.",

    // ヘッダーのメニュー
    menu: [
        { label: "WORKS", page: "works" },
        { label: "PROFILE", page: "profile" },
        { label: "CONTACT", page: "contact" }
    ],

    // 作品の種類。この順番で一覧の絞り込みボタンが並びます
    // 増やしたいときは "Installation" などを追加し、works.js の type に同じ文字を書きます
    // 1つの作品に複数付けるときは type: ["Artwork", "Exhibition"] のように書きます
    workTypes: ["Artwork", "Workshop", "Prototype", "Performance", "Exhibition"],

    // 作品ページの配置
    //   "story"   … 上から順に読む縦1列（メイン写真 → 概要 → 01 背景 → その写真 → 02 … → 最後にギャラリー）
    //   "columns" … 左に文章、右に写真の2列
    detailLayout: "story",

    // ヘッダー右端のInstagramアイコン（使わないときは "" ）
    instagram: "https://www.instagram.com/kiiri__ne/",

    profile: {
        // ※ Adobe Portfolio から読み込んでいる画像です。公開前に images/ に移してください
        image: "images/profile/profile.jpg",
        bio: [
            "2003年生まれ。",
            "幼い頃から続けてきたダンスの経験を通して、身体の動きが音や光、空間と融合することで変化していく表現に強く惹かれる。そこから、映像や照明を用いた空間演出、没入型のアート作品など、鑑賞者の身体ごと巻き込む表現に関心を持つようになる。",
            "はじめは主に映像デザインを学び、サークル活動ではLIVE演出やファッションショーにおける映像制作、空間演出に取り組んだ。活動を続けるうちに、私が惹かれるのは単に美しい映像ではなく、鑑賞者の動きや環境によって体験が変化し、次に何が起こるかわからない感覚なのだと気づく。以降、プログラムを用いた映像表現やインタラクティブな作品制作にも取り組みながら、映像・音・空間・身体がどのように関係し合うことで、より豊かな体験が生まれるのかを考える。",
            "現在は早稲田大学院の表現工学専攻に移り、時間感覚や自分と他者の境界の曖昧さ、自然の中にある揺らぎや不確定さに関心を持ち、人が普段は見過ごしている感覚をどのように体験として立ち上げられるかを探っている。",
            "私が目指すのは、子どもから大人まで世代に関係なく「これは何だろう」「もっと見てみたい」と問いを持ちながら面白がり、新しい世界と出会えるものづくりである。作品の技術や仕組みだけでなく、鑑賞者がどこに立ち何を感じ、どのように空間の中を進んでいくのかまで含めて考えながら、見たことのない体験を考え形にしていきたいと考えている。"
        ],
        // 経歴（新しい順）
        // 書き方：年 ｜ “展示名” 会場, 都道府県 ｜ work（作品名）・workId（作品ページのid）・role（何をしたか）
        history: [
            {
                heading: "Education",
                items: [
                    { year: "2026–", text: "早稲田大学大学院 基幹理工学研究科 表現工学専攻 在学中" },
                    { year: "2026", text: "九州大学 芸術工学部 芸術工学科 メディアデザインコース 卒業" }
                ]
            },
            {
                heading: "Exhibitions",
                items: [
                    { year: "2026", text: "“発酵メディア研究ゼミ展 てんてん、してん” BaBaBa, 東京", work: "あわいの言葉", workId: "awai-no-kotoba", role: "出展" },
                    { year: "2026", text: "“Future Ideations Camp Vol.9” 東京芸術劇場, 東京", work: "オルタナティブイス", workId: "alternative-isu", role: "共同制作" },
                    { year: "2025", text: "“メディアなんでも展” 九州大学大橋キャンパス, 福岡", work: "水の向こうの私", workId: "wave-boundary", role: "出展" }
                ]
            },
            {
                heading: "Workshops",
                items: [
                    { year: "2026", text: "“にちなんいろフェス” 日南町役場, 鳥取", work: "壊れたカップはなにかのすみか？", workId: "broken-cup", role: "企画・制作" }
                ]
            },
            {
                heading: "Performances",
                items: [
                    { year: "2025", text: "AKASAKI “とろい” リリックビデオ", workId: "akasaki-actor", role: "ダンサー・ロトスコープアクター" },
                    { year: "2025", text: "“ozm_sis vol.2” Artist Cafe Fukuoka, 福岡", workId: "ozm-sis-02", role: "ダンサー" }
                ]
            }
        ]
    },

    contact: {
        text: "制作依頼・展示・取材などのご相談は、以下のメールアドレスまでお気軽にご連絡ください。",
        email: "yamamoto.kirie.723@gmail.com"
    }
};
