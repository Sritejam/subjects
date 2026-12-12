// Release an edition: build every volume whose content changed since its last edition.
//
// Usage (from tools/pdf):
//   node release.mjs [--date 2026-12-13] [--all] [--dry]
//     --all  rebuild every volume (e.g. after a layout change)
//     --dry  only report which volumes changed
//   node release.mjs --set-drive <volume-key> <drive-file-id>   record the Drive id of a volume's current file
//
// What it does (not --dry):
//   1. builds packs/out/<edition>/<Volume>.pdf for each changed volume (no date in the name: the latest is always <Volume>.pdf) (What changed = CHANGES.md lines for that volume)
//   2. updates packs/manifest.json (per volume: edition, content hash, file name; Drive ids kept until replaced)
//   3. moves CHANGES.md into packs/changelog.md under the edition, resets CHANGES.md
//   4. prints a JSON summary for the publish steps (git tag, GitHub Release, Drive)
// The edition name is the date; a second release on the same day gets ".2", ".3", …
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { collect, hashOf, slugOf } from "./volumes.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const packs = join(root, "packs");
const manifestPath = join(packs, "manifest.json");
const manifest = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, "utf8"))
  : { drive: { folder: "Subjects", current: null, archive: null, archiveByVolume: {} }, volumes: {}, editions: [] };
const save = () => writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

const args = process.argv.slice(2);
if (args[0] === "--set-drive") {
  const [, key, id] = args;
  if (!manifest.volumes[key]) throw new Error(`unknown volume ${key}`);
  manifest.volumes[key].driveId = id;
  save();
  console.log(`recorded Drive id for ${key}`);
  process.exit(0);
}
const flag = (n) => args.includes(n);
const date = args.includes("--date") ? args[args.indexOf("--date") + 1] : new Date().toISOString().slice(0, 10);

let edition = date;
for (let i = 2; manifest.editions.some((e) => e.edition === edition); i++) edition = `${date}.${i}`;

const { volumes } = collect(root);
const plan = volumes.map((v) => {
  const hash = hashOf(v, root);
  const prev = manifest.volumes[v.key];
  return { v, hash, prev, changed: flag("--all") || !prev || prev.hash !== hash };
});
const changed = plan.filter((p) => p.changed);
if (flag("--dry") || !changed.length) {
  console.log(JSON.stringify({ edition, changed: changed.map((p) => p.v.key), unchanged: plan.filter((p) => !p.changed).map((p) => p.v.key) }, null, 2));
  if (!changed.length) console.error("nothing changed: no edition released");
  process.exit(0);
}

const outDir = join(packs, "out", edition);
mkdirSync(outDir, { recursive: true });
const built = [];
for (const { v, hash, prev } of changed) {
  const file = `${v.title}.pdf`;
  const out = join(outDir, file);
  execFileSync("node", [join(here, "build.mjs"), "--root", root, "--out", out, "--title", "Subjects", "--edition", edition, "--volume", v.key], { stdio: "inherit" });
  built.push({ key: v.key, slug: slugOf(v.key), title: v.title, file, path: out, previousEdition: prev?.edition ?? null, previousDriveId: prev?.driveId ?? null });
  manifest.volumes[v.key] = { title: v.title, slug: slugOf(v.key), edition, hash, file, driveId: null, previous: prev ? [...(prev.previous ?? []), { edition: prev.edition, file: prev.file, driveId: prev.driveId ?? null }] : [] };
}

// changelog
const changesPath = join(root, "CHANGES.md");
const changes = existsSync(changesPath) ? readFileSync(changesPath, "utf8") : "";
const items = changes.split("\n").filter((l) => l.startsWith("- ")).join("\n");
const logPath = join(packs, "changelog.md");
const log = existsSync(logPath) ? readFileSync(logPath, "utf8") : "# Edition changelog\n";
const entry = `## ${edition}\n\nVolumes: ${built.map((b) => b.title).join(", ")}\n\n${items || "_Layout or build changes only._"}\n`;
const [head, ...rest] = log.split(/\n(?=## )/);
writeFileSync(logPath, [head.trimEnd(), entry.trimEnd(), ...rest.map((r) => r.trimEnd())].join("\n\n") + "\n");
writeFileSync(changesPath, `# What changed\n\n_Nothing yet since edition ${edition}._\n`);

manifest.editions.unshift({ edition, tag: `edition-${edition}`, volumes: built.map((b) => b.key) });
save();
console.log(JSON.stringify({ edition, tag: `edition-${edition}`, outDir, built }, null, 2));
