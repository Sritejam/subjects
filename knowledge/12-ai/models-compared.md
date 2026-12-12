# Models compared: Haiku, Sonnet, Opus, Fable

*Pick the cheapest, fastest model that passes your evals, then spend effort or a bigger model only where it fails: capability costs money and latency (CCDV-F Domain 5, "quality, latency, cost").*

**Before this:** [Tokens and context windows](tokens-context-windows.md)

```mermaid
flowchart LR
    H["Haiku 5.5<br/>lowest latency and price"] --> S["Sonnet 5.5<br/>speed + capability"]
    S --> O["Opus 5.5<br/>long agentic coding, knowledge work"]
    O --> F["Fable 5.2<br/>most capable, open to all"]
```
_Left to right: more capability, higher price._

| | Haiku 5.5 | Sonnet 5.5 | Opus 5.5 | Fable 5.2 |
|---|---|---|---|---|
| Built for<sup>1</sup> | high-volume, latency-sensitive: classification, extraction, routing | best combination of speed and intelligence | long-running agentic coding and knowledge work | demanding reasoning, long-horizon agentic work |
| Latency<sup>1</sup> | Fastest | Fast | Moderate | Moderate |
| $ per million tokens, in / out<sup>1</sup> | from 0.10 / 0.50 | 2 / 10 | 4 / 20 | 8 / 40 |
| Default effort<sup>1</sup> | `medium` | `high` | `medium` | `high` |
| API ID<sup>1</sup> | `claude-haiku-5-5` | `claude-sonnet-5-5` | `claude-opus-5-5` | `claude-fable-5-2` |

- **All four share the same window and output cap.** 1M-token context and 128K max output.<sup>1</sup>
- **Judge on four things:** capabilities, speed, cost and effort.<sup>2</sup> Latency in the table is relative to this lineup only; real latency depends on prompt length, output length and thinking effort.<sup>1</sup>
- **Efficiency-first:** start on Haiku 5.5, test, and move up only for a specific capability gap. It suits prototyping, tight latency, cost-sensitive and high-volume simple work.<sup>2</sup>
- **Capability-first:** start on Opus 5.5, tune prompts for it, then lower effort or downgrade later. If evals at `xhigh` or `max` still fall short, move to Fable 5.2.<sup>2</sup>
- **Tune effort before switching models.** Effort trades intelligence for latency and cost inside one model and is often the better lever.<sup>2</sup>
- **Decide with your own evals.** Build benchmark tests for your use case, run your real prompts and data, and compare accuracy, quality and edge cases, then weigh the cost.<sup>2</sup>
- **Most workloads start with Opus 5.5**, per the docs' own matrix.<sup>2</sup>
- **Discounts shift the maths.** Batch API requests are 50% off, and cache reads cost 10% of the base input price (5% on Opus 5.5 and Sonnet 5.5).<sup>1</sup>

**Traps and failure modes**
- **Haiku 5.5 long prompts cost more.** Over 100,000 prompt tokens the price steps up (e.g. $0.50 input vs $0.10), and cache reads and writes count toward that length.<sup>3</sup>
- **"Cheapest per token" is not "cheapest per task".** A smaller model that needs retries or more effort can cost more; check with evals, not price lists alone. ⚠ not yet sourced (reasoning, not a docs claim)
- **Hard-coded old IDs.** Opus 4.1, Opus 4, Sonnet 4.5 and Sonnet 4 are listed as retired (still served on some other cloud platforms), and Opus 4.1 and Opus 4 were priced at $15 / $75 per million tokens against $4 / $20 for Opus 5.5.<sup>1</sup>

<details><summary>⊕ Optimisation: combine models</summary>

- Pair a low-cost model with a frontier one so most tokens bill at the lower rate: an **executor** that escalates hard decisions to an **advisor**, or an **orchestrator** that hands bulk work to cheaper **workers**.<sup>2</sup>
</details>

<details><summary>⊕ Edge case: Mythos and retirement dates</summary>

- Claude Mythos 5.2 has Fable 5.2's capabilities but only for organisations verified through Anthropic's programs.<sup>2</sup>
- Listed retirement for the four current models is "not sooner than" Sep–Nov 2027.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Models overview](https://platform.claude.com/docs/en/models/overview) — the live comparison table · free · ~5 min
- 📘 [Optimizing for cost and intelligence](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence) — executor/advisor and orchestrator patterns (not read in full ⚠) · free · ~20 min

**Try it** — predict, then run: one request with 20,000 input and 2,000 output tokens. Which model is cheapest, and how many times dearer is Fable 5.2 than Haiku 5.5?

```python
price = {"haiku-5-5": (0.10, 0.50), "sonnet-5-5": (2, 10), "opus-5-5": (4, 20), "fable-5-2": (8, 40)}  # $ per MTok in / out
tin, tout = 20_000, 2_000
cost = {m: (tin * i + tout * o) / 1_000_000 for m, (i, o) in price.items()}
for m, c in cost.items(): print(f"{m:11s} ${c:.4f}")
print("fable / haiku =", round(cost["fable-5-2"] / cost["haiku-5-5"], 1))
```

**Quiz**

<details><summary>Q1 — A classifier handles millions of short requests a day with tight latency. Which model do the docs point to first?</summary>

Haiku 5.5: lowest latency and price, built for high-volume, latency-sensitive tasks such as classification.<sup>1,2</sup>
</details>

<details><summary>Q2 — Your Opus 5.5 answers are good but too slow and dear. What do you try before switching models?</summary>

Lower the effort level (and optimise the prompt); effort is often a better lever than switching.<sup>2</sup>
</details>

<details><summary>Q3 — Which two discounts can lower input cost without changing the model?</summary>

Batch API (50% off) and prompt cache reads (10% of base input price; 5% on Opus 5.5 and Sonnet 5.5).<sup>1</sup>
</details>

<details><summary>Q4 — What do the "Try it" numbers show?</summary>

Haiku $0.0030, Sonnet $0.0600, Opus $0.1200, Fable $0.2400; Fable / Haiku = 80.0.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Models overview](https://platform.claude.com/docs/en/models/overview) · official
2. Anthropic — [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) · official
3. Anthropic — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) · official

---
← [Sampling and non-determinism](sampling-determinism.md) · → [Thinking and effort](thinking-effort.md)
