# Fast mode

*Same model, faster output, higher price: fast mode raises output speed by up to 2.5x on a few models, so you pay a premium when response speed matters more than cost (CCDV-F Domain 5).*

**Before this:** [Models compared](models-compared.md) · [Thinking and effort levels](thinking-effort.md)

```mermaid
flowchart LR
    Q{"Need faster output?"} -- no --> STD["Standard speed<br/>base price"]
    Q -- yes --> FAST["speed: fast<br/>about 2x price"]
    FAST -- "429 rate limited" --> RETRY["SDK retries twice, waits retry-after"]
    RETRY -- still limited --> FB["Retry without speed: fast<br/>(cache miss)"]
```

- **One request field turns it on:** `speed: "fast"`.<sup>1</sup>
- **Same model, faster inference.** No change to intelligence or capability; up to 2.5x higher output tokens per second.<sup>1</sup>
- **It speeds up output, not the first token.** The benefit is output tokens per second (OTPS), not time to first token (TTFT), and it shows most with streaming.<sup>1</sup>
- **Only some models:** Fable 5.2, Mythos 5.2 and Opus 5.5; Opus 5 is a research preview (account manager or waitlist).<sup>1</sup> It is not on Sonnet or Haiku, so for them effort or a smaller model is the speed lever.<sup>1,2</sup>
- **Premium price, as a multiplier on the standard rate:** Opus 5.5 $8 in / $40 out per MTok (standard is $4 / $20); Fable 5.2 $16 / $80 (standard $8 / $40).<sup>1</sup> Cache and data-residency multipliers stack on top.<sup>1</sup>
- **Separate rate limit.** Over it you get a 429 with a `retry-after` header; there are response headers for remaining fast-mode input and output tokens, and ramp limits can cause a 429 after a sharp usage jump.<sup>1</sup>
- **Check what you got:** the response `usage.speed` says `"fast"` or `"standard"`.<sup>1</sup>

**Traps and failure modes**
- **Falling back loses the cache.** Requests at different speeds do not share cached prefixes, so a fallback to standard speed is a prompt-cache miss.<sup>1</sup>
- **Not compatible with everything.** Fast mode is not available with the Batch API or with a Priority Tier commitment.<sup>1</sup>
- **Assuming it lowers latency to the first word.** It does not target TTFT.<sup>1</sup>
- **`max_retries=0` also disables other retries.** Setting it to skip 429 retries also stops retries on overloaded and server errors, so handle those yourself.<sup>1</sup>

<details><summary>⊕ Edge case: retries and fallback</summary>

- The SDK retries fast-mode 429s up to two times by default, waiting the `retry-after` delay; because limits replenish continuously, the wait is usually short.<sup>1</sup>
- To fall back instead of waiting, set `max_retries` to 0 on the fast request, catch the rate-limit error and resend without `speed: "fast"`.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) — pricing table and the fallback code · free · ~10 min

**Try it** — predict, then run: a request with 50,000 input and 10,000 output tokens on Opus 5.5. What does fast mode add, ignoring caching?

```python
std  = (4, 20)   # $ per MTok in/out, standard
fast = (8, 40)   # $ per MTok in/out, fast mode
tin, tout = 50_000, 10_000
cost = lambda p: (tin * p[0] + tout * p[1]) / 1e6
print(f"standard ${cost(std):.2f}  fast ${cost(fast):.2f}  extra ${cost(fast)-cost(std):.2f}  ratio {cost(fast)/cost(std):.1f}x")
```

**Quiz**

<details><summary>Q1 — What does fast mode speed up, and what does it not?</summary>

Output tokens per second (up to 2.5x). Not time to first token.<sup>1</sup>
</details>

<details><summary>Q2 — Your fast request gets a 429. Name two ways to handle it.</summary>

Let the SDK retry (twice, honouring `retry-after`), or catch the error and resend without `speed: "fast"`.<sup>1</sup>
</details>

<details><summary>Q3 — Why does falling back to standard speed make the next call more expensive than expected?</summary>

Different speeds don't share cached prefixes, so it is a cache miss.<sup>1</sup>
</details>

<details><summary>Q4 — What does "Try it" print?</summary>

`standard $0.40  fast $0.80  extra $0.40  ratio 2.0x`.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) · official
2. Anthropic — [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) · official

---
← [Thinking and effort levels](thinking-effort.md) · → [Prompt caching](prompt-caching.md)
