// PDF-style look for the website: per-subject accent colour, coloured boxes, coloured expandables.
(function () {
  const ACCENTS = [["#2b6cb0", "43,108,176"], ["#2f855a", "47,133,90"], ["#b7791f", "183,121,31"], ["#6b46c1", "107,70,193"],
                   ["#c53030", "197,48,48"], ["#2c7a7b", "44,122,123"], ["#97266d", "151,38,109"], ["#4a5568", "74,85,104"]];
  const setAccent = (i) => {
    const a = ACCENTS[i % ACCENTS.length];
    document.documentElement.style.setProperty("--accent", a[0]);
    document.documentElement.style.setProperty("--accent-rgb", a[1]);
  };
  const LABELS = [["Traps", "traps"], ["See it", "see"], ["Think it through", "try"], ["Quiz", "quizbox"], ["Visual tour", "visual"], ["Sources", "src"]];

  function decorate() {
    const m = location.pathname.match(/\/(\d\d)-[^/]+\//);
    setAccent(m ? parseInt(m[1], 10) - 1 : 0);

    // the site name in the top bar links to the home page
    const t = document.querySelector(".md-header__title");
    if (t && !t.querySelector("a.site-home")) {
      const first = t.querySelector(".md-ellipsis");
      if (first) {
        const a = document.createElement("a");
        a.className = "site-home";
        a.href = typeof __md_scope !== "undefined" ? __md_scope.href : "/";
        a.title = "Home";
        a.style.cssText = "color:inherit;text-decoration:none";
        a.append(...first.childNodes);
        first.append(a);
      }
    }
    const art = document.querySelector(".md-content__inner");
    if (!art || art.dataset.done) return;
    art.dataset.done = "1";

    // expandables: colour by kind
    art.querySelectorAll("details").forEach((d) => {
      const t = (d.querySelector("summary")?.textContent || "").trim();
      if (/^⊕\s*Prereq/i.test(t)) d.classList.add("deep", "k-prereq");
      else if (/^⊕\s*Edge/i.test(t)) d.classList.add("deep", "k-edge");
      else if (/^⊕\s*Optim/i.test(t)) d.classList.add("deep", "k-opt");
      else if (/^Q\d/i.test(t)) d.classList.add("qa");
    });

    // coloured boxes: a bold label paragraph and what follows, up to the next label / hr / ⊕ expandable
    const labelOf = (el) => {
      if (!el || el.tagName !== "P") return null;
      const b = el.firstElementChild;
      if (!b || b.tagName !== "STRONG" || el.firstChild !== b) return null;
      const hit = LABELS.find(([t]) => b.textContent.startsWith(t));
      return hit ? hit[1] : null;
    };
    [...art.children].forEach((el) => {
      const cls = labelOf(el);
      if (!cls) return;
      const box = document.createElement("div");
      box.className = "box " + cls;
      el.before(box);
      let cur = el;
      while (cur && (cur === el || (!labelOf(cur) && cur.tagName !== "HR" && !cur.classList.contains("deep") && cur.tagName !== "H1" && !cur.matches(".md-source-file, .md-feedback")))) {
        const next = cur.nextElementSibling;
        box.appendChild(cur);
        cur = next;
      }
    });
  }
  // ---- reading-time line under the title (notes only)
  function meta() {
    const art = document.querySelector(".md-content__inner");
    const h1 = art && art.querySelector("h1");
    if (!h1 || art.querySelector(".note-meta") || !/\/\d\d-[^/]+\/[^/]+\//.test(location.pathname)) return;
    const words = (art.innerText || "").split(/\s+/).length;
    const subj = (document.querySelector(".md-nav__item--active.md-nav__item--nested > label, .md-nav__item--active > .md-nav__link") || {}).textContent || "";
    const el = document.createElement("div");
    el.className = "note-meta";
    el.innerHTML = (subj.trim() ? "<span>" + subj.trim() + "</span>" : "") + "<span>≈ " + Math.max(1, Math.round(words / 200)) + " min read</span>";
    h1.after(el);
  }

  // ---- diagrams: our own Mermaid theme (calm pastel nodes, one colour per branch), light and dark
  const MM = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
  const BRANCH = ["#2b6cb0", "#2f855a", "#b7791f", "#6b46c1", "#c53030", "#2c7a7b", "#97266d", "#4a5568"];
  const tint = (hex, a, bg = 255) => { const n = parseInt(hex.slice(1), 16); const m = (c) => Math.round(c * a + bg * (1 - a)); return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((c) => m(c).toString(16).padStart(2, "0")).join(""); };
  function mmConfig(accent, dark) {
    const ink = dark ? "#e6e9f2" : "#1d2b4f";
    const v = { fontFamily: "Lato, Inter, system-ui, sans-serif", fontSize: "15px", background: dark ? "#161b2b" : "#ffffff",
      primaryColor: dark ? tint(accent, .28, 28) : tint(accent, .12), primaryBorderColor: accent, primaryTextColor: ink, mainBkg: dark ? tint(accent, .28, 28) : tint(accent, .12),
      secondaryColor: dark ? "#1f2740" : "#f4f6fa", tertiaryColor: dark ? "#1f2740" : "#f7f8fb", lineColor: dark ? "#8a94b8" : "#8a94a6", textColor: ink,
      nodeBorder: accent, clusterBkg: dark ? "#1b2236" : "#f7f8fb", clusterBorder: dark ? "#3a4468" : "#d6dbe6", edgeLabelBackground: dark ? "#161b2b" : "#ffffff", titleColor: ink };
    v.cScale0 = accent; v.cScaleLabel0 = "#ffffff"; v.cScaleInv0 = accent;
    let css = "";
    for (let i = 1; i < 12; i++) {
      const c = BRANCH[(i - 1) % BRANCH.length];
      v["cScale" + i] = dark ? tint(c, .3, 28) : tint(c, .16); v["cScaleLabel" + i] = ink; v["cScaleInv" + i] = c; v["cScalePeer" + i] = c;
      css += ".section-edge-" + (i - 1) + ",.section-edge-" + i + "{stroke:" + c + " !important}.section-" + (i - 1) + " .node-bkg{stroke:" + c + ";stroke-width:1.5px}";
    }
    return { startOnLoad: false, theme: "base", themeVariables: v, securityLevel: "loose",
      flowchart: { curve: "basis", htmlLabels: true, padding: 14, nodeSpacing: 42, rankSpacing: 48, useMaxWidth: true },
      mindmap: { padding: 14, useMaxWidth: true, maxNodeWidth: 170 },
      themeCSS: ".node rect,.node polygon,.node circle,.node path{stroke-width:1.5px}.edgePath .path,.flowchart-link{stroke-width:1.6px}.cluster rect{rx:10;ry:10}" +
        ".edge{stroke-width:2.5px !important;stroke-linecap:round}.section-root .node-bkg,.section-root circle{fill:#1d2b4f !important;stroke:#1d2b4f !important}" +
        ".section-root .nodeLabel,.section-root text{color:#fff !important;fill:#fff !important;font-weight:700}" + css };
  }
  let mmLib, mmN = 0, queue = Promise.resolve();
  async function diagrams() {
    const art = document.querySelector(".md-content__inner");
    if (!art) return;
    art.querySelectorAll("pre.mermaid-src").forEach((pre) => {
      const d = document.createElement("div");
      d.className = "mermaid-fig";
      d.dataset.src = pre.textContent;
      pre.replaceWith(d);
    });
    const figs = art.querySelectorAll(".mermaid-fig");
    if (!figs.length) return;
    // load Mermaid only when a diagram is about to be seen, and render each one as it comes into view
    const dark = () => document.body.getAttribute("data-md-color-scheme") === "slate";
    const draw = (f) => (queue = queue.then(() => drawOne(f)));
    const drawOne = async (f) => {
      if (f.innerHTML) return;
      mmLib = mmLib || import(MM).then((m) => m.default);
      try {
        const mermaid = await mmLib;
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2b6cb0";
        mermaid.initialize(mmConfig(accent, dark()));
        const { svg } = await mermaid.render("mm" + ++mmN, f.dataset.src);
        f.innerHTML = svg;
      } catch (e) { f.textContent = f.dataset.src; }
      document.body.dataset.mmDone = "1";
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); draw(e.target); } }), { rootMargin: "200px" });
      figs.forEach((f) => io.observe(f));
    } else figs.forEach(draw);
  }
  new MutationObserver(() => { document.querySelectorAll(".mermaid-fig").forEach((f) => (f.innerHTML = "")); diagrams(); })
    .observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });

  const run = () => { decorate(); meta(); diagrams(); };
  if (window.document$) window.document$.subscribe(run);
  else document.addEventListener("DOMContentLoaded", run);
})();
