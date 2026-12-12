# Prompt caching and cache breakpoints

*Reuse an unchanged prompt prefix so repeat requests read it at a fraction of the price: you pay a small premium once to write it, and a prefix that changes even slightly gets no benefit (CCDV-F Domain 5).*

**Before this:** [Tokens and context windows](tokens-context-windows.md) · [Models compared](models-compared.md)

```mermaid
flowchart LR
    subgraph prefix["Cached prefix, in this order"]
      direction LR
      T[tools] --> SY[system] --> M["messages (static part)"]
    end
    M --> BP(["cache_control<br/>breakpoint"])
    BP --> V["Varying suffix:<br/>timestamp, new user message"]
```

- **A cache holds a prefix.** The system checks whether the prompt up to a breakpoint was cached by a recent request; if so it reuses it, otherwise it processes the whole prompt and caches the prefix once the response starts.<sup>1</sup>
- **The prefix order is `tools`, `system`, then `messages`,** up to and including the block marked with `cache_control`.<sup>1</sup>
- **Default lifetime is 5 minutes,** refreshed at no extra cost each time the entry is used. It is measured from the start of the request, not the end of the response. A 1-hour lifetime costs more.<sup>1</sup>
- **Price: write a bit more, read much less.** A 5-minute write costs 1.25x the base input price, a 1-hour write 2x, and a read 0.1x (0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2).<sup>1</sup> For Sonnet 5.5 that is $2 base, $2.50 write, $0.10 read per MTok.<sup>1</sup>
- **Automatic caching:** put one `cache_control` field at the top level of the request and the system places the breakpoint on the last cacheable block.<sup>1</sup>
- **Explicit breakpoints:** put `cache_control` on a block to mark the end of the reusable part; up to 4 breakpoints. Writes happen only at breakpoints, and a read looks back up to 20 blocks for an entry an earlier request wrote.<sup>1</sup>
- **Put `cache_control` on the last block that is identical across requests.** Static content goes first; the varying part goes after the breakpoint.<sup>1</sup>
- **Breakpoints cost nothing by themselves.** You pay for writes, reads and uncached input, not for the markers.<sup>1</sup>
- **Minimum length:** prompts shorter than the model's minimum are processed uncached with no error: 512 tokens on Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable/Mythos; 1,024 on Sonnet 5 and Opus 4.8; 4,096 on Haiku 4.5.<sup>1</sup>
- **Measure with `usage`:** `cache_creation_input_tokens` (written), `cache_read_input_tokens` (read) and `input_tokens` (only the tokens after the last breakpoint). Total input = the three added together.<sup>1</sup>

**Traps and failure modes**
- **Breakpoint on changing content.** A timestamp inside the marked block changes the hash every request: you pay a write each time and never get a read. Move the breakpoint to the last unchanged block; automatic caching has the same problem when the last block varies.<sup>1</sup>
- **Silent no-cache.** Below the minimum length nothing is cached and nothing errors; if both creation and read fields are 0, the prompt was not cached.<sup>1</sup>
- **Edits upstream invalidate downstream.** Changing tool definitions invalidates everything; changing `system` invalidates system and messages; toggling web search or citations, switching `speed`, or changing thinking or effort settings also breaks the message cache.<sup>1</sup>
- **Parallel requests miss.** An entry exists only after the first response starts; wait for it before sending the rest.<sup>1</sup>
- **Growing conversations.** If a breakpoint ends up 20 or more blocks past the last write, the lookback misses; add a second breakpoint earlier.<sup>1</sup>
- **Caching does not free window space,** it only changes the price.<sup>1</sup> See [Tokens and context windows](tokens-context-windows.md).

<details><summary>⊕ Edge case: what can't be cached</summary>

- Thinking blocks can't carry `cache_control`, but earlier ones are cached with other content and count as input when read.<sup>1</sup>
- Sub-content like citations can't be cached directly (cache the top-level document); empty text blocks can't be cached.<sup>1</sup>
- Tools, system, text, images, documents, tool use and tool results can be cached.<sup>1</sup>
</details>

<details><summary>⊕ Optimisation: add instructions without breaking the cache</summary>

- On Fable, Mythos, Opus 5.5 and 5, Opus 4.8, Sonnet 5.5 and Haiku 5.5 you can append a `{"role": "system"}` message mid-conversation instead of editing the top-level `system`, keeping system and message caches valid.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) — the lookback examples and the invalidation table · free · ~25 min

**Try it** — predict, then run: a 10,000-token static prefix on Sonnet 5.5 is sent n times within 5 minutes. After how many requests does caching start to win?

```python
base, write, read = 2.0, 2.5, 0.10          # $ per MTok, Sonnet 5.5, 5-minute cache
tokens = 10_000
def no_cache(n): return n * tokens * base / 1e6
def cached(n):   return (tokens * write + (n - 1) * tokens * read) / 1e6
for n in range(1, 5): print(n, f"no cache ${no_cache(n):.4f}", f"cached ${cached(n):.4f}", "cache wins" if cached(n) < no_cache(n) else "no gain")
u = {"input_tokens": 50, "cache_read_input_tokens": 100_000, "cache_creation_input_tokens": 0}
print("total input tokens:", sum(u.values()))
```

**Quiz**

<details><summary>Q1 — A request marks a block that ends with the current time and the user message. Why do you never get cache reads?</summary>

The hash covers everything up to the breakpoint, so the changing block makes it differ each time. Move `cache_control` to the end of the static part.<sup>1</sup>
</details>

<details><summary>Q2 — Your cached prompt is 400 tokens on Haiku 5.5 and `usage` shows 0 creation and 0 read. Why?</summary>

It is under the 512-token minimum, so it was processed without caching (no error).<sup>1</sup>
</details>

<details><summary>Q3 — `usage` shows input_tokens 50, cache_read 100,000, cache_creation 0. How many input tokens were processed?</summary>

100,050, the sum of the three.<sup>1</sup>
</details>

<details><summary>Q4 — What does "Try it" show?</summary>

n=1: no cache $0.0200, cached $0.0250, no gain. n=2 onward: cached wins (n=2: $0.0400 vs $0.0260). Total input tokens: 100050.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · official

---
← [Fast mode](fast-mode.md) · → [Token counting and cost](token-counting-cost.md)
