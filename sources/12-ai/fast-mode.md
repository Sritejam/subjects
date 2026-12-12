# Sources: Fast mode

Record for [knowledge/12-ai/fast-mode.md](../../knowledge/12-ai/fast-mode.md). Not printed in the book.

**Read on 2026-12-12** (live docs page as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) | official | `build-with-claude/fast-mode.md` (intro, How fast mode works, Rate limits, Checking which speed, Retries and fallbacks, Considerations, Pricing, Availability) |
| 2 | [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) | official | `about-claude/models/choosing-a-model.md` (Speed criterion) |

**Coverage**
- [1] ✔ `speed: "fast"`, up to 2.5x output tokens/second, same model and intelligence · ✔ gain is OTPS not TTFT · ✔ best seen with streaming · ✔ supported models (Fable 5.2, Mythos 5.2, Opus 5.5; Opus 5 research preview) · ✔ premium price table · ✔ separate rate limit, 429 + `retry-after` · ✔ `usage.speed` · ✔ SDK retries 429 twice, fall back by retrying without `speed` · ✔ not with Batch API or Priority Tier · ⊕ rate-limit headers, ramp limits · ⊕ cache miss on fallback, pricing stacks with caching/data residency · ✗ Foundry deployment detail, per-language code samples, beta headers (SDK note)
- [2] ✔ fast mode in the "speed" criterion

**Still needed**
- ⚠ Which models need a beta header (Required beta headers section not read).
- ⚠ Whether fast mode works with every tool and feature.
