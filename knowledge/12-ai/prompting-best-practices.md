# Prompting best practices

*A prompt is a brief for a smart new colleague with no context: say what you want, why, in what shape, and keep the parts apart. The trade-off is effort now against rework later (CCDV-F Domain 6).*

**Before this:** [Tokens and context windows](tokens-context-windows.md) · [Zero-, one- and few-shot prompting](few-shot-prompting.md)

```mermaid
flowchart TB
    S["System prompt<br/>role"] --> D["Long documents<br/>in tags, at the top"]
    D --> E["Examples<br/>in tags"]
    E --> I["Instructions<br/>clear, with the why"]
    I --> Q["Query at the end"]
```

- **Be clear and direct.** Claude responds well to explicit instructions. If you want more than the bare task, ask for it; it will not guess from a vague prompt.<sup>1</sup>
- **Colleague test.** Give the prompt to someone with little context. If they would be confused, Claude will be too.<sup>1</sup>
- **Numbered steps when order matters.** Use a list when the sequence or completeness of steps matters, and name the output format and constraints.<sup>1</sup>
- **Give the reason, not only the rule.** "Never use ellipses" works worse than "this is read aloud by a text-to-speech engine, which cannot pronounce ellipses". Claude generalises from the explanation.<sup>1</sup>
- **Separate the parts with XML tags.** Wrap instructions, context, examples and inputs each in its own consistently named tag so they are not confused; nest tags for hierarchy, such as documents inside a documents tag.<sup>1</sup>
- **Set a role in the system prompt.** Even one sentence focuses behaviour and tone.<sup>1</sup>
- **Long data first, question last.** Put documents of 20k+ tokens above the query and instructions; a query at the end can improve quality by up to 30 % in tests. Tag each document with its source, and ask Claude to quote the relevant parts before answering.<sup>1</sup>
- **Steer format by saying what to do.** "Write in flowing prose paragraphs" beats "do not use markdown". The style of your prompt also leaks into the answer: a prompt without markdown tends to get less markdown back.<sup>1</sup>
- **System vs user: the docs give specific placements, not a general rule.** Role, output format and behaviour blocks go in the system prompt; reminders for very long conversations go in the user turn. See [The Messages API](messages-api.md) for the full picture and what the docs leave unsaid.<sup>1</sup>
- **Examples steer shape.** See [Zero-, one- and few-shot prompting](few-shot-prompting.md) for how many and how to pick them.<sup>1</sup>

**Traps and failure modes**
- **Vague "make it good".** The model does the minimum you asked for. Spell out the extras you want.<sup>1</sup>
- **Bare prohibitions.** A rule with no reason is followed less intelligently; add the why.<sup>1</sup>
- **Relying on prefill.** Starting Claude 4.6 models, a partial assistant message on the last turn is no longer supported and returns a 400 error. Instead ask directly ("respond without preamble"), use structured outputs or tools, or move the continuation into the user message.<sup>1</sup>
- **Assuming a technique transfers.** A tip measured on one model should be tested on your own evaluations before you rely on it on another.<sup>1</sup>

<details><summary>⊕ Optimisation: chain prompts when you need to inspect steps</summary>

- With adaptive thinking and subagents, Claude handles most multistep reasoning itself. Chaining (several calls in sequence) is still useful to inspect intermediate output or enforce a pipeline.<sup>1</sup>
- The common pattern is self-correction: draft, then review against criteria, then refine. Each step is its own call, so you can log, evaluate or branch.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — read "General principles" and "Long context prompting" · free · ~15 min

**Think it through** — you ask Claude to answer questions from three 30-page contracts. Your first draft puts the question first, then pastes the contracts untagged, and says "don't be wordy". What would you change?

**Quiz**

<details><summary>Q1 — Where do long documents go relative to the question?</summary>

Documents at the top, the query at the end; the docs report up to 30 % better quality in tests.<sup>1</sup>
</details>

<details><summary>Q2 — Why add the reason behind an instruction?</summary>

Claude can generalise from the explanation, so it applies the rule more intelligently.<sup>1</sup>
</details>

<details><summary>Q3 — A migration to a Claude 4.6+ model starts failing with a 400 error and your code ends the message list with a partial assistant turn. Why?</summary>

Prefilled responses on the last assistant turn are no longer supported on those models; use direct instructions, structured outputs or tools.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Tag each contract with its source, put the contracts above the question, ask Claude to quote the relevant clauses first, and replace "don't be wordy" with a positive format instruction and its reason.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) · official

---
← [Configuration management: CLAUDE.md, settings, prompt and model versions](config-management-claude.md) · → [Zero-, one- and few-shot prompting](few-shot-prompting.md)
