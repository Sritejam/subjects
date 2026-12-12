# Sources: Prompt caching and cache breakpoints

Record for [knowledge/12-ai/prompt-caching.md](../../knowledge/12-ai/prompt-caching.md). Not printed in the book.

**Read on 2026-12-12** (live docs page as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | official | `build-with-claude/prompt-caching.md` (How it works, Pricing, Automatic caching intro, Explicit cache breakpoints, Cache limitations, What can / cannot be cached, What invalidates, Tracking cache performance) |

**Coverage**
- [1] ✔ prefix order `tools` → `system` → `messages`, cached up to the breakpoint · ✔ 5-minute default lifetime, refreshed free on use, measured from request start · ✔ 1-hour option at extra cost · ✔ price multipliers (write 1.25x / 2x, read 0.1x, per-model exceptions) · ✔ automatic caching = one top-level `cache_control` · ✔ explicit breakpoints, up to 4, writes only at breakpoints, 20-block lookback · ✔ breakpoint on changing content is a mistake · ✔ minimum cacheable length per model · ✔ usage fields and total-input formula · ✔ what invalidates (table rows: tools, speed, tool_choice, images, thinking/effort) · ⊕ concurrent requests, thinking blocks · ⊕ what cannot be cached · ⊕ add system messages mid-conversation without invalidation · ✗ 1-hour TTL details, pre-warming, mixing TTLs, language examples, FAQ, data retention (not read ⚠)

**Still needed**
- ⚠ 1-hour cache duration: when to use it, how to mix TTLs (section not read).
- ⚠ Pre-warming the cache, FAQ and data-retention rules.
- ⚠ Cache sharing rules across organisations/workspaces (Cache storage and sharing section not read).
