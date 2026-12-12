// Build the whole repo into ONE companion-style book PDF for iPad / Goodnotes.
//
// Usage: node build.mjs --root <dir> --out <book.pdf> [--title "Subjects"] [--edition 2026-12-12] [--volume 12-ai]
//   --volume NN-name  build one VOLUME: that knowledge domain + the maps that point mostly into it.
//                     Links to notes in other volumes print as "Title (Volume)" without a link.
//   (no --volume)     build the whole repo as one book (used by CI as a full check).
//
// <dir> layout:
//   CHANGES.md                      optional "What changed" page
//   knowledge/NN-chapter/README.md  chapter intro; its links decide note order
//   knowledge/NN-chapter/*.md       concept notes
//   maps/{certs,courses,paths}/*.md cert / course / path maps, in that order (links become page refs)
// Only knowledge/ and maps/ are read; archive/, sources/, tracker/ are never printed. Chapters with no notes are skipped.
//
// Output: cover · what changed · contents (page numbers) · Part 1 Knowledge · Part 2 Maps · answer key,
// with PDF bookmarks, working cross-links, each note on a new page, wide right margin for pencil notes.
import { readFileSync, writeFileSync, mkdtempSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve, relative, basename } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { Marked } from "marked";

const { chromium } = createRequire(import.meta.url)("playwright"); // preinstalled; or add to dependencies
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = { root: ".", out: "book.pdf", title: "Subjects", edition: new Date().toISOString().slice(0, 10) };
for (let i = 0; i < args.length; i += 2) opt[args[i].replace(/^--/, "")] = args[i + 1];
const root = resolve(opt.root);

// ---------- collect files ----------
import { collect, md, titleOf } from "./volumes.mjs";
const idOf = (f) => "n-" + relative(root, f).replace(/\.md$/, "").replace(/[^a-zA-Z0-9]+/g, "-");
const all = collect(root);
const vol = opt.volume ? all.volumes.find((v) => v.key === opt.volume) : null;
if (opt.volume && !vol) { console.error(`no volume ${opt.volume}; have: ${all.volumes.map((v) => v.key).join(", ")}`); process.exit(1); }
const chapters = vol ? [vol] : all.chapters;
const maps = vol ? vol.maps : all.maps;
const changes = existsSync(join(root, "CHANGES.md")) ? join(root, "CHANGES.md") : null;

const inBook = new Set([...chapters.flatMap((c) => [c.readme, ...c.notes]).filter(Boolean), ...maps]);
const volumeOfFile = (f) => all.chapters.find((c) => f.startsWith(c.dir + "/"));
// stable colour per domain, whatever is in this book
const domainIndex = (c) => Math.max(0, parseInt(c.key, 10) - 1);

// ---------- markdown -> html (links to other notes become in-book anchors) ----------
function render(file, headingShift, cls, text = null) {
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const lvl = Math.min(depth + headingShift, 6);
        return `<h${lvl} class="${depth === 1 ? cls + "-title" : ""}">${this.parser.parseInline(tokens)}</h${lvl}>\n`;
      },
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens);
        if (/^https?:/.test(href)) return `<a href="${href}">${text}</a>`;
        const target = resolve(dirname(file), href.split("#")[0]);
        if (inBook.has(target)) return `<a class="xref" href="#${idOf(target)}">${text}</a>`;
        const other = volumeOfFile(target);
        if (!other) return `<span>${text}</span>`;
        const plain = text.replace(/<[^>]+>/g, "").trim();
        return `<span class="xvol">${text} <small>(${plain === other.title ? "other volume" : other.title + " volume"})</small></span>`;
      },
    },
  });
  return marked.parse(text ?? md(file));
}

// ---------- assemble ----------
const toc = [];
const run = (t) => `<div class="running" data-chapter="${String(t).replace(/"/g, "&quot;")}"></div>`;
let body = "";
if (!vol) {
  body += `<section class="part" id="part-1">${run("Part 1 · Knowledge")}<h1>Part 1 · Knowledge</h1></section>`;
  toc.push(`<li class="toc-part"><a href="#part-1">Part 1 · Knowledge</a></li>`);
}
const ACCENTS = [["#2b6cb0", "#ebf4fc"], ["#2f855a", "#eaf6ee"], ["#b7791f", "#fdf5e4"], ["#6b46c1", "#f2edfb"], ["#c53030", "#fcecec"], ["#2c7a7b", "#e7f5f5"], ["#97266d", "#fbebf4"], ["#4a5568", "#eff1f4"]];
const acc = (i) => `style="--accent:${ACCENTS[i % ACCENTS.length][0]};--tint:${ACCENTS[i % ACCENTS.length][1]}"`;
for (const ch of chapters) {
  const A = acc(domainIndex(ch));
  const chId = ch.readme ? idOf(ch.readme) : "ch-" + basename(ch.dir);
  const chTitle = ch.readme ? titleOf(ch.readme) : basename(ch.dir);
  body += `<section class="chapter" id="${chId}" ${A}>${run(chTitle)}${ch.readme ? render(ch.readme, 1, "chapter") : `<h2 class="chapter-title">${chTitle}</h2>`}</section>`;
  toc.push(`<li class="toc-chapter"><a href="#${chId}">${chTitle}</a></li>`);
  for (const n of ch.notes) {
    body += `<section class="note" id="${idOf(n)}" ${A}>${run(`${chTitle} · ${titleOf(n)}`)}${render(n, 2, "note")}</section>`;
    toc.push(`<li class="toc-note"><a href="#${idOf(n)}">${titleOf(n)}</a></li>`);
  }
}
if (maps.length) {
  const P2 = vol ? "Maps" : "Part 2 · Maps";
  body += `<section class="part" id="part-2">${run(P2)}<h1>${P2}</h1><p class="part-sub">Certs, courses and paths. Each line points to the page of the note.</p></section>`;
  toc.push(`<li class="toc-part"><a href="#part-2">${P2}</a></li>`);
  for (const m of maps) {
    body += `<section class="map" id="${idOf(m)}" ${acc(7)}>${run("Maps · " + titleOf(m))}${render(m, 1, "map")}</section>`;
    toc.push(`<li class="toc-chapter"><a href="#${idOf(m)}">${titleOf(m)}</a></li>`);
  }
}

let changesHtml = "";
if (changes) {
  let text = md(changes);
  if (vol) {
    const lines = text.split("\n");
    const keep = lines.filter((l) => !l.startsWith("- ") || [...l.matchAll(/\]\(([^)#\s]+\.md)\)/g)].some((m) => inBook.has(resolve(dirname(changes), m[1]))));
    const items = keep.filter((l) => l.startsWith("- ")).length;
    text = items ? keep.join("\n") : "# What changed\n\n_No changes in this volume since the last edition._";
  }
  changesHtml = `<section class="changes">${run("What changed")}${render(changes, 0, "changes", text)}</section>`;
}
const coverTitle = vol ? `${opt.title}<br><span class="cover-vol">${vol.title}</span>` : opt.title;
const font = (w, s) => `url("file://${join(here, `node_modules/@fontsource/lato/files/lato-latin-${w}-${s}.woff2`)}")`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${opt.title}</title><style>
@font-face{font-family:Lato;font-weight:400;font-style:normal;src:${font(400, "normal")}}
@font-face{font-family:Lato;font-weight:400;font-style:italic;src:${font(400, "italic")}}
@font-face{font-family:Lato;font-weight:700;font-style:normal;src:${font(700, "normal")}}
@font-face{font-family:Lato;font-weight:700;font-style:italic;src:${font(700, "italic")}}
@page{size:A4;margin:14mm 12mm 16mm 16mm}
@page{@bottom-left{content:string(chapter);font-family:Lato,sans-serif;font-size:8pt;color:#666}}
@page{@bottom-right{content:"p. " counter(page);font-family:Lato,sans-serif;font-size:8pt;color:#666}}
@page cover{@bottom-left{content:none}@bottom-right{content:none}}
body{font-family:Lato,"DejaVu Sans","Noto Color Emoji",sans-serif;font-size:11pt;line-height:1.48;color:#111}
section.cover{page:cover;text-align:center;padding-top:60mm}
section.cover h1{font-size:30pt;text-transform:uppercase;letter-spacing:1px;margin:0;border-bottom:2px solid #888;padding-bottom:8px}
section.cover p{font-style:italic;color:#444}
section.changes,nav.toc,section.part,section.chapter,section.note,section.map,section.answers{break-before:page}
nav.toc h1,section.changes h1,section.answers h1{font-size:18pt;border-bottom:2px solid #888;padding-bottom:4px}
nav.toc ol{list-style:none;padding:0;margin:0}
nav.toc li{display:flex;border-bottom:1px dotted #ccc}
nav.toc li a{color:#111;text-decoration:none;flex:1}
nav.toc li a::after{content:target-counter(attr(href), page);float:right;font-weight:400;color:#444}
nav.toc .toc-part{font-weight:700;font-size:12pt;margin-top:12px}
nav.toc .toc-chapter{font-weight:700;margin-top:6px;padding-left:10px}
nav.toc .toc-note{padding-left:26px}
section.part{text-align:center;padding-top:80mm}
section.part h1{font-size:26pt}
.part-sub{font-style:italic;color:#444}
.chapter-title{font-size:22pt;margin:0 0 2px;border-bottom:2px solid #888;padding-bottom:4px}
.note-title{font-size:17pt;margin:0 0 2px}
.running{string-set:chapter attr(data-chapter);height:0;margin:0;overflow:hidden}
.map-title{font-size:18pt}
section > p:first-of-type > em:only-child{color:#333}
ul{list-style:none;padding-left:16px}
ul>li{position:relative;margin:5px 0}
ul>li::before{content:"\\25B8";position:absolute;left:-14px;color:#333}
ol{padding-left:20px}
a{color:#1a4f8b}
a.xref{color:#1a4f8b;text-decoration:none;border-bottom:1px dotted #1a4f8b}
a.xref::after{content:" p." target-counter(attr(href), page);font-size:8pt;color:#666}
pre{background:#f5f5f5;border:1px solid #ddd;padding:8px;font-size:8.5pt;white-space:pre-wrap;break-inside:avoid}
code{font-family:"DejaVu Sans Mono",monospace;font-size:9pt}
.mermaid{text-align:center;margin:10px 0;break-inside:avoid}
.mermaid svg{width:100%!important;max-width:100%!important;height:auto;max-height:330px}
.quiz .q{margin:5px 0 24px}
section.answers h2{font-size:12pt;margin:14px 0 4px}
section.answers p{margin:3px 0}
hr{border:0;border-top:1px solid #ccc;margin:14px 0 6px}
p.deep-link{margin:3px 0;font-weight:700}
.deeper{margin-top:10px}
.deeper-head{font-weight:700;font-size:11pt;margin:0 0 4px}
.deep{background:#f3f3f3;border-left:3px solid #888;padding:4px 10px;margin:8px 0;break-inside:avoid}
.deep-title{font-weight:700;margin:2px 0 4px}
.deep p.back{text-align:right;margin:2px 0;font-size:9pt}
sup{font-size:6.5pt;color:#888;line-height:0}
p.sources-head,ol.sources{font-size:8.5pt;color:#444}
ol.sources li{margin:1px 0}
hr + p{font-size:9pt;color:#444}
/* ---- colour ---- */
:root{--accent:#2b6cb0;--tint:#ebf4fc}
section.cover h1{color:#1d2b4f;border-bottom:4px solid #2b6cb0}
nav.toc h1,section.changes h1,section.answers h1{border-bottom-color:#2b6cb0}
nav.toc .toc-part{color:#1d2b4f}
.chapter-title{color:var(--accent);border-bottom:4px solid var(--accent)}
.note-title{color:var(--accent);border-bottom:2px solid var(--accent);padding-bottom:3px}
.map-title{color:var(--accent)}
section.note li>strong:first-child,section.chapter li>strong:first-child{color:#1d2b4f}
ul>li::before{color:var(--accent)}
a,a.xref{color:var(--accent)}
a.xref{border-bottom-color:var(--accent)}
pre{background:#f6f8fa;border:1px solid #e1e4e8;border-left:3px solid #8a94a6}
.box{border-left:4px solid;border-radius:3px;padding:2px 12px 4px;margin:12px 0;break-inside:auto}
.box>p:first-child{margin:6px 0 2px}
.box>p:first-child>strong:first-child{text-transform:uppercase;letter-spacing:.5px;font-size:9pt}
.box.traps{background:#fdeeee;border-color:#c53030}.box.traps>p:first-child>strong{color:#c53030}
.box.see{background:#eaf3fb;border-color:#2b6cb0}.box.see>p:first-child>strong{color:#2b6cb0}
.box.try{background:#ebf7ef;border-color:#2f855a}.box.try>p:first-child>strong{color:#2f855a}
.box.quizbox{background:#f3effb;border-color:#6b46c1}.box.quizbox>p:first-child>strong{color:#6b46c1}
.box.visual{background:var(--tint);border-color:var(--accent)}
.box pre{background:#fff}
.deep.k-prereq{background:#eef2f7;border-left-color:#4a5568}
.deep.k-edge{background:#fdf5e4;border-left-color:#b7791f}
.deep.k-opt{background:#ebf7ef;border-left-color:#2f855a}
.deeper-head{color:var(--accent);border-top-color:var(--accent)}
/* ---- side column: notes use a 128mm text column; the right 46mm holds side notes, wide diagrams and code use both ---- */
section.note{padding-right:36mm}
section.note > .mermaid,section.note > pre{margin-right:-36mm}
section.note .mermaid{clear:right}
.box>p:first-child{break-after:avoid}
.box.try{break-inside:avoid}
.box.src{border:0;padding:0;margin:10px 0 0}
.box.src>p:first-child>strong{text-transform:none;letter-spacing:0;font-size:8.5pt}
.side{float:right;clear:right;width:31mm;margin:2px -36mm 8px 5mm;font-size:8pt;line-height:1.4;background:var(--tint);border-top:3px solid var(--accent);padding:5px 7px;border-radius:2px}
.side p{margin:2px 0}
.side .side-head{font-weight:700;text-transform:uppercase;letter-spacing:.5px;font-size:7.5pt;color:var(--accent);margin-bottom:3px}
.side p.deep-link{font-weight:700;margin:4px 0}
.side a.xref::after{font-size:7pt}
/* back page of each note: answers, deeper, sources */
.backpage{break-before:page}
section.note .backpage{margin-right:-36mm}
.back-head{font-weight:700;font-size:13pt;color:var(--accent);border-bottom:2px solid var(--accent);padding-bottom:3px;margin:0 0 8px}
.ans-head{margin:0 0 4px;color:#6b46c1;font-size:11pt}
.ans{background:#f3effb;border-left:4px solid #6b46c1;padding:2px 10px;margin:6px 0;break-inside:avoid}
.ans p{margin:4px 0}
.ans p.back{text-align:right;font-size:9pt;margin:0}
a.ans-link{font-size:9pt;font-weight:400;white-space:nowrap;margin-left:6px}
.back-src{margin-top:10px}
/* contents entries look tappable */
nav.toc li a{color:#1d2b4f}
nav.toc .toc-note a{color:#2b6cb0}
nav.toc li a::after{color:#2b6cb0}
nav.toc li:hover{background:#ebf4fc}
/* tables */
table{border-collapse:collapse;width:100%;margin:10px 0;font-size:9.5pt;break-inside:auto}
th{background:var(--tint);color:#1d2b4f;text-align:left;border-bottom:2px solid var(--accent)}
th,td{padding:4px 6px;border:1px solid #d8dde6;vertical-align:top}
td:first-child{font-weight:700;color:#1d2b4f}
tr{break-inside:avoid}
.cover-vol{font-size:22pt;text-transform:none;color:var(--accent);letter-spacing:0}
section.cover h1{border-bottom-color:var(--accent)}
.xvol small{color:#666;font-size:8pt}
</style></head><body>
<section class="cover" ${vol ? acc(domainIndex(vol)) : ""}><h1>${coverTitle}</h1><p>Revision companion · ${vol ? "volume" : "complete book"} · edition ${opt.edition}</p></section>
${changesHtml}
<nav class="toc">${run("Contents")}<h1>Contents</h1><ol>${toc.join("")}</ol></nav>
${body}
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "subjects-book-"));
writeFileSync(join(dir, "book.html"), html);

const browser = await chromium.launch();
const page = await browser.newPage();
page.on("console", (m) => m.type() === "error" && console.error("[page]", m.text()));
await page.goto("file://" + join(dir, "book.html"));
await page.addScriptTag({ path: join(here, "node_modules/mermaid/dist/mermaid.min.js") });
await page.evaluate(async () => {
  document.querySelectorAll("pre > code.language-mermaid").forEach((c) => {
    const d = document.createElement("div");
    d.className = "mermaid";
    d.textContent = c.textContent;
    c.parentElement.replaceWith(d);
  });
  // No code in the book (owner's principle, STYLE.md §1): drop "Try it" code exercises and quiz questions about them.
  // Notes are being rewritten to "Think it through" scenarios in plain words; this keeps old notes clean meanwhile.
  document.querySelectorAll("section.note > p > strong:first-child").forEach((b) => {
    if (!b.textContent.startsWith("Try it")) return;
    const p = b.parentElement;
    let n = p.nextElementSibling;
    while (n && n.tagName === "PRE") { const x = n.nextElementSibling; n.remove(); n = x; }
    p.remove();
  });
  document.querySelectorAll("section.note details").forEach((d) => {
    if (/Try it/i.test(d.querySelector("summary")?.textContent ?? "")) d.remove();
  });
  document.querySelectorAll("section.note > pre").forEach((pre) => pre.remove());
  // Expandables: <details> whose summary starts with ⊕ (prereq, edge case, optimisation).
  // In place: a tappable line with a page number. Content: a "Deeper" panel at the end of the note, with a back link.
  let dn = 0;
  // Back page of a note: Answers, then Deeper, then Sources. Starts on a new page after the note.
  const backOf = (note) => {
    let b = note.querySelector(":scope > .backpage");
    if (!b) {
      b = document.createElement("div");
      b.className = "backpage";
      b.innerHTML = `<p class="back-head">Back of note · ${note.querySelector(".note-title")?.textContent ?? ""}</p><div class="answers-box"></div><div class="deeper"></div><div class="back-src"></div>`;
      note.appendChild(b);
    }
    return b;
  };
  document.querySelectorAll("section.note").forEach((note) => {
    const deep = [...note.querySelectorAll("details")].filter((d) => d.querySelector("summary")?.textContent.trim().startsWith("⊕"));
    if (!deep.length) return;
    const panel = backOf(note).querySelector(".deeper");
    panel.innerHTML = `<p class="deeper-head">Deeper</p>`;
    deep.forEach((d) => {
      const id = "deep-" + ++dn;
      const s = d.querySelector("summary");
      const label = s.innerHTML.trim();
      s.remove();
      const stub = document.createElement("p");
      stub.className = "deep-link";
      stub.id = id + "-from";
      stub.innerHTML = `<a class="xref" href="#${id}">${label}</a>`;
      d.replaceWith(stub);
      const kind = /Prereq/i.test(label) ? "k-prereq" : /Edge/i.test(label) ? "k-edge" : "k-opt";
      panel.insertAdjacentHTML("beforeend", `<div class="deep ${kind}" id="${id}"><p class="deep-title">${label}</p>${d.innerHTML}<p class="back"><a class="xref" href="#${id}-from">↩ back</a></p></div>`);
    });
  });
  // Sources list: smaller print
  document.querySelectorAll("section.note p > strong").forEach((b) => {
    if (!b.textContent.startsWith("Sources")) return;
    const ol = b.parentElement.nextElementSibling;
    b.parentElement.classList.add("sources-head");
    if (ol?.tagName === "OL") ol.classList.add("sources");
  });
  // Quiz: questions stay with writing space and an "Answer p.N" link; answers go to the note's back page with "↩ back"
  let qn = 0;
  document.querySelectorAll("section.note").forEach((note) => {
    const details = [...note.querySelectorAll("details")];
    if (!details.length) return;
    const ans = backOf(note).querySelector(".answers-box");
    ans.innerHTML = `<p class="ans-head"><strong>Answers</strong></p>`;
    const box = document.createElement("div");
    box.className = "quiz";
    details[0].before(box);
    details.forEach((d) => {
      const id = "q-" + ++qn;
      const q = d.querySelector("summary").textContent.trim();
      d.querySelector("summary").remove();
      const qh = q.replace(/`([^`]+)`/g, "<code>$1</code>");
      box.insertAdjacentHTML("beforeend", `<p class="q" id="${id}"><strong>${qh}</strong> <a class="xref ans-link" href="#${id}-a">Answer</a></p>`);
      ans.insertAdjacentHTML("beforeend", `<div class="ans" id="${id}-a"><p><strong>${qh}</strong></p>${d.innerHTML.trim()}<p class="back"><a class="xref" href="#${id}">↩ back</a></p></div>`);
      d.remove();
    });
  });
  // Coloured boxes: a bold label paragraph and what follows it, up to the next label / hr / ⊕ link
  const LABELS = [["Traps", "traps"], ["See it", "see"], ["Try it", "try"], ["Quiz", "quizbox"], ["Visual tour", "visual"], ["Sources", "src"]];
  const labelOf = (el) => {
    if (el?.tagName !== "P") return null;
    const b = el.firstElementChild;
    if (!b || b.tagName !== "STRONG" || el.firstChild !== b) return null;
    const hit = LABELS.find(([t]) => b.textContent.startsWith(t));
    return hit ? hit[1] : null;
  };
  document.querySelectorAll("section.note, section.chapter").forEach((sec) => {
    [...sec.children].forEach((el) => {
      const cls = labelOf(el);
      if (!cls) return;
      const box = document.createElement("div");
      box.className = "box " + cls;
      el.before(box);
      let cur = el;
      while (cur && (cur === el || (!labelOf(cur) && cur.tagName !== "HR" && !cur.classList.contains("deep-link") && !cur.classList.contains("deeper")))) {
        const next = cur.nextElementSibling;
        box.appendChild(cur);
        cur = next;
      }
    });
  });
  // "See it" box of each note gets an id; chapter Visual tour links to a note jump straight to it
  document.querySelectorAll("section.note").forEach((note) => {
    const see = note.querySelector(":scope > .box.see");
    if (see) see.id = note.id + "-see";
  });
  document.querySelectorAll("section.chapter .box.visual a.xref").forEach((a) => {
    const t = document.getElementById(a.getAttribute("href").slice(1) + "-see");
    if (t) a.setAttribute("href", "#" + t.id);
  });
  // Sources (label box + list) move to the note's back page
  document.querySelectorAll("section.note").forEach((note) => {
    const src = note.querySelector(":scope > .box.src");
    if (src) backOf(note).querySelector(".back-src").appendChild(src);
    // the closing hr + ←/→ line goes to the end of the back page
    const hr = [...note.children].reverse().find((el) => el.tagName === "HR");
    if (hr) { const nav = hr.nextElementSibling; const b = backOf(note); b.appendChild(hr); if (nav && nav !== b) b.appendChild(nav); }
  });
  // Side column: "Before this" + ⊕ links next to the text they belong to
  document.querySelectorAll("section.note").forEach((note) => {
    const kids = [...note.children];
    let group = null;
    kids.forEach((el) => {
      const isBefore = el.tagName === "P" && el.firstElementChild?.tagName === "STRONG" && el.firstElementChild.textContent.startsWith("Before this");
      const isDeep = el.classList.contains("deep-link");
      if (!isBefore && !isDeep) { group = null; return; }
      if (!group) {
        group = document.createElement("div");
        group.className = "side";
        el.before(group);
        group.insertAdjacentHTML("beforeend", `<p class="side-head">${isBefore ? "Before this" : "Go deeper"}</p>`);
      }
      if (isBefore) {
        el.firstElementChild.remove();
        el.innerHTML = el.innerHTML.replace(/^\s*/, "").split(" · ").map((x) => `<p>${x}</p>`).join("");
        group.insertAdjacentHTML("beforeend", el.innerHTML);
        el.remove();
      } else group.appendChild(el);
    });
    const first = note.querySelector(".side");
    if (first && first.querySelector(".side-head")?.textContent === "Before this") note.querySelector(".running").after(first);
  });
  const groups = new Map();
  document.querySelectorAll(".mermaid").forEach((m) => {
    const sec = m.closest("section");
    const st = sec ? getComputedStyle(sec) : null;
    const key = st ? st.getPropertyValue("--accent").trim() + "|" + st.getPropertyValue("--tint").trim() : "#2b6cb0|#ebf4fc";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  });
  for (const [key, nodes] of groups) {
    const [accent, tint] = key.split("|");
    window.mermaid.initialize({ startOnLoad: false, theme: "base", fontFamily: "Lato",
      themeVariables: { primaryColor: tint, primaryBorderColor: accent, primaryTextColor: "#1d2b4f", lineColor: "#4a5568",
        secondaryColor: "#fdf5e4", tertiaryColor: "#f6f8fa", actorBkg: tint, actorBorder: accent, noteBkgColor: "#fdf5e4", noteBorderColor: "#b7791f",
        labelBoxBkgColor: tint, labelBoxBorderColor: accent, fontFamily: "Lato" },
      sequence: { actorFontSize: 15, messageFontSize: 15, useMaxWidth: true },
      xyChart: { plotReservedSpacePercent: 60 } });
    window.mermaid.initialize({ ...window.mermaid.mermaidAPI.getConfig(), themeVariables: { ...window.mermaid.mermaidAPI.getConfig().themeVariables, xyChart: { plotColorPalette: "#2f855a, #2b6cb0, #b7791f, #6b46c1, #c53030", backgroundColor: "#ffffff" } } });
    await window.mermaid.run({ nodes });
  }
  await document.fonts.ready;
  window.PagedConfig = { auto: false };
});
await page.addScriptTag({ path: join(here, "node_modules/pagedjs/dist/paged.polyfill.js") });
await page.evaluate(async () => { await window.PagedPolyfill.preview(); });
await page.pdf({ path: resolve(opt.out), preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
const pages = await page.evaluate(() => document.querySelectorAll(".pagedjs_page").length);
await browser.close();
console.log(`wrote ${opt.out} (${pages} pages)`);
