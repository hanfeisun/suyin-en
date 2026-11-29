/* 溯音 · 英语篇 — app */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = $("#app");
const LANG = {
  pie: { name: "原始印欧语", short: "印欧", era: "约 6500—4500 年前 · 构拟" },
  pgm: { name: "原始日耳曼语", short: "日耳曼", era: "约公元前 500 年 · 构拟" },
  oe: { name: "古英语", short: "古英语", era: "约 450—1100 年 · 西撒克逊方言" },
  me: { name: "中古英语", short: "中古", era: "约 1100—1500 年 · 乔叟时代的伦敦" },
  eme: { name: "近代早期英语", short: "近代早期", era: "约 1500—1700 年 · 莎士比亚时代" },
  la: { name: "拉丁语", short: "拉丁语", era: "古典拉丁语" },
  grc: { name: "古希腊语", short: "希腊语", era: "古典时期的雅典" },
  sa: { name: "梵语", short: "梵语", era: "吠陀 / 古典梵语" },
  got: { name: "哥特语", short: "哥特语", era: "公元 4 世纪 · 东日耳曼语" },
  de: { name: "德语", short: "德语", era: "现代标准德语" },
  on: { name: "古诺尔斯语", short: "古诺尔斯", era: "维京时代的北欧语" },
  fro: { name: "古法语", short: "古法语", era: "诺曼人带来的法语" },
  nl: { name: "荷兰语", short: "荷兰语", era: "西日耳曼语" },
  nan: { name: "闽南语", short: "闽南语", era: "厦门一带" },
  ohg: { name: "古高地德语", short: "古高地德语", era: "约 750—1050 年" },
  sv: { name: "瑞典语", short: "瑞典语", era: "北日耳曼语" }, is: { name: "冰岛语", short: "冰岛语", era: "北日耳曼语" },
  fr: { name: "法语", short: "法语", era: "罗曼语" }, es: { name: "西班牙语", short: "西班牙语", era: "罗曼语" }, it: { name: "意大利语", short: "意大利语", era: "罗曼语" },
  pt: { name: "葡萄牙语", short: "葡萄牙语", era: "罗曼语" }, ro: { name: "罗马尼亚语", short: "罗马尼亚语", era: "罗曼语" },
  ru: { name: "俄语", short: "俄语", era: "斯拉夫语" }, hi: { name: "印地语", short: "印地语", era: "印度—雅利安语" }, el: { name: "现代希腊语", short: "今希腊语", era: "希腊语" },
  fa: { name: "波斯语", short: "波斯语", era: "伊朗语" }, gle: { name: "爱尔兰语", short: "爱尔兰语", era: "凯尔特语" }, lt: { name: "立陶宛语", short: "立陶宛语", era: "波罗的语" },
  schl: { name: "原始印欧语（1868）", short: "1868 构拟", era: "" },
};
const STAGES_ORDER = ["pie", "pgm", "oe", "me", "eme"];
const BRANCHES = [["日耳曼语族", ["got", "ohg", "de", "nl", "sv", "is"]], ["罗曼语族 · 拉丁语和它的后代", ["la", "fr", "es", "it", "pt", "ro"]],
  ["印度—伊朗、希腊、斯拉夫、波罗的、凯尔特", ["sa", "hi", "fa", "grc", "el", "ru", "lt", "gle"]]];
let DB = null, TEXTS = null, ACC = {}, MODERN = [];
let showAll = false;
try { showAll = localStorage.getItem("yy-all") === "1"; } catch (e) {}
let SKIP_SCROLL = false;
const RULE_NAME = {};
const W = id => DB.words[id];
const lname = k => (LANG[k] || ACC[k] || {}).name || k;
const lshort = k => (LANG[k] || ACC[k] || {}).short || k;
const lcls = k => "l-" + k + (ACC[k] ? " g" + DB.groups.indexOf(ACC[k].group) : "");

/* ---------- audio ---------- */
const audio = new Audio();
let seq = null, curEl = null;
const player = $("#player"), plLabel = $("#pl-label");
function clearPlaying() { if (curEl) curEl.classList.remove("playing"); curEl = null; }
function stopAll() { seq = null; audio.pause(); clearPlaying(); player.hidden = true; }
function playOne(src, el) {
  return new Promise(res => {
    clearPlaying();
    if (!src) return res();
    audio.src = src; curEl = el || null;
    if (el) el.classList.add("playing");
    const done = () => { audio.onended = audio.onerror = null; if (curEl === el) clearPlaying(); res(); };
    audio.onended = done;
    audio.onerror = () => { if (el) { el.classList.add("noaudio"); setTimeout(() => el.classList.remove("noaudio"), 1800); } done(); };
    audio.play().catch(done);
  });
}
async function playSeq(items, label) {
  const my = seq = {};
  player.hidden = false; plLabel.textContent = label || "";
  for (const it of items) {
    if (seq !== my) return;
    if (it.el && it.scroll) it.el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await playOne(it.src, it.el);
    if (seq !== my) return;
    await new Promise(r => setTimeout(r, it.gap ?? 260));
  }
  if (seq === my) { seq = null; player.hidden = true; }
}
$("#pl-stop").onclick = stopAll;
document.addEventListener("click", e => {
  const b = e.target.closest(".rd[data-a]");
  if (b) { seq = null; player.hidden = true; playOne(b.dataset.a, b); }
});

/* ---------- small renderers ---------- */
function rd(lang, f, a, sub, extra) {
  if (!f) return "";
  const cls = `rd ${lcls(lang)}${a ? "" : " mute"}`;
  return `<button class="${cls}" ${a ? `data-a="audio/${esc(a)}"` : ""} title="${esc(lname(lang))}${a ? " · 点击发音" : ""}">${esc(f)}${extra ? `<span class="sub">${esc(extra)}</span>` : ""}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
}
const DASH = '<span class="dash">—</span>';
function cell(e, k, o = {}) {
  if (ACC[k]) { const m = e.mod[k]; return m ? rd(k, m.f, m.a) : ""; }
  const c = (e.chain || []).find(x => x.k === k);
  if (c) return k === "eme" ? rd(k, c.ipa, c.a) : rd(k, c.f, c.a, "", o.bare ? "" : c.ipa);
  const g = (e.cog || []).find(x => x.l === k);
  if (g) return rd(k, g.f, g.a, "", g.ipa || "");
  return "";
}
function wordLink(id) { const e = W(id); return `<a href="#/words/${encodeURIComponent(id)}" title="看 ${esc(e.w)} 的完整履历">${esc(e.w)}</a><small>${esc(e.zh)}</small>`; }

function cmpTable(ids, opts = {}) {
  let cols = opts.cols || ["oe", "me", "eme", "rp", "ga"];
  if ((showAll || opts.all) && !opts.fixed) cols = [...cols.filter(k => !ACC[k]), ...MODERN];
  const hl = new Set(opts.hl || []);
  const rows = ids.filter(W).map(id => {
    const e = W(id);
    return `<tr><td class="ch">${wordLink(id)}</td>${cols.map(k => `<td class="${hl.has(k) ? "hl" : ""}">${cell(e, k) || DASH}</td>`).join("")}</tr>`;
  }).join("");
  const tool = opts.all || opts.fixed ? "" : `<div class="tbl-tools"><button class="btn ghost sm" data-toggleall>${showAll ? "－ 只看这条规律的重点" : `＋ 展开全部 ${MODERN.length} 种口音`}</button></div>`;
  return `${tool}<div class="tblwrap"><table class="cmp"><thead><tr><th>词</th>${cols.map(k => `<th class="${lcls(k)}">${esc(lshort(k))}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
  <p class="tbl-cap">点任何一个读音就能听。带 * 的是构拟形式；小字是国际音标。今天各口音的音标是按该口音的一般规律写出的宽式标音。</p>`;
}

/* ---------- flow (one word through time) ---------- */
function flow(id, o = {}) {
  const e = W(id); if (!e) return `<p>暂未收录 ${esc(id)}。</p>`;
  const chain = e.chain || [];
  const st = c => `<div class="stage ${lcls(c.k)}"><h4>${lname(c.k)}</h4><div class="era">${LANG[c.k].era}</div>${c.k === "eme" ? rd(c.k, c.ipa, c.a) : rd(c.k, c.f, c.a) + `<div class="meta ipa">${esc(c.ipa)}</div>`}</div>`;
  const chainHtml = chain.length ? `<div class="chain">${chain.map(st).join('<div class="arrow">→</div>')}</div>` : "";
  const cg = e.cog || [];
  const cog = cg.length ? `<div class="flow-cog"><div class="moderns-h" style="border:none;margin:0;padding:0">亲属语言里的同源词 <span>${cg.length} 种语言 · 小字是音标</span></div>${BRANCHES.map(([name, ks]) => {
    const items = ks.map(k => cg.find(g => g.l === k)).filter(Boolean);
    return items.length ? `<div class="cogrow"><h5>${name}</h5>${items.map(g => `<span class="cog"><i>${lshort(g.l)}</i>${rd(g.l, g.f, g.a, "", g.ipa || "")}</span>`).join("")}</div>` : "";
  }).join("")}</div>` : "";
  const groups = DB.groups.map(g => `<div class="mgroup"><h5>${g}</h5><div class="moderns">${MODERN.filter(k => ACC[k].group === g).map(k =>
    `<div class="stage ${lcls(k)}"><h4>${ACC[k].short}${ACC[k].neural ? "" : '<i title="按音标驱动的合成语音">示意</i>'}</h4><div>${cell(e, k)}</div></div>`).join("")}</div></div>`).join("");
  const tags = (e.r || []).filter(r => RULE_NAME[r]).map(r => `<a class="tag" href="#/rules/${r}">${esc(RULE_NAME[r])}</a>`).join("");
  const note = !o.brief && (e.n || tags) ? `<div class="story">${e.n || ""}${tags ? `<div class="tags">相关规律：${tags}</div>` : ""}</div>` : "";
  return `<div class="flow" data-id="${esc(id)}">
    <div class="flow-head"><div class="flow-ch">${esc(e.w)}</div><div class="flow-gloss"><b>词义</b>${esc(e.zh)}</div><div style="flex:1"></div>
      ${chain.length ? `<button class="btn ghost" data-flowplay="${esc(id)}">▶ 从古到今连着听</button>` : `<button class="btn ghost" data-flowplay="${esc(id)}">▶ 各地口音连着听</button>`}
      ${o.link ? `<a class="btn ghost" href="#/words/${encodeURIComponent(id)}">看完整讲解 →</a>` : ""}</div>
    ${chainHtml}${cog}
    <div class="moderns-h">今天各地怎么念 <span>${MODERN.length} 种口音 · 标“示意”的是按音标驱动的合成语音</span></div>
    ${groups}${note}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-flowplay]");
  if (!b) return;
  const box = b.closest(".flow");
  const els = [...$$(".chain .rd[data-a]", box), ...$$(".mgroup .rd[data-a]", box)];
  playSeq(els.map(el => ({ src: el.dataset.a, el, gap: 360 })), `${W(b.dataset.flowplay).w} · 从古到今`);
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-toggleall]");
  if (!b) return;
  const i = $$("[data-toggleall]").indexOf(b), top = b.getBoundingClientRect().top;
  showAll = !showAll;
  try { localStorage.setItem("yy-all", showAll ? "1" : "0"); } catch (err) {}
  SKIP_SCROLL = true; route(); SKIP_SCROLL = false;
  const nb = $$("[data-toggleall]")[i];
  if (nb) window.scrollBy({ top: nb.getBoundingClientRect().top - top, behavior: "instant" });
});

/* ---------- pages ---------- */
/* ---------- pictures (js/pics.js, generated by tools/pics.py) ---------- */
function pic(...keys) {
  const P = window.PICS || {};
  const k = keys.find(x => P[x]); if (!k) return "";
  const p = P[k], r = p.w / p.h;
  const cls = r < 0.9 ? "tall" : r > 1.9 ? "wide" : "";
  const credit = [p.by, p.lic].filter(Boolean).join(" · ");
  return `<figure class="pic ${cls}" style="max-width:${p.w}px"><img src="${p.src}" width="${p.w}" height="${p.h}" loading="lazy" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}${p.page ? ` <a href="${esc(p.page)}" target="_blank" rel="noopener" title="在维基共享资源查看原图和授权">图：${esc(credit || "维基共享资源")}</a>` : ""}</figcaption></figure>`;
}
document.addEventListener("click", e => {
  const lb = e.target.closest(".lightbox"); if (lb) { lb.remove(); return; }
  const im = e.target.closest(".pic img"); if (!im) return;
  const d = document.createElement("div"); d.className = "lightbox";
  d.innerHTML = `<img src="${im.getAttribute("src")}" alt="">`;
  document.body.appendChild(d);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { const lb = document.querySelector(".lightbox"); if (lb) lb.remove(); } });

function pageHome() {
  const feat = window.FEATURED.filter(W);
  const nWords = Object.values(DB.words).filter(e => e.chain).length;
  app.innerHTML = `
  <section class="hero">
    <h1>一个词，说了<em>六千年</em></h1>
    <p class="lead">${window.HOME_LEAD}</p>
    <div class="picker" id="picker">${feat.map((id, i) => `<button class="${i ? "" : "on"}" data-id="${esc(id)}">${esc(W(id).w)}</button>`).join("")}</div>
    <div id="heroflow">${flow(feat[0], { brief: true, link: true })}</div>
  </section>
  <div class="sec-title"><h2>从哪里看起</h2><span>六条路线</span></div>
  <div class="cards">
    <a class="card" href="#/tree"><div class="big">源</div><h3>源流：一棵语言树</h3><p>从黑海草原上的原始印欧语，到日耳曼语、古英语，再到今天散布全球的各种口音。</p></a>
    <a class="card" href="#/rules"><div class="big">变</div><h3>音变：${window.RULES.length} 条规律</h3><p>格林定律、i 变音、元音大推移、r 的去留……每条规律配一张可以点着听的对照表。</p></a>
    <a class="card" href="#/words"><div class="big">词</div><h3>词谱：${nWords} 个词的履历</h3><p>father、night、water、knight……每个词从印欧语一路念到今天的 ${MODERN.length} 种口音。</p></a>
    <a class="card" href="#/accents"><div class="big">腔</div><h3>口音：${MODERN.length} 种英语</h3><p>英国、爱尔兰、美国各地、加拿大、澳新、印度、新马、香港，还有中式英语：元音系统逐个对照。</p></a>
    <a class="card" href="#/rules/numerals"><div class="big">亲</div><h3>亲属：德语、法语、俄语、印地语……</h3><p>同一个印欧词根在二十种语言里的样子：德语的辅音推移，拉丁语怎样变成法语、西班牙语、意大利语，以及从一数到十。</p></a>
    <a class="card" href="#/texts"><div class="big">读</div><h3>朗读：同一段话，不同的时代</h3><p>印欧语寓言、主祷文、《贝奥武甫》、乔叟、莎士比亚，以及 ${MODERN.length} 种口音读的《北风和太阳》。</p></a>
  </div>
  <div class="sec-title"><h2>先听三个例子</h2><span>规律是这样被发现的</span></div>
  <div class="cards">${window.TEASERS.map(t => `<a class="card" href="#/rules/${t.r}"><h3>${t.h}</h3><p>${t.p}</p></a>`).join("")}</div>
  <p class="sibling">姊妹站：<a href="${window.SIBLING.url}">${window.SIBLING.name}</a> —— ${window.SIBLING.desc}</p>`;
  $("#picker").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#picker button").forEach(x => x.classList.toggle("on", x === b));
    stopAll();
    $("#heroflow").innerHTML = flow(b.dataset.id, { brief: true, link: true });
  };
}

function pageTree(sel) {
  const T = window.TREE;
  const W0 = T.W, H = T.H;
  const node = n => `<g class="tree-node ${n.lang ? lcls(n.lang) : ""} ${n.cls || ""} ${n.minor ? "minor" : ""}" data-id="${n.id}" transform="translate(${n.x},${n.y})"><rect x="${-n.w / 2}" y="-17" width="${n.w}" height="34" rx="9"></rect><text>${n.label}</text></g>`;
  const byId = Object.fromEntries(T.nodes.map(n => [n.id, n]));
  const link = ([a, b]) => { const A = byId[a], B = byId[b]; const my = (A.y + B.y) / 2; return `<path class="tree-link" d="M${A.x},${A.y + 17} C${A.x},${my} ${B.x},${my} ${B.x},${B.y - 17}"/>`; };
  const axis = T.axis.map(a => `<g class="tree-axis"><line x1="150" x2="${W0 - 10}" y1="${a.y}" y2="${a.y}"/><text x="8" y="${a.y + 4}">${a.t}</text></g>`).join("");
  app.innerHTML = `
  <div class="page-head"><h1>源流：一棵语言树</h1><p>${window.TREE_LEAD}</p></div>
  <div class="treewrap"><svg viewBox="0 0 ${W0} ${H}" role="img" aria-label="英语谱系树">${axis}${T.links.map(link).join("")}${T.nodes.map(node).join("")}</svg></div>
  <div id="stagepanel"></div>
  <div class="sec-title"><h2>年表</h2><span>英语语音史的路标</span></div>
  <div class="prose">${window.TIMELINE}</div>`;
  const show = id => {
    const s = window.STAGES[id]; if (!s) return;
    $$(".tree-node").forEach(g => g.classList.toggle("on", g.dataset.id === id));
    const smp = (s.samples || []).filter(W).map(w => { const h = cell(W(w), s.lang); return h ? `<span class="s"><span class="wd">${esc(W(w).w)}</span>${h}</span>` : ""; }).join("");
    $("#stagepanel").innerHTML = `<div class="stage-panel ${lcls(s.lang)}"><h2>${s.title || lname(s.lang)}</h2><div class="era">${s.era}</div>${pic("stage/" + id, "acc/" + id)}<div class="prose">${s.html}</div>${smp ? `<div class="samples">${smp}</div>` : ""}${s.more ? `<p style="margin:12px 0 0">${s.more}</p>` : ""}</div>`;
  };
  $(".treewrap").onclick = e => { const g = e.target.closest(".tree-node:not(.minor)"); if (g) { history.replaceState(null, "", "#/tree/" + g.dataset.id); show(g.dataset.id); } };
  const first = sel && window.STAGES[sel] ? sel : "oe";
  show(first);
  const wrap = $(".treewrap"), nd = byId[first];
  if (nd) wrap.scrollLeft = Math.max(0, nd.x / W0 * $("svg", wrap).getBoundingClientRect().width - wrap.clientWidth / 2);
}

let pageCleanup = null;
function pageRules(sel) {
  const R = window.RULES;
  const groups = [...new Set(R.map(r => r.group))];
  app.innerHTML = `
  <div class="page-head"><h1>音变：语音是怎么变的</h1><p>${window.RULES_LEAD}</p></div>
  <div class="rules-layout">
    <aside class="rules-toc" id="toc">${groups.map(g => `<h5>${g}</h5>` + R.filter(r => r.group === g).map(r => `<a href="#/rules/${r.id}" data-id="${r.id}">${r.title}</a>`).join("")).join("")}</aside>
    <div>${R.map(r => `<article class="rule" id="rule-${r.id}">
      <div class="when">${r.group} · ${r.when}</div><h2>${r.title}</h2><p class="one">${r.one}</p>
      ${pic("rule/" + r.id)}<div class="prose">${r.html}</div>
      ${(r.tables || []).map(t => `${t.cap ? `<h3 class="tcap">${t.cap}</h3>` : ""}${cmpTable(t.words, t)}`).join("")}
      ${r.after ? `<div class="prose">${r.after}</div>` : ""}
    </article>`).join("")}</div>
  </div>`;
  const mark = id => $$("#toc a").forEach(a => a.classList.toggle("on", a.dataset.id === id));
  if (sel) {
    const t0 = Date.now(), skip = SKIP_SCROLL;
    const jump = () => { const el = $("#rule-" + sel); if (el && !skip && Date.now() - t0 < 1500 && location.hash.endsWith("/" + sel)) el.scrollIntoView({ behavior: "instant", block: "start" }); };
    jump(); mark(sel);
    requestAnimationFrame(() => requestAnimationFrame(jump));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump);
  }
  else if (!SKIP_SCROLL) window.scrollTo({ top: 0, behavior: "instant" });
  const io = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) mark(en.target.id.slice(5)); }); }, { rootMargin: "-80px 0px -70% 0px" });
  $$(".rule").forEach(el => io.observe(el));
  pageCleanup = () => io.disconnect();
}

function pageWords(sel) {
  const themes = DB.themes.filter(t => t.words.length);
  let cur = "all";
  const all = themes.flatMap(t => t.words);
  if (sel && !W(sel)) sel = null;
  const chosen = sel || "father";
  app.innerHTML = `
  <div class="page-head"><h1>词谱：每个词的履历</h1><p>挑一个词，看它从原始印欧语到今天的每一站，以及它在梵语、希腊语、拉丁语、德语里的亲戚。最后一组“口音试金石”没有词源，只用来对比今天各地的读法。</p></div>
  <div class="filters" id="filters"><button class="on" data-t="all">全部</button>${themes.map(t => `<button data-t="${t.id}">${t.name}</button>`).join("")}<input class="search" id="q" placeholder="输入英文或中文查找…" maxlength="20"></div>
  <div class="chargrid wordgrid" id="grid">${all.map(id => { const e = W(id); return `<a href="#/words/${encodeURIComponent(id)}" data-id="${esc(id)}" class="${id === chosen ? "on" : ""}"><b>${esc(e.w)}</b><i>${esc(e.zh)}</i></a>`; }).join("")}</div>
  <div id="detail">${flow(chosen)}</div>`;
  const apply = () => {
    const set = cur === "all" ? null : new Set(themes.find(t => t.id === cur).words);
    const q = $("#q").value.trim().toLowerCase();
    $$("#grid a").forEach(a => { const id = a.dataset.id, e = W(id); const ok = (!set || set.has(id)) && (!q || e.w.toLowerCase().includes(q) || e.zh.includes(q)); a.classList.toggle("dim", !ok); });
  };
  $("#filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; cur = b.dataset.t; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); apply(); };
  $("#q").oninput = apply;
  $("#grid").onclick = e => {
    const a = e.target.closest("a"); if (!a) return; e.preventDefault(); stopAll();
    history.replaceState(null, "", a.getAttribute("href"));
    $$("#grid a").forEach(x => x.classList.toggle("on", x === a));
    $("#detail").innerHTML = flow(a.dataset.id);
    $("#detail").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  if (sel) $("#detail").scrollIntoView({ block: "start", behavior: "instant" }); else window.scrollTo({ top: 0, behavior: "instant" });
}

function setCell(set, k) { const e = W(DB.setword[set]); return e ? cell(e, k) : esc(ACC[k].V[set]); }
function pageAccents(sel) {
  const isAll = sel === "all";
  if (!isAll && !ACC[sel]) sel = "rp";
  const picker = DB.groups.map(g => `<div class="accgroup"><h5>${g}</h5>${MODERN.filter(k => ACC[k].group === g).map(k => `<a href="#/accents/${k}" class="${lcls(k)} ${k === sel ? "on" : ""}">${ACC[k].short}</a>`).join("")}</div>`).join("");
  let body;
  if (isAll) {
    body = `<div class="rule"><h2>总表：27 个词汇集 × ${MODERN.length} 种口音</h2><div class="prose">${window.SETS_INTRO}</div>
    <div class="tblwrap"><table class="cmp matrix"><thead><tr><th>词汇集</th>${MODERN.map(k => `<th class="${lcls(k)}">${ACC[k].short}</th>`).join("")}</tr></thead><tbody>
    ${DB.sets.map(s => `<tr><td class="ch"><b>${s}</b><small>${esc(DB.setword[s])}</small></td>${MODERN.map(k => `<td>${setCell(s, k)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  } else {
    const a = ACC[sel], c = window.ACCENTS[sel] || {};
    const refs = ["rp", "ga"].filter(k => k !== sel);
    const cols = [sel, ...refs];
    const nws = TEXTS.find(t => t.id === "nws");
    const sample = nws ? nws.lines.slice(0, 2).map((ln, i) => `<div class="cmpline wide ${lcls(sel)}"><span>${rd(sel, ln.t, ln.v[sel].a)}</span><span class="ipa sm">${esc(ln.v[sel].ipa)}</span></div>`).join("") : "";
    body = `<div class="stage-panel ${lcls(sel)}"><h2>${a.name}</h2><div class="era">${c.where || ""} · ${a.neural ? "发音：微软神经语音（" + esc(c.voice || "") + "）" : "发音：按本页音标驱动的 Piper 神经语音，属于示意"}</div>
      ${pic("acc/" + sel)}<div class="prose">${c.html || ""}</div>
      ${(c.feats || []).length ? `<ul class="feats">${c.feats.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
      ${(c.hear || []).filter(W).length ? `<div class="samples">${c.hear.filter(W).map(w => `<span class="s"><span class="wd">${esc(W(w).w)}</span>${cell(W(w), sel)}</span>`).join("")}</div>` : ""}
      ${sample ? `<h3 class="tcap">听它读《北风和太阳》的头两句 <a class="more" href="#/texts/nws/${sel}">全文 →</a></h3>${sample}` : ""}
    </div>
    <div class="rule"><h2>元音系统</h2><p class="one">27 个词汇集在${a.short}口音里的读法，和英式、美式标准音并排</p>
      <div class="tblwrap"><table class="cmp"><thead><tr><th>词汇集</th>${cols.map(k => `<th class="${lcls(k)}">${ACC[k].short}</th>`).join("")}</tr></thead><tbody>
      ${DB.sets.map(s => { const diff = refs.some(r => ACC[r].V[s] !== a.V[s]); return `<tr><td class="ch"><b>${s}</b><small>${esc(DB.setword[s])}</small></td>${cols.map((k, i) => `<td class="${i === 0 && diff ? "hl" : ""}">${setCell(s, k)}</td>`).join("")}</tr>`; }).join("")}</tbody></table></div>
      <p class="tbl-cap">词汇集是语音学家约翰·韦尔斯 1982 年提出的办法：用一个关键词代表一整类读同一个元音的词。底色标出的是和两种标准音不一样的地方。</p></div>`;
  }
  app.innerHTML = `
  <div class="page-head"><h1>口音：${MODERN.length} 种英语</h1><p>${window.ACCENTS_LEAD}</p></div>
  <div class="accpicker">${picker}<div class="accgroup"><h5>对照</h5><a href="#/accents/all" class="${isAll ? "on" : ""}">总表</a></div></div>
  ${body}`;
}

function pageTexts(tid, ver) {
  const t = TEXTS.find(x => x.id === tid) || TEXTS[0];
  const V = t.versions;
  if (!V.find(v => v.k === ver)) ver = V[0].k;
  const info = window.TEXT_INFO[t.id] || {};
  const line = (ln, i) => {
    const v = ln.v[ver] || {};
    const text = v.t || ln.t || "";
    return `<div class="tline ${lcls(ver)}" data-i="${i}"><div class="tl-main"><div class="tl-text">${esc(text)}</div>${v.ipa ? `<div class="tl-ipa ipa">${esc(v.ipa)}</div>` : ""}<div class="tl-zh">${esc(ln.zh)}</div></div><button class="play" title="读这一句">▶</button></div>`;
  };
  const grouped = V.some(v => v.group);
  const bar = grouped
    ? DB.groups.map(g => `<span class="lb-g">${g}</span>` + V.filter(v => v.group === g).map(v => `<button class="${lcls(v.k)} ${v.k === ver ? "on" : ""}" data-l="${v.k}">${ACC[v.k].short}</button>`).join("")).join("")
    : V.map(v => `<button class="${lcls(v.k)} ${v.k === ver ? "on" : ""}" data-l="${v.k}">${esc(v.name)}</button>`).join("");
  const vname = V.find(v => v.k === ver).name;
  app.innerHTML = `
  <div class="page-head"><h1>朗读：同一段话，不同的时代和地方</h1><p>${window.TEXTS_LEAD}</p></div>
  <div class="poemtabs" id="ptabs">${TEXTS.map(x => `<button class="${x.id === t.id ? "on" : ""}" data-id="${x.id}">${esc(x.title)}</button>`).join("")}</div>
  <div class="langbar" id="lbar">${bar}<span class="sp"></span><button class="btn" id="playall">▶ 朗读全文</button></div>
  <div class="poem-layout">
    <div class="poem ${lcls(ver)}"><h2>${esc(t.title)}</h2><div class="src">${esc(t.src)} · 现在显示：<span class="lang-name">${esc(vname)}</span></div>
      <div class="tlines">${t.lines.map(line).join("")}</div>
      ${pic("text/" + t.id)}<div class="prose" style="font-size:15px">${info.intro || ""}</div></div>
    <aside class="side">
      <div class="panel" id="cmp"></div>
      ${info.side ? `<div class="panel">${info.side}</div>` : ""}
    </aside>
  </div>`;
  const showCmp = i => {
    const ln = t.lines[i];
    $$(".tline").forEach(el => el.classList.toggle("sel", +el.dataset.i === i));
    $("#cmp").innerHTML = `<h3>这一句的 ${V.length} 种读法</h3><p class="hint" style="margin:0 0 6px">${esc(ln.zh)}</p>` +
      V.map(v => { const r = ln.v[v.k]; if (!r) return ""; const label = r.ipa || r.t || ln.t; return `<div class="cmpline ${lcls(v.k)}"><span class="lang-name" style="font-size:13px">${esc(lshort(v.k))}</span><span>${rd(v.k, label, r.a)}</span></div>`; }).join("") +
      `<p class="hint" style="margin:8px 0 0">点左边任意一句切换。<button class="btn ghost sm" id="cmpall" style="margin-left:6px">▶ 全部连着听</button></p>`;
    $("#cmpall").onclick = () => playSeq($$("#cmp .rd[data-a]").map(el => ({ src: el.dataset.a, el, gap: 420 })), "各种读法");
  };
  showCmp(0);
  $(".tlines").onclick = e => {
    const el = e.target.closest(".tline"); if (!el) return;
    const i = +el.dataset.i; showCmp(i);
    seq = null; player.hidden = true;
    const r = t.lines[i].v[ver]; if (r && r.a) playOne("audio/" + r.a, el);
  };
  $("#playall").onclick = () => playSeq($$(".tline").map(el => ({ src: "audio/" + ((t.lines[+el.dataset.i].v[ver] || {}).a || ""), el, scroll: true, gap: 320 })).filter(x => !x.src.endsWith("/")), `${t.title} · ${vname}`);
  $("#ptabs").onclick = e => { const b = e.target.closest("button"); if (b) location.hash = `#/texts/${b.dataset.id}`; };
  $("#lbar").onclick = e => { const b = e.target.closest("button[data-l]"); if (b) { stopAll(); history.replaceState(null, "", `#/texts/${t.id}/${b.dataset.l}`); const y = window.scrollY; pageTexts(t.id, b.dataset.l); window.scrollTo({ top: y, behavior: "instant" }); } };
}

function pageAbout() {
  app.innerHTML = `<div class="page-head"><h1>说明：这些音是怎么来的</h1></div><div class="prose">${window.ABOUT}</div>`;
}

/* ---------- router ---------- */
function route() {
  stopAll();
  if (pageCleanup) { pageCleanup(); pageCleanup = null; }
  const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const r = parts[0] || "home";
  $$("#nav a").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  const scrollTop = () => { if (!SKIP_SCROLL) window.scrollTo({ top: 0, behavior: "instant" }); };
  if (r === "tree") { pageTree(parts[1]); scrollTop(); }
  else if (r === "rules") pageRules(parts[1]);
  else if (r === "words") pageWords(parts[1]);
  else if (r === "accents") { pageAccents(parts[1]); scrollTop(); }
  else if (r === "texts") { pageTexts(parts[1], parts[2]); scrollTop(); }
  else if (r === "about") { pageAbout(); scrollTop(); }
  else { pageHome(); scrollTop(); }
}
async function boot() {
  try {
    const [a, b] = await Promise.all([fetch("data/words.json").then(r => r.json()), fetch("data/texts.json").then(r => r.json())]);
    DB = a; TEXTS = b;
    DB.accents.forEach(x => { ACC[x.key] = x; });
    MODERN = DB.accents.map(x => x.key);
    window.RULES.forEach(r => RULE_NAME[r.id] = r.short || r.title);
    window.addEventListener("hashchange", route);
    route();
  } catch (e) {
    app.innerHTML = `<p class="loading">数据没有加载出来：${esc(e.message)}。请通过本地服务器打开本站（不要直接双击 html 文件）。</p>`;
  }
}
boot();
})();
