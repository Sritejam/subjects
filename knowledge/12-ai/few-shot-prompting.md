# Zero-, one- and few-shot prompting

*Show Claude what you want instead of only describing it: a few good examples steer format, tone and structure better than instructions alone, at the price of extra input tokens on every request (CCDV-F Domain 5).*

**Before this:** [Tokens and context windows](tokens-context-windows.md) · [Prompt caching](prompt-caching.md)

```mermaid
flowchart LR
    Z["Zero-shot<br/>instructions only"] --> O["One-shot<br/>one example"] --> F["Few-shot / multishot<br/>3-5 examples"]
    F -. "more tokens each request" .-> C[Cost and window]
    F -. "cache the static examples" .-> K[Prompt caching]
```

- **Zero-, one-, few-shot = how many examples you put in the prompt:** none, one, a few. ⚠ not yet sourced: the docs read only name "few-shot or multishot" prompting.
- **Examples are one of the most reliable steering tools.** A few well-crafted examples (few-shot, also called multishot) improve accuracy and consistency, and steer output format, tone and structure.<sup>1</sup>
- **Start with clear, direct instructions** (the zero-shot baseline). Be specific about output format and constraints; show the prompt to a colleague with no context, and if they would be confused, Claude will be too.<sup>1</sup>
- **Good examples are relevant, diverse and structured.** Mirror the real use case, cover edge cases so Claude doesn't copy an unintended pattern, and wrap them in `<example>` tags (many in `<examples>`) so they are not confused with instructions.<sup>1</sup>
- **Use 3–5 examples.** You can ask Claude to judge your examples for relevance and diversity or to generate more from your starting set.<sup>1</sup>
- **They work with thinking.** Worked examples shape how Claude approaches similar problems in its thinking; present each as problem, method and expected answer.<sup>1</sup>
- **They cost tokens every time.** Examples are part of the input, count toward the context window and are billed on each request;<sup>3</sup> prompts "with many examples" are a case the caching docs name as a good fit.<sup>2</sup>

**Traps and failure modes**
- **Samey examples.** If all examples share an accidental trait (length, order, wording), Claude can pick it up as a rule; vary them.<sup>1</sup>
- **Examples mixed with instructions.** Unmarked examples can be read as instructions; use the tags.<sup>1</sup>
- **Cache-breaking examples.** If the examples change per request, the cached prefix changes too; keep them fixed and put them before the varying part. See [Prompt caching](prompt-caching.md).<sup>2</sup>
- **Overfitting a new model.** Prompt tricks tuned on one model should be tested on your own evals before you rely on them elsewhere.<sup>1</sup>

<details><summary>⊕ Optimisation: when thinking is off</summary>

- Ask Claude to think through the problem before answering and put the final answer in `<answer>` tags so you can extract it; some models decline to write reasoning in the reply, so rely on thinking there.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — the "Use examples effectively" section · free · ~10 min

**Try it** — predict, then run: build a few-shot prompt from tagged examples and count how many examples fit the 3–5 guidance. Then reason about caching: which part would you put the cache breakpoint after?

```python
examples = [("great battery", "positive"), ("screen cracked in a week", "negative"), ("it is a phone", "neutral")]
shots = "\n".join(f"<example>\n<input>{i}</input>\n<output>{o}</output>\n</example>" for i, o in examples)
prompt = f"Classify the review as positive, negative or neutral.\n<examples>\n{shots}\n</examples>\n<input>arrived late but works fine</input>"
print(prompt)
print("examples:", len(examples), "-> within 3-5:", 3 <= len(examples) <= 5)
```

**Quiz**

<details><summary>Q1 — Why wrap examples in `<example>` tags?</summary>

So Claude can tell examples from instructions.<sup>1</sup>
</details>

<details><summary>Q2 — Your few-shot prompt has 40 near-identical examples. What do the docs suggest?</summary>

Use about 3–5 relevant and diverse examples (and cache the static prompt prefix).<sup>1,2</sup>
</details>

<details><summary>Q3 — Where do the cache breakpoint and the new user input go relative to the examples?</summary>

Breakpoint after the static instructions and examples; the new input after it, so the prefix stays identical.<sup>2</sup>
</details>

<details><summary>Q4 — What does "Try it" print last?</summary>

`examples: 3 -> within 3-5: True`.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) · official
2. Anthropic — [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · official
3. Anthropic — [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) · official

---
← [SDKs and streaming](sdks-streaming.md)
