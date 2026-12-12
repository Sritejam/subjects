# Sources: Sampling and non-determinism

Record for [knowledge/12-ai/sampling-determinism.md](../../knowledge/12-ai/sampling-determinism.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown, `https://platform.claude.com/docs/en/<path>.md`; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Glossary: Temperature](https://platform.claude.com/docs/en/about-claude/glossary) | official | `about-claude/glossary.md` |
| 2 | [Thinking: Limits and feature compatibility, Sampling parameters](https://platform.claude.com/docs/en/build-with-claude/thinking) | official | `build-with-claude/thinking.md` (section "Sampling parameters") |
| 3 | [API migration 2026-10-21: Sampling parameters are removed](https://platform.claude.com/docs/en/api/migration-2026-10-21) | official | `api/migration-2026-10-21.md` |
| 4 | [Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) | official | `models/opus-5-5/migration-guide.md` (lines on sampling parameters) |
| 5 | [Claude Haiku 5.5 migration guide: Remove sampling parameters](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide) | official | `models/haiku-5-5/migration-guide.md` |

**Coverage**
- [1] ✔ temperature = randomness of predictions; low = conservative, high = varied · ✔ non-determinism even at temperature 0, first-party and third-party clouds
- [2] ✔ list of models that reject non-default sampling values · ✔ `top_p` default 0.99 on them, `top_p: 1` and temperature+top_p both rejected · ⊕ older models: restriction only while thinking is on (temperature/top_k incompatible, top_p 0.95–1 allowed)
- [3] ✔ API version 2026-10-21: any of the three at any value → 400 on every model
- [4] ✔ "prompting is the recommended way"; temperature 0 never guaranteed identical outputs
- [5] ✔ Haiku 5.5 same rule · ✗ prefill content (belongs to the versions note)
- ✗ top-p / top-k definitions: no page read defines them ⚠

**Still needed**
- ⚠ What `top_p` and `top_k` do, and the default `temperature` value: the Messages API reference page was not read.
- ⚠ Why outputs differ at temperature 0 (the docs only say they do).
