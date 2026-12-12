# Sources: Models compared (Opus, Sonnet, Haiku, Fable)

Record for [knowledge/12-ai/models-compared.md](../../knowledge/12-ai/models-compared.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Models overview](https://platform.claude.com/docs/en/models/overview) | official | `models/overview.md` (Latest models, All models) |
| 2 | [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) | official | `about-claude/models/choosing-a-model.md` |
| 3 | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) | official | `about-claude/pricing.md` (Haiku 5.5 tiers, lines 30–40, 257) |

**Coverage**
- [1] ✔ four current models, one-line roles, comparative latency (Moderate / Moderate / Fast / Fastest), prices, API IDs, default effort, 1M window and 128K output · ✔ Batch 50% off, cache read 10% of base (5% Opus 5.5 / Sonnet 5.5) · ⊕ retirement "not sooner than" dates · ⊕ Models API `capabilities` · ✗ cloud-platform IDs (SDK/versions note), ✗ Mythos (limited access)
- [2] ✔ criteria: capability, speed, cost, effort · ✔ efficiency-first vs capability-first · ✔ selection matrix · ✔ build evals, compare models · ⊕ combine models (executor/advisor, orchestrator/workers) · ✗ long "effort per model" sentence (effort note)
- [3] ✔ Haiku 5.5 is priced by prompt length (over 100,000 tokens costs more; cache reads and writes count)
- ✗ Claude 4.x and older models: retired/legacy, covered in the versions note

**Still needed**
- ⚠ Quality benchmarks: the docs give descriptions, not scores. Latency is only "comparative" (relative), no numbers.
- ⚠ The full 1M-window pricing rules for Opus/Sonnet (said to be standard pricing; pricing page long-context table not read in full).
