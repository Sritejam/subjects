# Sources: Token counting and cost modelling

Record for [knowledge/12-ai/token-counting-cost.md](../../knowledge/12-ai/token-counting-cost.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) | official | `build-with-claude/token-counting.md` (intro, How to count, Supported models, Fable/Mythos section, Pricing and rate limits, FAQ) |
| 2 | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) | official | `about-claude/pricing.md` (Batch processing, Long context pricing, Cost optimization strategies, FAQ) |
| 3 | [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api) | official | `manage-claude/usage-cost-analytics-api.md` (intro, endpoints) |
| 4 | [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | official | see [prompt-caching.md source record](prompt-caching.md) (usage fields, multipliers) |
| 5 | [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) | official | see [tokens-context-windows.md source record](tokens-context-windows.md) (`usage` field) |

**Coverage**
- [1] ✔ what counting is for (rate limits and costs, routing, prompt length) · ✔ same inputs as message creation · ✔ free, separate RPM limits (5,000 / 10,000 / 20,000 by tier) · ✔ recount per model, ~30% more tokens on 4.7+ · ✔ no caching logic in counting · ⊕ inputs that return `invalid_request_error` (server tools, MCP connector, URL/file sources) · ✗ language samples, tools/images/PDF/thinking sections (not read in detail ⚠)
- [2] ✔ batch 50% off input and output · ✔ full 1M window at standard price except Haiku 5.5 · ✔ discounts stack · ✔ cost strategy order (model/effort, caching, batch, monitor) · ✗ tool-use pricing, managed agents pricing, cloud-platform pricing (not read)
- [3] ✔ org-level usage and cost endpoints, group by model/workspace/key · ⊕ beta header, admin keys · ✗ query parameters
- [4][5] ✔ per-response `usage` fields and cache multipliers

**Still needed**
- ⚠ Exact token-count differences by content type (the docs say "depends on content").
- ⚠ Tool-use token overheads (tool definitions add tokens; a tool-use system prompt overhead exists): Tool use pricing section not read.
