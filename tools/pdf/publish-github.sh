#!/usr/bin/env bash
# Tag an edition and archive its PDFs as a GitHub Release.
#
# Usage (from the repo root, after `node tools/pdf/release.mjs` and after committing its changes):
#   tools/pdf/publish-github.sh <edition>          e.g. 2026-12-13
#
# - creates the annotated tag edition-<edition> on HEAD and pushes it
# - creates a GitHub Release "Edition <edition>" with the changelog entry as notes
# - uploads every PDF in packs/out/<edition>/ as a release asset
set -euo pipefail
ed="${1:?edition, e.g. 2026-12-13}"
tag="edition-$ed"
dir="packs/out/$ed"
repo="$(git remote get-url origin | sed -E 's#.*github.com[:/]##; s#\.git$##')"
[ -d "$dir" ] || { echo "no $dir: run release.mjs first" >&2; exit 1; }

# release notes = this edition's section of packs/changelog.md
notes="$(awk -v h="## $ed" '$0==h{f=1;next} /^## /{f=0} f' packs/changelog.md)"

git tag -a "$tag" -m "Edition $ed" -m "$notes"
git push origin "$tag"

id="$(gh api "repos/$repo/releases" -f tag_name="$tag" -f name="Edition $ed" -f body="$notes" --jq .id)"
for f in "$dir"/*.pdf; do
  name="$(basename "$f" | sed 's/ – /_/; s/ /_/g')"
  gh api --method POST -H "Content-Type: application/pdf" \
    "https://uploads.github.com/repos/$repo/releases/$id/assets?name=$name" --input "$f" --jq .name
done
echo "released $tag: https://github.com/$repo/releases/tag/$tag"
