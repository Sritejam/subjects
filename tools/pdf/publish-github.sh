#!/usr/bin/env bash
# Tag an edition and archive its PDFs as a GitHub Release.
#
# Usage (from the repo root, after `node tools/pdf/release.mjs` and after committing its changes):
#   tools/pdf/publish-github.sh <edition> [commit]   e.g. 2026-12-13 (commit defaults to HEAD)
#
# - creates the annotated tag edition-<edition> on the commit (via the GitHub API) and fetches it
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

# Annotated tag via the GitHub API (works where pushing tags over git is blocked). HEAD must already be pushed.
sha="${2:-$(git rev-parse HEAD)}"
git fetch -q origin main && git merge-base --is-ancestor "$sha" FETCH_HEAD || { echo "$sha is not on origin/main: push first" >&2; exit 1; }
tagobj="$(gh api "repos/$repo/git/tags" -f tag="$tag" -f message="Edition $ed

$notes" -f object="$sha" -f type=commit --jq .sha)"
gh api "repos/$repo/git/refs" -f ref="refs/tags/$tag" -f sha="$tagobj" --jq .ref
git fetch -q origin "refs/tags/$tag:refs/tags/$tag"

id="$(gh api "repos/$repo/releases" -f tag_name="$tag" -f name="Edition $ed" -f body="$notes" --jq .id)"
for f in "$dir"/*.pdf; do
  name="$(basename "$f" | sed 's/ – /_/; s/ /_/g')"
  gh api --method POST -H "Content-Type: application/pdf" \
    "https://uploads.github.com/repos/$repo/releases/$id/assets?name=$name" --input "$f" --jq .name
done
echo "released $tag: https://github.com/$repo/releases/tag/$tag"
