// Render Markdown notes into a companion-style PDF for iPad / Goodnotes.
// Usage: node build.mjs --out <file.pdf> --title "Title" [--subtitle "..."] note1.md note2.md ...
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // preinstalled globally; or add it to dependencies

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = { out: "out.pdf", title: "Study pack", subtitle: "" };
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[++i];
  else files.push(resolve(args[i]));
}
if (!files.length) throw new Error("no input files");

const font = (w, s) =>
  `url("file://${join(here, `node_modules/@fontsource/lato/files/lato-latin-${w}-${s}.woff2`)}")`;

const body = files
  .map((f) => `<article class="note">${marked.parse(readFileSync(f, "utf8"), { gfm: true })}</article>`)
  .join("\n");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Lato;font-weight:400;font-style:normal;src:${font(400, "normal")}}
@font-face{font-family:Lato;font-weight:400;font-style:italic;src:${font(400, "italic")}}
@font-face{font-family:Lato;font-weight:700;font-style:normal;src:${font(700, "normal")}}
@font-face{font-family:Lato;font-weight:700;font-style:italic;src:${font(700, "italic")}}
body{font-family:Lato,"DejaVu Sans","Noto Color Emoji",sans-serif;font-size:10.5pt;line-height:1.5;color:#111}
header.cover{text-align:center;border-bottom:2px solid #888;padding-bottom:10px;margin-bottom:18px}
header.cover h1{font-size:24pt;margin:0;text-transform:uppercase;letter-spacing:.5px}
header.cover p{font-style:italic;color:#444;margin:4px 0 0}
article.note h1{font-size:17pt;margin:22px 0 2px;border-top:1px solid #bbb;padding-top:10px}
article.note h1 + p em:only-child{color:#333}
article.note > p:first-of-type{font-style:italic;color:#333;margin-top:2px}
ul{list-style:none;padding-left:16px}
ul>li{position:relative;margin:5px 0}
ul>li::before{content:"\\25B8";position:absolute;left:-14px;color:#333}
a{color:#1a4f8b;text-decoration:underline}
a.deadlink{color:inherit;text-decoration:none}
pre{background:#f5f5f5;border:1px solid #ddd;padding:8px;font-size:8.5pt;white-space:pre-wrap;break-inside:avoid}
code{font-family:"DejaVu Sans Mono",monospace;font-size:9pt}
.mermaid{text-align:center;margin:10px 0;break-inside:avoid}
.mermaid svg{width:100%!important;max-width:100%!important;height:auto;max-height:340px}
.quiz{margin:6px 0 4px;padding-left:2px}
.quiz .q{margin:5px 0 22px}
section.answers{break-before:page}
section.answers h1{font-size:16pt;border-bottom:2px solid #888}
section.answers h2{font-size:12pt;margin:14px 0 4px}
section.answers p{margin:3px 0}
hr{border:0;border-top:1px solid #ccc}
</style></head><body>
<header class="cover"><h1>${opt.title}</h1>${opt.subtitle ? `<p>${opt.subtitle}</p>` : ""}</header>
${body}
<section class="answers"><h1>Answer key</h1></section>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "subjects-pdf-"));
const page_path = join(dir, "pack.html");
writeFileSync(page_path, html);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + page_path);
await page.addScriptTag({ path: join(here, "node_modules/mermaid/dist/mermaid.min.js") });
await page.evaluate(async () => {
  // Mermaid code blocks -> diagrams
  document.querySelectorAll("pre > code.language-mermaid").forEach((c) => {
    const d = document.createElement("div");
    d.className = "mermaid";
    d.textContent = c.textContent;
    c.parentElement.replaceWith(d);
  });
  // Relative links to other notes don't work in a PDF: keep the text, drop the link
  document.querySelectorAll("a[href]").forEach((a) => {
    if (!/^https?:/.test(a.getAttribute("href"))) a.classList.add("deadlink"), a.removeAttribute("href");
  });
  // The trailing "← prereqs · → next" line is for GitHub navigation; drop it in print
  document.querySelectorAll("article.note > hr").forEach((hr) => {
    let n = hr.nextElementSibling;
    while (n) { const nx = n.nextElementSibling; n.remove(); n = nx; }
    hr.remove();
  });
  // Quiz: questions stay in place with writing space; answers move to the answer key
  const key = document.querySelector("section.answers");
  document.querySelectorAll("article.note").forEach((note) => {
    const details = [...note.querySelectorAll("details")];
    if (!details.length) return;
    const h = document.createElement("h2");
    h.textContent = note.querySelector("h1")?.textContent ?? "";
    key.appendChild(h);
    const box = document.createElement("div");
    box.className = "quiz";
    details[0].before(box);
    details.forEach((d) => {
      const q = d.querySelector("summary").textContent.trim();
      d.querySelector("summary").remove();
      const qp = document.createElement("p");
      qp.className = "q";
      qp.innerHTML = `<strong>${q}</strong>`;
      box.appendChild(qp);
      const ap = document.createElement("p");
      ap.innerHTML = `<strong>${q.split("—")[0].trim()}</strong> ${d.textContent.trim()}`;
      key.appendChild(ap);
      d.remove();
    });
  });
  window.mermaid.initialize({ startOnLoad: false, theme: "neutral", fontFamily: "Lato", sequence: { actorFontSize: 15, messageFontSize: 15, noteFontSize: 14, useMaxWidth: true } });
  await window.mermaid.run({ querySelector: ".mermaid" });
  await document.fonts.ready;
});
await page.pdf({
  path: resolve(opt.out),
  format: "A4",
  printBackground: true,
  // Wide right margin: room for Apple Pencil notes in Goodnotes
  margin: { top: "16mm", bottom: "18mm", left: "16mm", right: "62mm" },
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate: `<div style="font-family:sans-serif;font-size:8px;color:#666;width:100%;text-align:center;">${opt.title} · Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>`,
});
await browser.close();
console.log("wrote", opt.out);
