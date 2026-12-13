// Shared by build.mjs and release.mjs: which files make up each volume.
//
// A volume = one knowledge domain (knowledge/NN-name/) that has at least one note.
// Maps (maps/{certs,courses,paths}/*.md) are listed for tools but never printed: they stay on GitHub.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve, basename, relative } from "node:path";
import { createHash } from "node:crypto";

export const md = (f) => readFileSync(f, "utf8");
export const linksIn = (f) =>
  [...md(f).matchAll(/\]\(([^)#\s]+\.md)\)/g)].map((m) => resolve(dirname(f), m[1])).filter(existsSync);
export const linksInList = (f) => {
  const t = md(f), i = t.indexOf("**Notes in this chapter**");
  const part = i >= 0 ? t.slice(i) : t;
  return [...part.matchAll(/\]\(([^)#\s]+\.md)\)/g)].map((m) => resolve(dirname(f), m[1])).filter(existsSync);
};
export const titleOf = (f) => (md(f).match(/^#\s+(.+)$/m)?.[1] ?? basename(f, ".md")).trim();

export function collect(root) {
  const kdir = join(root, "knowledge");
  const chapters = existsSync(kdir)
    ? readdirSync(kdir).filter((d) => statSync(join(kdir, d)).isDirectory()).sort().map((d) => {
        const dir = join(kdir, d);
        const readme = join(dir, "README.md");
        const all = readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => join(dir, f));
        // note order = the "Notes in this chapter" list (the Visual tour above it links to notes in tour order)
        const ordered = existsSync(readme) ? linksInList(readme).filter((f) => all.includes(f)) : [];
        const notes = [...new Set([...ordered, ...all.sort()])];
        const r = existsSync(readme) ? readme : null;
        return { key: d, dir, readme: r, notes, title: r ? titleOf(r) : d };
      }).filter((c) => c.notes.length)
    : [];
  const maps = ["certs", "courses", "paths"].flatMap((sub) => {
    const d = join(root, "maps", sub);
    return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".md")).sort().map((f) => join(d, f)) : [];
  });
  // each map goes to the volume most of its note links point into
  const mapVolume = new Map();
  for (const m of maps) {
    const counts = {};
    for (const l of linksIn(m)) {
      const ch = chapters.find((c) => l.startsWith(c.dir + "/"));
      if (ch) counts[ch.key] = (counts[ch.key] ?? 0) + 1;
    }
    const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (best) mapVolume.set(m, best[0]);
  }
  const volumes = chapters.map((c) => ({ ...c, maps: maps.filter((m) => mapVolume.get(m) === c.key) }));
  return { chapters, maps, volumes, mapVolume };
}

// Short name used in file names and tags: "12-ai" -> "ai", "03-data" -> "data"
export const slugOf = (key) => key.replace(/^\d+-/, "");

// Hash of everything printed in a volume (chapter README and notes). Used to see which volumes changed.
export function hashOf(vol, root) {
  const h = createHash("sha256");
  for (const f of [vol.readme, ...vol.notes].filter(Boolean).sort()) h.update(relative(root, f) + "\0" + md(f) + "\0");
  return h.digest("hex").slice(0, 16);
}
