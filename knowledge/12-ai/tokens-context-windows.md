# Tokens and context windows

*Claude reads and writes tokens, not characters, and everything in a request plus its reply must fit in one window: the trade-off is more context vs. more cost and worse recall (CCDV-F Domain 5).*

<details><summary>⊕ Prereq: how the model generates text</summary>

- Claude's base models are **pretrained to predict the next word** given the text so far; fine-tuning and RLHF then make them follow instructions.<sup>1</sup>
- So the output is built one token after another, and each new token can only depend on what is already in the window.⚠ not yet sourced (inference from the pretraining entry)
</details>

```mermaid
flowchart LR
    S[System prompt] --> W
    T[Tool definitions] --> W
    M["messages: history, tool results, images, documents"] --> W
    W{{"Context window<br/>200k or 1M tokens"}}
    W --> O["Output, incl. thinking<br/>(max_tokens)"]
    O -. "next turn's input" .-> M
```

- **A token is a piece of text, not a word.** It can be a word, subword, character or byte; how many characters one token covers depends on the model and the language.<sup>1</sup> Earlier models average about 3.5 English characters per token.<sup>1</sup>
- **Newer tokenizer, more tokens.** Claude 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text, so the same prompt costs more and fills more window. Count with the model you will use.<sup>1</sup>
- **The window is working memory, and the reply is inside it.** It covers all the text the model can reference when generating, including the response itself.<sup>2</sup>
- **Everything in the request counts:** system prompt, every message (tool results, images, documents) and your tool definitions. Output counts too, thinking included.<sup>2</sup>
- **Sizes:** Fable, Mythos, Opus 4.6 and later, Sonnet 4.6 and later and Haiku 5.5 have a 1M-token window; other Claude models have 200k. One request to a 1M-window model can generate up to 128k output tokens (`max_tokens`).<sup>2</sup>
- **Bigger is not automatically better.** As tokens grow, accuracy and recall degrade ("context rot"), so choose what goes in, not only how much fits.<sup>2</sup>
- **The previous turn is resent every turn.** Each turn's input is all earlier history plus the new message, and each reply becomes part of the next input.<sup>2</sup>
- **Read usage from the response.** Every response has a `usage` field. With prompt caching, input is split into `input_tokens`, `cache_read_input_tokens` and `cache_creation_input_tokens`, and all three count toward the window.<sup>2</sup>

**Traps and failure modes**
- **Prompt too long:** if the input alone exceeds the window, the API returns a 400 `invalid_request_error` ("prompt is too long") on every model.<sup>2</sup>
- **Cut-off reply:** on Claude 4.5 and newer, input + `max_tokens` over the window is accepted, and generation stops with `stop_reason: "model_context_window_exceeded"` if it hits the limit. Earlier models return a validation error instead.<sup>2</sup>
- **Caching does not shrink the window.** Cached prefixes still occupy it; caching only changes what you pay.<sup>2</sup>
- **Many images or PDF pages:** up to 600 per request on 1M-window models (100 on 200k), and you can hit request size limits before the token limit.<sup>2</sup>

<details><summary>⊕ Edge case: thinking blocks in later turns</summary>

- Thinking tokens are part of `max_tokens`, billed as output, and count toward rate limits.<sup>2</sup>
- Opus 4.5+ , Sonnet 4.6+, Haiku 5.5, Fable and Mythos keep earlier thinking blocks in the window by default; older Opus/Sonnet and Haiku up to 4.5 strip them automatically.<sup>2</sup>
- Kept thinking blocks are billed as input on later turns.<sup>2</sup>
</details>

<details><summary>⊕ Edge case: context awareness</summary>

- Only Claude Sonnet 4.5 and Haiku 4.5 track their remaining window: the API injects a token budget and usage updates. No other model gets them; use task budgets (beta) for an explicit budget.<sup>2</sup>
</details>

<details><summary>⊕ Optimisation: keep long conversations inside the window</summary>

- **Server-side compaction** summarises earlier turns on the server so a conversation can continue past the limit (beta, Claude 4.6 and later).<sup>2</sup>
- **Context editing** clears old tool results or thinking blocks.<sup>2</sup>
- Estimate before sending with the **token counting API**.<sup>2</sup>
</details>

**See it, go deeper**
- 🧪 [Tiktokenizer](https://tiktokenizer.vercel.app/) — paste text and see where token boundaries fall; it shows OpenAI-style tokenizers, so Claude's counts will differ · free · ~5 min · ⚠ demo page not opened yet; repo and MIT licence checked
- 🧪 [LLM Visualization](https://bbycroft.net/llm) — a 3D walk through a small GPT, from tokens to next-token prediction · free · ~15 min · ⚠ demo page not opened yet; MIT licence checked
- 📘 [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) — the diagrams of turns filling the window · free · ~10 min
- 📘 [Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — why long contexts degrade (linked from the docs, not read yet ⚠ unverified) · free · ~15 min

**Think it through** — a request has 120,000 `input_tokens`, 300,000 `cache_read_input_tokens` and 50,000 `cache_creation_input_tokens`, with `max_tokens` at 8,000, on a 1M-token window. How much of the window is left after the input, and does the request fit?

**Quiz**

<details><summary>Q1 — Name four things in a request that count toward the context window.</summary>

Any four of: system prompt, messages, tool results, images/documents, tool definitions, the output, thinking.<sup>2</sup>
</details>

<details><summary>Q2 — Your prompt is 50 tokens over the window. What does the API do? What if it is only input + max_tokens that is over?</summary>

Input alone over: 400 `invalid_request_error`. Input + `max_tokens` over: accepted on Claude 4.5+, and generation may stop with `model_context_window_exceeded`.<sup>2</sup>
</details>

<details><summary>Q3 — Does a cache hit make a 300k-token prefix take less room in the window?</summary>

No. Cached prefixes still count; only the price changes.<sup>2</sup>
</details>

<details><summary>Q4 — In the "Think it through" scenario, how much window is left and does it fit?</summary>

Input uses 470,000 tokens (all three counts add up), so 530,000 are left. Adding the 8,000 `max_tokens` still fits.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Glossary](https://platform.claude.com/docs/en/about-claude/glossary) · official
2. Anthropic — [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) · official

---
→ [Next-token prediction, transformers and attention](next-token-prediction.md)
