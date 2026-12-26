// --- 表示を組み立てるファイル ---
// ふだん書き換えるのは site_data.js と works.js だけで大丈夫です。
//
// URLの形：
//   ./                → 作品一覧
//   ./?id=work01      → 作品ページ
//   ./?page=profile   → プロフィール
//   ./?page=contact   → 連絡先
// 1枚のHTMLの中で表示を切り替えるので、GitHub Pages や Vercel にそのまま置けます。

const BASE_TITLE = document.title;

document.addEventListener("DOMContentLoaded", () => {
    if (typeof siteData === "undefined" || typeof worksData === "undefined") {
        console.error("site_data.js または works.js が読み込まれていません。");
        return;
    }
    renderHeader();
    renderWorksList();
    renderProfile();
    renderContact();
    bindInternalLinks(document);
    setupMenu();
    route(false);
    window.addEventListener("popstate", () => route(false));
});

/* ---------- 小さな道具 ---------- */

// 文字をHTMLとして安全に入れるための変換
function esc(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// type は "Artwork" でも ["Artwork", "Exhibition"] でもOK。いつも配列で返す
function typesOf(work) {
    if (!work.type) return [];
    return Array.isArray(work.type) ? work.type : [work.type];
}

function pad(n) {
    return String(n).padStart(2, "0");
}

// 写真・動画1つ分のHTML。src が空なら灰色の仮画像を出す
function mediaHTML(item, alt) {
    // { row: [写真, 写真] } と書くと、2枚を横に並べる
    if (item && Array.isArray(item.row)) {
        return `<div class="media-row">${item.row.map(x => mediaHTML(x, alt)).join("")}</div>`;
    }
    const obj = typeof item === "string" ? { src: item } : (item || {});
    const caption = obj.caption ? `<figcaption>${esc(obj.caption)}</figcaption>` : "";
    if (obj.video) {
        return `<figure class="figure is-video"><div class="video"><iframe src="${esc(obj.video)}" title="${esc(alt)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>${caption}</figure>`;
    }
    const media = obj.src
        ? `<img src="${esc(obj.src)}" alt="${esc(alt)}" loading="lazy">`
        : `<div class="ph" aria-hidden="true"><span>Image</span></div>`;
    return `<figure class="figure">${media}${caption}</figure>`;
}

// 展示・発表・受賞の一覧（奥野さんのサイトのように、年の下に小さく並べる）
// exhibitions: ["会場「展示名」出展", { text: "…", url: "https://…" }]
function exhibitionsOf(work) {
    const list = (work.exhibitions || []).slice();
    if (!list.length && work.venue) list.push(work.venue);
    return list.map(x => typeof x === "string" ? { text: x } : x).filter(x => x.text);
}

function linkOrText(item, cls = "") {
    if (!item.url) return esc(item.text);
    const internal = item.url.startsWith("?");
    return `<a class="${cls}" href="${esc(item.url)}"${internal ? ` data-work="${esc(new URLSearchParams(item.url.slice(1)).get("id") || "")}"` : ` target="_blank" rel="noopener"`}>${esc(item.text)}</a>`;
}

// タイトル下のキャプション：年・種類 → 展示・発表・受賞 → 素材・役割
// リード文：文字列でも、段落ごとの配列でもOK
function leadHTML(lead) {
    const list = Array.isArray(lead) ? lead : [lead];
    return `<div class="lead">${list.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
}

function captionHTML(work) {
    const types = typesOf(work);
    const ex = exhibitionsOf(work);
    const meta = [
        work.materials ? esc(work.materials) : "",
        work.role ? esc(work.role) : ""
    ].filter(Boolean);
    return `
        <div class="caption">
            <p class="cap-year">${esc(work.year || "")}${types.length ? `<span class="cap-type">${types.map(esc).join(" / ")}</span>` : ""}</p>
            ${ex.length ? `<ul class="cap-list">${ex.map(x => `<li>${linkOrText(x)}</li>`).join("")}</ul>` : ""}
            ${meta.length ? `<p class="cap-meta">${meta.join("<br>")}</p>` : ""}
        </div>`;
}

// 注釈（*1 など）。url に "?id=作品のid" と書くと、自分の別の作品ページへリンクします
function notesHTML(work) {
    const notes = work.notes || [];
    if (!notes.length) return "";
    return `<ol class="notes">${notes.map((n, i) => `
        <li><span class="note-mark">${esc(n.mark || `*${i + 1}`)}</span>${linkOrText(n)}</li>`).join("")}</ol>`;
}

// 写真の「見せたい中心」を合わせる。focusY は写真の上から何割の位置を中心にするか（0〜1）
// 枠いっぱいに切り抜いたとき、その位置が枠の上下中央にくるように object-position を計算する
function applyFocus(img) {
    const fy = parseFloat(img.dataset.focusY);
    if (isNaN(fy) || !img.naturalWidth) return;
    const bw = img.clientWidth, bh = img.clientHeight;
    const scale = Math.max(bw / img.naturalWidth, bh / img.naturalHeight);
    const ih = img.naturalHeight * scale;
    if (ih <= bh + 1) return;
    const shift = Math.min(Math.max(fy * ih - bh / 2, 0), ih - bh);
    img.style.objectPosition = `50% ${(shift / (ih - bh)) * 100}%`;
}
function bindFocus(root) {
    root.querySelectorAll("img[data-focus-y]").forEach(img => {
        if (img.complete) applyFocus(img);
        img.addEventListener("load", () => applyFocus(img));
    });
}
window.addEventListener("resize", () => document.querySelectorAll("img[data-focus-y]").forEach(applyFocus));

/* ---------- ヘッダー ---------- */

function pageHref(page) {
    return page === "works" ? "./" : `?page=${page}`;
}

function renderHeader() {
    document.getElementById("logo").textContent = siteData.name;
    document.getElementById("copyright").textContent = siteData.copyright;

    const items = (siteData.menu || []).map(m =>
        `<li><a href="${pageHref(m.page)}" data-link="${esc(m.page)}">${esc(m.label)}</a></li>`
    ).join("");
    const insta = siteData.instagram ? `
        <a class="insta" href="${esc(siteData.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none"/>
            </svg>
        </a>` : "";
    document.getElementById("nav").innerHTML = `<ul class="nav-list">${items}</ul>${insta}`;
}

function setupMenu() {
    const btn = document.querySelector(".menu-toggle");
    btn.addEventListener("click", () => {
        const open = document.body.classList.toggle("menu-open");
        btn.setAttribute("aria-expanded", open);
    });
}

function closeMenu() {
    document.body.classList.remove("menu-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}

/* ---------- 作品一覧（3列グリッド） ---------- */

function renderWorksList() {
    // 種類の絞り込みボタン（ALL / Artwork / Workshop …）
    const types = (siteData.workTypes || []).filter(t => worksData.some(w => typesOf(w).includes(t)));
    const filter = types.length ? `
        <ul class="filter">
            <li><button type="button" class="is-active" data-type="all">All</button></li>
            ${types.map(t => `<li><button type="button" data-type="${esc(t)}">${esc(t)}</button></li>`).join("")}
        </ul>` : "";

    const html = worksData.map(w => `
        <li data-types="${esc(typesOf(w).join("|"))}">
            <a class="card" href="?id=${esc(w.id)}" data-work="${esc(w.id)}">
                <div class="card-img">${
                    w.thumbnail
                        ? `<img src="${esc(w.thumbnail)}" alt="${esc(w.titleEn || w.title)}" loading="lazy"${w.focusY != null ? ` data-focus-y="${esc(w.focusY)}"` : ""}>`
                        : `<div class="ph" aria-hidden="true"><span>Image</span></div>`
                }</div>
                <p class="card-title ${w.titleEn ? "is-en" : ""}">${esc(w.titleEn || w.title)}</p>
                <p class="card-year">${esc(w.year)}${typesOf(w).length ? `<span class="card-type">${typesOf(w).map(esc).join(" / ")}</span>` : ""}</p>
            </a>
        </li>
    `).join("");

    const view = document.getElementById("view-works");
    view.innerHTML = `${filter}<ul class="grid">${html}</ul>`;
    bindFocus(view);

    view.querySelectorAll(".filter button").forEach(btn => btn.addEventListener("click", () => {
        const t = btn.dataset.type;
        view.querySelectorAll(".filter button").forEach(b => b.classList.toggle("is-active", b === btn));
        view.querySelectorAll(".grid > li").forEach(li => {
            li.hidden = t !== "all" && !li.dataset.types.split("|").includes(t);
        });
    }));
}

/* ---------- 作品ページ（左：概要と目次／右：番号付きセクション） ---------- */

function renderDetail(work) {
    // site_data.js の detailLayout で作品ページの配置を切り替え
    //   "story"   … 上から順に読む縦1列（背景 → 写真 → コンセプト → 写真 … → 最後にギャラリー）
    //   "columns" … 左に文章、右に写真の2列
    if ((siteData.detailLayout || "story") === "story") return renderDetailStory(work);
    return renderDetailColumns(work);
}

/* ---------- 作品ページ：縦1列（story） ---------- */
function renderDetailStory(work) {
    const sections = work.sections || [];
    const name = work.titleEn || work.title;
    // メイン写真（サムネイル）と同じ写真は、すぐ下で重複しないように外す
    const srcOf = m => typeof m === "string" ? m : (m && m.src) || "";
    const top = (work.topImages || []).filter(m => !work.thumbnail || srcOf(m) !== work.thumbnail);
    const gallery = work.gallery || [];

    // いちばん上の横幅いっぱいの写真（サムネイルを使う）
    // hero: false と書くと、作品ページ上部の大きな写真を出さない（一覧の写真だけに使う）
    const hero = work.hero === false ? ""
        : work.thumbnail
        ? `<div class="story-hero"><img src="${esc(work.hero || work.thumbnail)}" alt="${esc(name)}"${(work.hero ? work.heroFocusY : work.focusY) != null ? ` data-focus-y="${esc(work.hero ? work.heroFocusY : work.focusY)}"` : ""}></div>`
        : `<div class="story-hero"><div class="ph" aria-hidden="true"><span>Image</span></div></div>`;

    const info = captionHTML(work);

    const mediaBlock = (list, alt, cols) => list.length
        ? `<div class="story-media ${cols === 2 ? "cols-2" : cols === 3 ? "cols-3" : ""}">${list.map(m => mediaHTML(m, alt)).join("")}</div>`
        : "";

    // 文章：01〜03 をまとめて上に並べる
    // hideTitle: true の章は、見出し（トグル）を出さず写真だけ使う
    // 見出しを出す章だけで 01, 02… と数える
    const shownNo = []; sections.reduce((n, s, i) => (shownNo[i] = s.hideTitle ? 0 : n + 1, s.hideTitle ? n : n + 1), 0);
    const secHTML = sections.map((s, i) => s.hideTitle ? "" : `
        <details class="story-sec" id="sec-${i + 1}">
            <summary class="story-sec-head">
                <span class="sec-num">${pad(shownNo[i])}</span>
                <span class="sec-title">${esc(s.title)}</span>
                ${s.titleEn ? `<span class="sec-title-en">${esc(s.titleEn)}</span>` : ""}
                <span class="sec-arrow" aria-hidden="true">▶</span>
            </summary>
            <div class="story-row">
                <div class="sec-text">
                    ${(s.text || []).map(p => `<p>${esc(p)}</p>`).join("")}
                    ${(s.points || []).length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
                    ${notesHTML(s)}
                </div>
            </div>
        </details>`).join("");

    // 写真・動画：すべての章の写真を順番どおり下にまとめる
    // work.mediaRows で1行に並べる枚数を指定（例 [1, 2] → 1枚目を大きく、2・3枚目を横並び）。指定がない行は1枚ずつ
    // sec：何章の写真か。first：その章の最初の写真（トグルを開いたときにここまでスクロールする）
    const allMedia = sections.flatMap((s, i) => (s.images || []).map((m, j) => ({ m, alt: `${name} ${s.title}`, sec: i + 1, first: j === 0 })));
    const mediaOf = x => {
        const html = mediaHTML(x.m, x.alt);
        return x.first ? html.replace(/^(\s*<\w+)/, `$1 data-sec="${x.sec}"`) : html;
    };
    const rowsSpec = work.mediaRows || [];
    // blocks：1行ずつ、または [2, 2] のようなまとまり（set）
    const blocks = [];
    for (let k = 0, r = 0; k < allMedia.length; r++) {
        const spec = rowsSpec[r];
        if (Array.isArray(spec)) {
            const rows = [];
            spec.forEach(n => { if (k < allMedia.length) { rows.push(allMedia.slice(k, k + n)); k += n; } });
            blocks.push({ set: true, rows });
        } else {
            const n = spec || 1;
            blocks.push({ set: false, rows: [allMedia.slice(k, k + n)] });
            k += n;
        }
    }
    const rowHTML = row => row.length > 1
        ? `<div class="media-row" style="--n:${row.length}">${row.map(mediaOf).join("")}</div>`
        : mediaOf(row[0]);
    const mediaAll = allMedia.length ? `
        <div class="story-media story-media-all">
            ${blocks.map(b => b.set
                ? `<div class="media-set">${b.rows.map(rowHTML).join("")}</div>`
                : rowHTML(b.rows[0])).join("")}
        </div>` : "";

    const galleryHTML = gallery.length ? `
        <section class="story-gallery">
            <h2 class="story-label">Gallery</h2>
            <div class="gallery-grid">${gallery.map(m => mediaHTML(m, name)).join("")}</div>
        </section>` : "";

    const credits = (work.credits || []).length ? `
        <div class="story-row story-credits">
            <h2 class="story-label">Credit</h2>
            <dl class="credits">${work.credits.map(c => `<div><dt>${esc(c.label)}</dt><dd>${esc(c.value)}</dd></div>`).join("")}</dl>
        </div>` : "";

    const idx = worksData.findIndex(w => w.id === work.id);
    const prev = worksData[idx - 1];
    const next = worksData[idx + 1];

    const el = document.getElementById("view-detail");
    el.innerHTML = `
        <article class="story">
            ${hero}
            <div class="story-body">
                <div class="story-split">
                    <div class="story-text">
                        <header class="story-head">
                            <h1 class="story-title">
                                ${work.titleEn ? `<span class="en">${esc(work.titleEn)}</span>` : ""}
                                ${work.title ? `<span class="jp">${esc(work.title)}</span>` : ""}
                            </h1>
                            <div class="story-row">
                                ${info}
                                ${work.lead ? leadHTML(work.lead) : "<div></div>"}
                            </div>
                        </header>
                        ${secHTML}
                        ${(work.notes || []).length ? `<div class="story-row story-notes"><div></div>${notesHTML(work)}</div>` : ""}
                        ${credits}
                    </div>
                    <div class="story-images">
                        ${mediaBlock(top, name)}
                        ${mediaAll}
                    </div>
                </div>
                ${galleryHTML}
                <nav class="pager story-pager">
                    ${prev ? `<a href="?id=${esc(prev.id)}" data-work="${esc(prev.id)}">← PREV</a>` : "<span></span>"}
                    <a href="./" data-link="works" class="pager-index" aria-label="作品一覧へ">
                        <svg viewBox="0 0 14 14" width="12" height="12" aria-hidden="true"><g fill="currentColor"><rect width="4" height="4"/><rect x="5" width="4" height="4"/><rect x="10" width="4" height="4"/><rect y="5" width="4" height="4"/><rect x="5" y="5" width="4" height="4"/><rect x="10" y="5" width="4" height="4"/><rect y="10" width="4" height="4"/><rect x="5" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/></g></svg>
                    </a>
                    ${next ? `<a href="?id=${esc(next.id)}" data-work="${esc(next.id)}">NEXT →</a>` : "<span></span>"}
                </nav>
            </div>
        </article>
    `;
    bindInternalLinks(el);
    bindFocus(el);
    fitStickyText(el);
    // bindSecScroll(el);   // トグルを開いたときに写真までスクロールする機能（今は使わない）
}

/* 章のトグルを開いたら、その章の写真・動画のところまでスクロールする（2列のときだけ） */
function bindSecScroll(root) {
    root.querySelectorAll("details.story-sec").forEach(d => {
        d.addEventListener("toggle", () => {
            if (!d.open) return;
            const split = root.querySelector(".story-split");
            if (!split || getComputedStyle(split).display !== "grid") return;   // スマホ（1列）では動かさない
            const n = d.id.replace("sec-", "");
            const target = root.querySelector(`.story-media-all [data-sec="${n}"]`);
            if (!target) return;
            const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 96;
            requestAnimationFrame(() => {
                const y = target.getBoundingClientRect().top + window.scrollY - head - 24;
                window.scrollTo({ top: y, behavior: "smooth" });
            });
        });
    });
}

/* 左の文章をスクロールしても画面に残す。
   画面より長いときは、文章の最後まで読み進めたところで下端が止まる */
function fitStickyText(root) {
    // 左の文章は CSS で画面の上に固定し、長いときは列の中だけでスクロールする。
    // トグルを開いても見出しの位置は動かず、下に本文が現れる
}

/* ---------- 作品ページ：左に文章・右に写真（columns） ---------- */
function renderDetailColumns(work) {
    const sections = work.sections || [];
    const name = work.titleEn || work.title;

    const credits = (work.credits || []).length ? `
        <dl class="credits">
            ${work.credits.map(c => `<div><dt>${esc(c.label)}</dt><dd>${esc(c.value)}</dd></div>`).join("")}
        </dl>` : "";

    // 左の列の文章：01 背景 / 02 コンセプト … をタイトルの下に続けて並べる
    const secTexts = sections.map((s, i) => {
        const hasImages = (s.images || []).length > 0;
        return `
        <section class="sec" id="sec-text-${i + 1}">
            <h2 class="sec-head">
                ${hasImages
                    ? `<button type="button" class="jump" data-sec="${i + 1}" title="この写真へ移動">`
                    : `<span class="jump is-static">`}
                    <span class="sec-num">${pad(i + 1)}</span>
                    <span class="sec-title">${esc(s.title)}</span>
                    ${s.titleEn ? `<span class="sec-title-en">${esc(s.titleEn)}</span>` : ""}
                ${hasImages ? `</button>` : `</span>`}
            </h2>
            <div class="sec-text">
                ${(s.text || []).map(p => `<p>${esc(p)}</p>`).join("")}
                ${(s.points || []).length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
            </div>
        </section>`;
    }).join("");

    // 右の列：全体写真 → セクションごとの写真（小さく「01 背景」の見出し付き）
    const top = (work.topImages || []).map(m => mediaHTML(m, name)).join("");
    const secImages = sections.map((s, i) => {
        const imgs = s.images || [];
        if (!imgs.length) return "";
        const grid = s.cols === 2 ? "cols-2" : s.cols === 3 ? "cols-3" : "";
        return `
        <div class="img-group" id="sec-${i + 1}">
            <p class="img-label"><span class="num">${pad(i + 1)}</span>${esc(s.title)}</p>
            <div class="img-list ${grid}">${imgs.map(m => mediaHTML(m, `${name} ${s.title}`)).join("")}</div>
        </div>`;
    }).join("");

    // 前後の作品
    const idx = worksData.findIndex(w => w.id === work.id);
    const prev = worksData[idx - 1];
    const next = worksData[idx + 1];

    const el = document.getElementById("view-detail");
    el.innerHTML = `
        <div class="detail">
            <div class="detail-l">
                <h1 class="detail-title">
                    ${work.titleEn ? `<span class="en">${esc(work.titleEn)}</span>` : ""}
                    ${work.title ? `<span class="jp">${esc(work.title)}</span>` : ""}
                </h1>
                ${captionHTML(work)}
                ${work.lead ? leadHTML(work.lead) : ""}
                ${secTexts}
                ${notesHTML(work)}
                ${credits}
                <nav class="pager">
                    ${prev ? `<a href="?id=${esc(prev.id)}" data-work="${esc(prev.id)}">← PREV</a>` : "<span></span>"}
                    <a href="./" data-link="works" class="pager-index" aria-label="作品一覧へ">
                        <svg viewBox="0 0 14 14" width="12" height="12" aria-hidden="true"><g fill="currentColor"><rect width="4" height="4"/><rect x="5" width="4" height="4"/><rect x="10" width="4" height="4"/><rect y="5" width="4" height="4"/><rect x="5" y="5" width="4" height="4"/><rect x="10" y="5" width="4" height="4"/><rect y="10" width="4" height="4"/><rect x="5" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/></g></svg>
                    </a>
                    ${next ? `<a href="?id=${esc(next.id)}" data-work="${esc(next.id)}">NEXT →</a>` : "<span></span>"}
                </nav>
            </div>
            <div class="detail-r">
                ${top}
                ${secImages}
                ${(work.gallery || []).length ? `<div class="img-group"><p class="img-label">Gallery</p><div class="img-list cols-2">${work.gallery.map(m => mediaHTML(m, name)).join("")}</div></div>` : ""}
            </div>
        </div>
    `;

    // 見出しを押すと、右の列のその写真まで移動
    el.querySelectorAll("button.jump").forEach(b => b.addEventListener("click", () => {
        const target = document.getElementById(`sec-${b.dataset.sec}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    bindInternalLinks(el);
}

/* ---------- プロフィール / 連絡先 ---------- */

// 経歴の行の後ろに付ける「『作品名』役割」。workId があれば作品ページへリンク
function cvNote(it) {
    if (!it.work && !it.role) return "";
    const title = it.work
        ? (it.workId
            ? `『<a href="?id=${esc(it.workId)}" data-work="${esc(it.workId)}">${esc(it.work)}</a>』`
            : `『${esc(it.work)}』`)
        : "";
    return `<span class="cv-note">${title}${it.role ? esc(it.role) : ""}</span>`;
}

function renderProfile() {
    const p = siteData.profile;
    document.getElementById("view-profile").innerHTML = `
        <div class="page">
            <div class="page-l">
                <h1 class="page-title">${esc(siteData.name)}</h1>
                <p class="page-sub">${esc(siteData.nameJa)}</p>
                ${p.image ? mediaHTML(p.image, siteData.nameJa) : ""}
            </div>
            <div class="page-r">
                <div class="bio">${(p.bio || []).map(t => `<p>${esc(t)}</p>`).join("")}</div>
                ${(p.history || []).map(h => `
                    <div class="history">
                        <h2 class="history-head">${esc(h.heading)}</h2>
                        <dl>${h.items.map(it => `<div><dt>${esc(it.year)}</dt><dd>${esc(it.text)}${cvNote(it)}</dd></div>`).join("")}</dl>
                    </div>`).join("")}
            </div>
        </div>
    `;
    fitProfileImage();
}

/* プロフィール写真の下端を、自己紹介文（bio）の最後の行の下端にそろえる（2列のときだけ） */
function fitProfileImage() {
    const root = document.getElementById("view-profile");
    const fig = root.querySelector(".page-l .figure");
    const img = fig && fig.querySelector("img");
    const last = root.querySelector(".bio p:last-child");
    if (!img || !last) return;
    const fit = () => {
        if (!root.offsetParent) return;
        if (getComputedStyle(root.querySelector(".page")).gridTemplateColumns.split(" ").length < 2) {
            fig.style.maxWidth = ""; img.style.height = ""; img.style.width = ""; return;   // スマホでは元のまま
        }
        img.style.height = "auto";
        const h = last.getBoundingClientRect().bottom - img.getBoundingClientRect().top;
        const ratio = img.naturalWidth / img.naturalHeight || 0.75;
        const colW = fig.parentElement.clientWidth - 48 - parseFloat(getComputedStyle(fig.parentElement).paddingLeft);
        const w = Math.min(h * ratio, colW);
        fig.style.maxWidth = "none";
        img.style.width = w + "px";
        img.style.height = (w / ratio) + "px";
    };
    if (img.complete) fit(); else img.addEventListener("load", fit, { once: true });
    if (window.__profileFit) window.removeEventListener("resize", window.__profileFit);
    window.__profileFit = fit;
    window.addEventListener("resize", fit);
}

function renderContact() {
    const c = siteData.contact;
    document.getElementById("view-contact").innerHTML = `
        <div class="page">
            <div class="page-l"><h1 class="page-title">Contact</h1></div>
            <div class="page-r">
                <p>${esc(c.text)}</p>
                <p class="mail"><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
            </div>
        </div>
    `;
}

/* ---------- 画面の切り替え ---------- */

function showView(name) {
    if (name === "profile") requestAnimationFrame(() => window.__profileFit && window.__profileFit());
    requestAnimationFrame(() => document.querySelectorAll(`#view-${name} img[data-focus-y]`).forEach(applyFocus));
    document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== `view-${name}`);
    const current = name === "detail" ? "works" : name;
    document.querySelectorAll(".nav-list a").forEach(a => {
        a.classList.toggle("is-active", a.dataset.link === current);
    });
}

/* ---------- 写真の並び替えページ（?id=作品&edit） ----------
   ドラッグか ↑↓ で並べ替え、「左と横並び」で同じ行に。
   下に出る文字をコピーして送ると、その順番でサイトに反映できる */
function renderEditor(work) {
    const nameOf = src => (src || "").split("/").pop().replace(/\.[a-z]+$/i, "");
    // 今の並びを、章の見出し＋写真の一覧にする
    const items = [];
    const spec = work.mediaRows || [];
    let flat = [];
    (work.sections || []).forEach((s, i) => {
        items.push({ head: true, title: `${pad(i + 1)} ${s.title}` });
        (s.images || []).forEach(m => {
            const list = m && Array.isArray(m.row) ? m.row : [m];
            list.forEach((x, j) => {
                const o = typeof x === "string" ? { src: x } : x;
                const it = { o, join: j > 0 };
                items.push(it); flat.push(it);
            });
        });
    });
    // mediaRows の横並びを「左と横並び」に置き換える
    let k = 0;
    spec.forEach(n => {
        (Array.isArray(n) ? n : [n]).forEach(c => {
            for (let j = 0; j < c && k < flat.length; j++, k++) if (j > 0) flat[k].join = true;
        });
    });

    const el = document.getElementById("view-detail");
    const draw = () => {
        let num = 0;
        el.innerHTML = `
            <div class="editor">
                <p class="editor-title">写真の並び替え：${esc(work.title)}</p>
                <p class="editor-help">写真をドラッグするか、↑↓で動かしてください。章の見出しをまたいで動かすと、その章の写真になります。<br>「左と横並び」にチェックすると、ひとつ前の写真と同じ行に並びます。最後に下の「コピー」を押して、チャットに貼り付けて送ってください。</p>
                <ol class="editor-list">
                    ${items.map((it, i) => it.head
                        ? `<li class="editor-head">${esc(it.title)}</li>`
                        : `<li class="editor-item${it.join ? " is-join" : ""}" draggable="true" data-i="${i}">
                            <span class="editor-num">${++num}</span>
                            ${it.o.video ? `<span class="editor-thumb editor-video">動画</span>` : `<img class="editor-thumb" src="${esc(it.o.src)}" alt="">`}
                            <span class="editor-name">${esc(it.o.video ? "動画" : nameOf(it.o.src))}${it.o.caption ? `<small>${esc(it.o.caption)}</small>` : ""}</span>
                            <label class="editor-join"><input type="checkbox" data-join="${i}"${it.join ? " checked" : ""}> 左と横並び</label>
                            <span class="editor-move"><button type="button" data-up="${i}">↑</button><button type="button" data-down="${i}">↓</button></span>
                        </li>`).join("")}
                </ol>
                <textarea class="editor-out" readonly rows="8">${esc(output())}</textarea>
                <p><button type="button" class="editor-copy">コピー</button> <a href="?id=${esc(work.id)}" data-work="${esc(work.id)}">作品ページに戻る</a></p>
            </div>`;
        bind();
    };
    // 送ってもらう文字：章ごとに、行は「/」、同じ行は「+」でつなぐ
    function output() {
        const lines = [`[${work.id}]`];
        let line = null, row = [];
        const flush = () => { if (row.length) line.rows.push(row.join(" + ")); row = []; };
        const out = [];
        items.forEach(it => {
            if (it.head) { if (line) { flush(); out.push(line); } line = { title: it.title, rows: [] }; return; }
            const n = it.o.video ? "動画" : nameOf(it.o.src);
            if (!it.join) flush();
            row.push(n);
        });
        if (line) { flush(); out.push(line); }
        out.forEach(l => lines.push(`${l.title}: ${l.rows.join(" / ")}`));
        return lines.join("\n");
    }
    const move = (from, to) => {
        if (to < 1 || to >= items.length || from === to) return;   // 1つ目の見出しより上には置かない
        const [it] = items.splice(from, 1);
        items.splice(to, 0, it);
        // 動かした写真と、章の最初の写真は、横並びを外しておく
        it.join = false;
        items.forEach((x, i) => { if (!x.head && items[i - 1] && items[i - 1].head) x.join = false; });
        draw();
    };
    function bind() {
        el.querySelectorAll("[data-up]").forEach(b => b.onclick = () => { const i = +b.dataset.up; move(i, i - 1); });
        el.querySelectorAll("[data-down]").forEach(b => b.onclick = () => { const i = +b.dataset.down; move(i, i + 1); });
        el.querySelectorAll("[data-join]").forEach(c => c.onchange = () => { items[+c.dataset.join].join = c.checked; draw(); });
        let dragFrom = null;
        el.querySelectorAll(".editor-item").forEach(li => {
            li.addEventListener("dragstart", e => { dragFrom = +li.dataset.i; e.dataTransfer.effectAllowed = "move"; li.classList.add("is-drag"); });
            li.addEventListener("dragend", () => li.classList.remove("is-drag"));
        });
        el.querySelectorAll(".editor-item, .editor-head").forEach((li, idx) => {
            li.addEventListener("dragover", e => { e.preventDefault(); li.classList.add("is-over"); });
            li.addEventListener("dragleave", () => li.classList.remove("is-over"));
            li.addEventListener("drop", e => {
                e.preventDefault();
                const to = [...el.querySelectorAll(".editor-list > li")].indexOf(li);
                if (dragFrom != null) move(dragFrom, dragFrom < to ? to : to + (li.classList.contains("editor-head") ? 1 : 0));
                dragFrom = null;
            });
        });
        const copy = el.querySelector(".editor-copy");
        copy.onclick = async () => {
            const t = el.querySelector(".editor-out");
            try { await navigator.clipboard.writeText(t.value); } catch (e) { t.select(); document.execCommand("copy"); }
            copy.textContent = "コピーしました";
        };
        bindInternalLinks(el);
    }
    draw();
}

function applyRoute(search) {
    const params = new URLSearchParams(search);
    const id = params.get("id");
    const page = params.get("page");
    const work = id && worksData.find(w => w.id === id);

    if (work && params.has("edit")) {
        renderEditor(work);
        showView("detail");
        document.title = `並び替え：${work.title} | ${BASE_TITLE}`;
    } else if (work) {
        renderDetail(work);
        showView("detail");
        document.title = `${work.titleEn || work.title} | WORKS | ${BASE_TITLE}`;
    } else if (page === "profile" || page === "contact") {
        showView(page);
        document.title = `${page.toUpperCase()} | ${BASE_TITLE}`;
    } else {
        showView("works");
        document.title = `WORKS | ${BASE_TITLE}`;
    }
    closeMenu();
}

function route(scrollTop = true) {
    applyRoute(location.search);
    if (scrollTop) window.scrollTo(0, 0);
}

function go(url) {
    const target = new URL(url, location.href);
    try {
        history.pushState(null, "", target.href);
    } catch (e) {
        // 一部のプレビュー環境ではURLを書き換えられないので、表示だけ切り替える
    }
    applyRoute(target.search);
    window.scrollTo(0, 0);
}

function bindInternalLinks(root) {
    root.querySelectorAll("a[data-link], a[data-work]").forEach(a => {
        if (a.dataset.bound) return;
        a.dataset.bound = "1";
        a.addEventListener("click", e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return; // 新しいタブで開く操作はそのまま
            e.preventDefault();
            go(a.getAttribute("href"));
        });
    });
}
