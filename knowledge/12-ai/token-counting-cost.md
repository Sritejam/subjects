# Token counting and cost modelling

*Count tokens before you send, read `usage` after, and price a request as input + cache + output tokens: a few numbers let you predict the bill and choose between model, effort, caching and batch (CCDV-F Domain 5, "token usage tracking, cost modelling").*

**Before this:** [Tokens and context windows](tokens-context-windows.md) · [Models compared](models-compared.md) · [Prompt caching](prompt-caching.md)

```mermaid
flowchart LR
    P[Planned request] --> C["count_tokens<br/>(free estimate)"]
    C --> D{"Fits window? Cost OK?"}
    D --> SEND[Send request]
    SEND --> U["response.usage<br/>input / cache read / cache write / output"]
    U --> COST["cost = tokens x price<br/>per MTok, per category"]
    COST --> ORG["Org totals: Usage and Cost API"]
```

- **Count before you send.** The token counting endpoint takes the same inputs as creating a message (system, tools, images, PDFs) and returns the total input tokens. Use it to manage rate limits and costs, route between models and tune prompt length.<sup>1</sup>
- **Counting is free** but has its own requests-per-minute limit (Start 5,000, Build 10,000, Scale 20,000), separate from message creation.<sup>1</sup>
- **It is an estimate without caching.** Counting ignores caching logic even if you add `cache_control`.<sup>1</sup>
- **Count with the target model.** Claude 4.7 and later models use a tokenizer that yields about 30% more tokens for the same text, so recount instead of reusing old counts for cost or window-fit estimates.<sup>1</sup>
- **Read `usage` on every response.** It reports `input_tokens`, `cache_read_input_tokens`, `cache_creation_input_tokens` and the output tokens; thinking is billed as output.<sup>4,5</sup>
- **Cost is a sum over categories,** each priced per million tokens: base input, 5-minute cache write (1.25x), 1-hour write (2x), cache read (about 0.1x) and output.<sup>4</sup>
- **Batch API is 50% off** both input and output; discounts stack with caching.<sup>2</sup>
- **Long context is standard price** on 1M-window models, e.g. a 900k request costs the same per token as a 9k one, except Haiku 5.5, which is priced by prompt length (over 100,000 tokens costs more, cache tokens included).<sup>2</sup>
- **Cost-cutting order:** pick the model and effort by comparing cost per completed task, then add prompt caching, then use Batch for non-urgent work, and keep monitoring usage.<sup>2</sup>
- **Org-wide view:** the Usage and Cost Analytics API (beta) reports tokens, requests and USD cost grouped by model, workspace or API key.<sup>3</sup>

**Traps and failure modes**
- **Old token counts.** A budget measured on an older model underestimates cost and window use on 4.7+ models by about 30%.<sup>1</sup>
- **Counting is not billing.** The count excludes caching effects and cannot predict output or thinking tokens, which you only learn from `usage`. ⚠ output-token unpredictability is inferred, not stated
- **Some inputs can't be counted.** Server tools (web search, code execution…), the MCP connector and `url`/`file` image or document sources return `invalid_request_error` in counting although the Messages API accepts them.<sup>1</sup>
- **Cost per token, not per task.** Compare cost per completed task, not just the price list.<sup>2</sup>

**See it, go deeper**
- 📘 [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) — requests for tools, images, PDFs · free · ~10 min
- 📘 [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) — per-model, batch, cache and fast-mode tables · free · ~10 min

**Try it** — predict, then run: price one Sonnet 5.5 response with this `usage`, using $2 in, $2.50 cache write, $0.10 cache read, $10 out per MTok. Then price the same tokens through Batch (50% off).

```python
usage = {"input_tokens": 500, "cache_creation_input_tokens": 0, "cache_read_input_tokens": 40_000, "output_tokens": 1_500}
p = {"input_tokens": 2.0, "cache_creation_input_tokens": 2.5, "cache_read_input_tokens": 0.10, "output_tokens": 10.0}   # $ per MTok
cost = sum(usage[k] * p[k] for k in usage) / 1e6
print(f"standard ${cost:.4f}   batch ${cost/2:.4f}   total input tokens {sum(v for k, v in usage.items() if k != 'output_tokens')}")
```

**Quiz**

<details><summary>Q1 — Does a token-count call tell you what a cached request will cost?</summary>

No. Counting gives an estimate without caching logic; read the response `usage` for real cache reads and writes.<sup>1,4</sup>
</details>

<details><summary>Q2 — You move a prompt from an older model to Opus 5.5. What must you redo?</summary>

Recount it with the new model ID; the newer tokenizer gives about 30% more tokens.<sup>1</sup>
</details>

<details><summary>Q3 — Which two features give a discount you can stack?</summary>

Prompt caching and the Batch API (50% off).<sup>2</sup>
</details>

<details><summary>Q4 — What does "Try it" print?</summary>

`standard $0.0200   batch $0.0100   total input tokens 40500` (0.001 + 0.004 + 0.015 = $0.02).
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) · official
2. Anthropic — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) · official
3. Anthropic — [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api) · official
4. Anthropic — [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · official
5. Anthropic — [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) · official

---
← [Prompt caching](prompt-caching.md) · → [Model versions and pinning](model-versions-pinning.md)
