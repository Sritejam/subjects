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
  if (window.document$) window.document$.subscribe(decorate);
  else document.addEventListener("DOMContentLoaded", decorate);
})();
