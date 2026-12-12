// Build the whole repo into ONE companion-style book PDF for iPad / Goodnotes.
//
// Usage: node build.mjs --root <dir> --out <book.pdf> [--title "Subjects"] [--edition 2026-12-12]
//
// <dir> layout:
//   CHANGES.md                      optional "What changed" page
//   knowledge/NN-chapter/README.md  chapter intro; its links decide note order
//   knowledge/NN-chapter/*.md       concept notes
//   maps/*.md                       cert / course / path maps (links become page refs)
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
const md = (f) => readFileSync(f, "utf8");
const idOf = (f) => "n-" + relative(root, f).replace(/\.md$/, "").replace(/[^a-zA-Z0-9]+/g, "-");
const linksIn = (f) =>
  [...md(f).matchAll(/\]\(([^)#\s]+\.md)\)/g)].map((m) => resolve(dirname(f), m[1])).filter(existsSync);

const kdir = join(root, "knowledge");
const chapters = existsSync(kdir)
  ? readdirSync(kdir).filter((d) => statSync(join(kdir, d)).isDirectory()).sort().map((d) => {
      const dir = join(kdir, d);
      const readme = join(dir, "README.md");
      const all = readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => join(dir, f));
      const ordered = existsSync(readme) ? linksIn(readme).filter((f) => all.includes(f)) : [];
      const notes = [...new Set([...ordered, ...all.sort()])];
      return { dir, readme: existsSync(readme) ? readme : null, notes };
    })
  : [];
const maps = existsSync(join(root, "maps"))
  ? readdirSync(join(root, "maps")).filter((f) => f.endsWith(".md")).sort().map((f) => join(root, "maps", f))
  : [];
const changes = existsSync(join(root, "CHANGES.md")) ? join(root, "CHANGES.md") : null;

const inBook = new Set([...chapters.flatMap((c) => [c.readme, ...c.notes]).filter(Boolean), ...maps]);
const titleOf = (f) => (md(f).match(/^#\s+(.+)$/m)?.[1] ?? basename(f, ".md")).trim();

// ---------- markdown -> html (links to other notes become in-book anchors) ----------
function render(file, headingShift, cls) {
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
        return inBook.has(target) ? `<a class="xref" href="#${idOf(target)}">${text}</a>` : `<span>${text}</span>`;
      },
    },
  });
  return marked.parse(md(file));
}

// ---------- assemble ----------
const toc = [];
const run = (t) => `<div class="running" data-chapter="${String(t).replace(/"/g, "&quot;")}"></div>`;
let body = "";
body += `<section class="part" id="part-1">${run("Part 1 · Knowledge")}<h1>Part 1 · Knowledge</h1></section>`;
toc.push(`<li class="toc-part"><a href="#part-1">Part 1 · Knowledge</a></li>`);
for (const ch of chapters) {
  const chId = ch.readme ? idOf(ch.readme) : "ch-" + basename(ch.dir);
  const chTitle = ch.readme ? titleOf(ch.readme) : basename(ch.dir);
  body += `<section class="chapter" id="${chId}">${run(chTitle)}${ch.readme ? render(ch.readme, 1, "chapter") : `<h2 class="chapter-title">${chTitle}</h2>`}</section>`;
  toc.push(`<li class="toc-chapter"><a href="#${chId}">${chTitle}</a></li>`);
  for (const n of ch.notes) {
    body += `<section class="note" id="${idOf(n)}">${run(`${chTitle} · ${titleOf(n)}`)}${render(n, 2, "note")}</section>`;
    toc.push(`<li class="toc-note"><a href="#${idOf(n)}">${titleOf(n)}</a></li>`);
  }
}
if (maps.length) {
  body += `<section class="part" id="part-2">${run("Part 2 · Maps")}<h1>Part 2 · Maps</h1><p class="part-sub">Certs, courses and paths. Each line points to the page of the note.</p></section>`;
  toc.push(`<li class="toc-part"><a href="#part-2">Part 2 · Maps</a></li>`);
  for (const m of maps) {
    body += `<section class="map" id="${idOf(m)}">${run("Maps · " + titleOf(m))}${render(m, 1, "map")}</section>`;
    toc.push(`<li class="toc-chapter"><a href="#${idOf(m)}">${titleOf(m)}</a></li>`);
  }
}
toc.push(`<li class="toc-part"><a href="#answers">Answer key</a></li>`);

const font = (w, s) => `url("file://${join(here, `node_modules/@fontsource/lato/files/lato-latin-${w}-${s}.woff2`)}")`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${opt.title}</title><style>
@font-face{font-family:Lato;font-weight:400;font-style:normal;src:${font(400, "normal")}}
@font-face{font-family:Lato;font-weight:400;font-style:italic;src:${font(400, "italic")}}
@font-face{font-family:Lato;font-weight:700;font-style:normal;src:${font(700, "normal")}}
@font-face{font-family:Lato;font-weight:700;font-style:italic;src:${font(700, "italic")}}
@page{size:A4;margin:16mm 62mm 18mm 16mm}
@page{@bottom-left{content:string(chapter);font-family:Lato,sans-serif;font-size:8pt;color:#666}}
@page{@bottom-right{content:"p. " counter(page);font-family:Lato,sans-serif;font-size:8pt;color:#666}}
@page cover{@bottom-left{content:none}@bottom-right{content:none}}
body{font-family:Lato,"DejaVu Sans","Noto Color Emoji",sans-serif;font-size:10.5pt;line-height:1.5;color:#111}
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
.deeper{margin-top:16px}
.deeper-head{font-weight:700;font-size:12pt;margin:0 0 6px;border-top:2px solid #888;padding-top:6px}
.deep{background:#f3f3f3;border-left:3px solid #888;padding:4px 10px;margin:8px 0;break-inside:avoid}
.deep-title{font-weight:700;margin:2px 0 4px}
.deep p.back{text-align:right;margin:2px 0;font-size:9pt}
sup{font-size:6.5pt;color:#888;line-height:0}
p.sources-head,ol.sources{font-size:8.5pt;color:#444}
ol.sources li{margin:1px 0}
hr + p{font-size:9pt;color:#444}
</style></head><body>
<section class="cover"><h1>${opt.title}</h1><p>Revision companion · edition ${opt.edition}</p></section>
${changes ? `<section class="changes">${run("What changed")}${render(changes, 0, "changes")}</section>` : ""}
<nav class="toc">${run("Contents")}<h1>Contents</h1><ol>${toc.join("")}</ol></nav>
${body}
<section class="answers" id="answers">${run("Answer key")}<h1>Answer key</h1></section>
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
  // Expandables: <details> whose summary starts with ⊕ (prereq, edge case, optimisation).
  // In place: a tappable line with a page number. Content: a "Deeper" panel at the end of the note, with a back link.
  let dn = 0;
  document.querySelectorAll("section.note").forEach((note) => {
    const deep = [...note.querySelectorAll("details")].filter((d) => d.querySelector("summary")?.textContent.trim().startsWith("⊕"));
    if (!deep.length) return;
    const panel = document.createElement("div");
    panel.className = "deeper";
    panel.innerHTML = `<p class="deeper-head">Deeper · ${note.querySelector(".note-title")?.textContent ?? ""}</p>`;
    note.appendChild(panel);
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
      panel.insertAdjacentHTML("beforeend", `<div class="deep" id="${id}"><p class="deep-title">${label}</p>${d.innerHTML}<p class="back"><a class="xref" href="#${id}-from">↩ back</a></p></div>`);
    });
  });
  // Sources list: smaller print
  document.querySelectorAll("section.note p > strong").forEach((b) => {
    if (!b.textContent.startsWith("Sources")) return;
    const ol = b.parentElement.nextElementSibling;
    b.parentElement.classList.add("sources-head");
    if (ol?.tagName === "OL") ol.classList.add("sources");
  });
  // Quiz: questions stay with writing space; answers move to the answer key, grouped by note
  const key = document.querySelector("section.answers");
  document.querySelectorAll("section.note").forEach((note) => {
    const details = [...note.querySelectorAll("details")];
    if (!details.length) return;
    const h = document.createElement("h2");
    h.textContent = note.querySelector(".note-title")?.textContent ?? "";
    key.appendChild(h);
    const box = document.createElement("div");
    box.className = "quiz";
    details[0].before(box);
    details.forEach((d) => {
      const q = d.querySelector("summary").textContent.trim();
      d.querySelector("summary").remove();
      const qh = q.replace(/`([^`]+)`/g, "<code>$1</code>");
      box.insertAdjacentHTML("beforeend", `<p class="q"><strong>${qh}</strong></p>`);
      key.insertAdjacentHTML("beforeend", `<p><strong>${q.split("—")[0].trim()}</strong> ${d.innerHTML.trim().replace(/^<p>|<\/p>$/g, "")}</p>`);
      d.remove();
    });
  });
  window.mermaid.initialize({ startOnLoad: false, theme: "neutral", fontFamily: "Lato",
    sequence: { actorFontSize: 15, messageFontSize: 15, useMaxWidth: true } });
  await window.mermaid.run({ querySelector: ".mermaid" });
  await document.fonts.ready;
  window.PagedConfig = { auto: false };
});
await page.addScriptTag({ path: join(here, "node_modules/pagedjs/dist/paged.polyfill.js") });
await page.evaluate(async () => { await window.PagedPolyfill.preview(); });
await page.pdf({ path: resolve(opt.out), preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
const pages = await page.evaluate(() => document.querySelectorAll(".pagedjs_page").length);
await browser.close();
console.log(`wrote ${opt.out} (${pages} pages)`);
