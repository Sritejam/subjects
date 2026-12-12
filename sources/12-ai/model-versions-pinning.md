# Sources: Model versions, pinning and breaking changes

Record for [knowledge/12-ai/model-versions-pinning.md](../../knowledge/12-ai/model-versions-pinning.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Model IDs and versioning](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) | official | `about-claude/models/model-ids-and-versions.md` |
| 2 | [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) | official | `about-claude/model-deprecations.md` (Overview → Best practices) |
| 3 | [API versions](https://platform.claude.com/docs/en/api/versioning) | official | `api/versioning.md` |
| 4 | [Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) | official | `models/opus-5-5/migration-guide.md` (What every request must satisfy; Limits) |
| 5 | [Claude Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide) | official | `models/haiku-5-5/migration-guide.md` (Remove sampling parameters, Replace assistant prefill) |
| 6 | [Models overview](https://platform.claude.com/docs/en/models/overview) | official | `models/overview.md` (Claude API ID row, retirement row) |

**Coverage**
- [1] ✔ a model ID is a pinned version; dateless IDs (4.6+) are snapshots, not "latest" pointers · ✔ weights fixed, serving infrastructure can change behaviour slightly · ✔ every ID has its own retirement schedule · ⊕ older IDs with date suffix and 4.5 aliases that move to the latest snapshot · ⊕ per-cloud ID formats (Bedrock, Google) · ✗ full list of current IDs (models overview)
- [2] ✔ lifecycle terms Active / Legacy / Deprecated / Retired · ✔ retired model → 404 `not_found_error` · ✔ at least 60 days' notice for public models · ✔ audit usage via Console export · ✔ best practices · ✔ cloud platforms set their own dates · ✗ per-model history entries
- [3] ✔ `anthropic-version` preserves existing inputs and outputs; additive changes allowed · ✔ use latest · ✔ 2026-10-21 changes (sampling params removed, document in assistant message, citations on user text)
- [4] ✔ Opus 5.5 request rules: fixed ID, thinking, effort, tool_choice, sampling, prefill, computer use, 1M window
- [5] ✔ Haiku 5.5 rejects prefill, drops sampling parameters
- [6] ✔ every Claude model ID is a pinned snapshot; retirement "not sooner than" dates

**Still needed**
- ⚠ A single official "what breaks between each generation" page: the Fable 5.2 and Sonnet 5.5 migration guides were not read.
- ⚠ Prompt versioning guidance (part of the exam's configuration management topic): no docs page read yet.
