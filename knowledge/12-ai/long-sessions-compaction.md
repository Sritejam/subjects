# Long sessions: compaction and context editing

*A long chat or agent run fills the window with old turns and stale tool output, and answer quality drops as it grows. Two tools keep it small: compaction summarises, context editing deletes by rule. The price is detail you can no longer recall (CCDV-F Domain 6).*

**Before this:** [Tokens and context windows](tokens-context-windows.md) · [Prompt caching](prompt-caching.md)

```mermaid
flowchart LR
    L["Long conversation<br/>grows each turn"] --> C{"Too big or<br/>too noisy?"}
    C -->|"summarise old turns"| K["Compaction<br/>summary block"]
    C -->|"drop old tool results"| E["Context editing<br/>clear by rule"]
    K --> S["Smaller, focused context"]
    E --> S
```

- **Bigger is not better.** Compaction exists both to stay inside the window and to keep active context small, because response quality degrades as a conversation grows.<sup>1</sup>
- **Compaction swaps old turns for a summary.** Claude writes the summary on the server, so you need no summarisation code of your own.<sup>1</sup>
- **Three ways to compact.** On demand (you send a request when you decide), at a token threshold (the API compacts when input reaches a trigger you set), or your own summariser. The docs say to use on-demand wherever it is available; both built-in kinds are in beta.<sup>1</sup>
- **Context editing clears by rule instead.** It selectively removes content from history. Compaction is the primary strategy; use editing when you need finer control over what goes.<sup>2</sup>
- **Two things it can clear.** Old tool results (file contents, search results already processed) and old thinking blocks. By default only results go; you may also clear the tool calls themselves.<sup>2</sup>
- **Server-side, your history stays whole.** Edits happen before the prompt reaches Claude, so your app keeps the full history and need not sync.<sup>2</sup>
- **Good fits for compaction:** long agent tasks over many files, research that piles up information, multistep work with measurable progress, tasks whose output lands in files. **Poor fits:** needing exact recall of early details, heavy server-side tool use, exact state across many variables.<sup>2</sup>

**Traps and failure modes**
- **Summaries lose detail.** If a later turn needs an exact early fact, the summary may have dropped it; use a custom summary prompt, keep recent turns word for word, or store the fact outside the chat.<sup>1</sup>
- **Clearing breaks the cache.** Clearing tool results invalidates cached prompt prefixes, so each clear costs a cache write. Clear enough tokens at a time to be worth it.<sup>2</sup>
- **Dropping something Claude still needs.** Cleared results are replaced by placeholder text. Protect important tools from clearing.<sup>2</sup>

<details><summary>⊕ Optimisation: context editing knobs</summary>

- `trigger` sets when clearing starts (default 100,000 input tokens), `keep` how many recent tool uses stay (default 3), `clear_at_least` the minimum cleared per run (the clear is skipped if it cannot reach it, protecting the cache), `exclude_tools` tools never cleared, `clear_tool_inputs` whether the calls go too (default no).<sup>2</sup>
- Keeping thinking blocks preserves the cache; clearing them invalidates it at that point. Choose by whether cache hits or window room matters more.<sup>2</sup>
</details>

<details><summary>⊕ Edge case: compaction variants</summary>

- On-demand compaction can keep the last few turns verbatim, run in the background while work continues, and use your own summary prompt; threshold compaction runs inside the request that reaches the trigger and cannot run in the background.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Compaction overview](https://platform.claude.com/docs/en/build-with-claude/compaction) — read the "Choose how to compact" table · free · ~10 min
- 📘 [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) — tool result clearing section · free · ~10 min

**Think it through** — a coding agent reads 200 files over a long session and its answers start to wander. Would you compact, clear old tool results, or both? What do you check before clearing, given your prompt cache?

**Quiz**

<details><summary>Q1 — Why compact even when the window is not full?</summary>

Response quality degrades as a conversation grows, so smaller active context helps.<sup>1</sup>
</details>

<details><summary>Q2 — Which compaction kind does the API trigger by itself?</summary>

Compaction at a token threshold: it runs when input tokens reach the trigger you set.<sup>1</sup>
</details>

<details><summary>Q3 — What happens to your cache when tool results are cleared?</summary>

Cached prefixes are invalidated and you pay a cache write, so clear enough at once (`clear_at_least`).<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Both can fit: clear old file reads (already processed) with a minimum so the cache break pays off, and compact if the whole history is bloated. Exclude any tool whose output must stay.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Compaction overview](https://platform.claude.com/docs/en/build-with-claude/compaction) · official
2. Anthropic — [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) · official

---
← [Revising prompts and per-model differences](revising-prompts-models.md) · → [Reducing hallucinations and keeping output consistent](reducing-hallucinations.md)
