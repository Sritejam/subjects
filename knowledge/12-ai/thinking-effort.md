# Thinking and effort levels

*Thinking lets Claude reason before it answers; effort sets how hard it works. On current models effort is your main dial: more thinking buys quality and costs output tokens and time (CCDV-F Domain 5, "extended/adaptive thinking, effort levels").*

**Before this:** [Models compared](models-compared.md) · [Tokens and context windows](tokens-context-windows.md)

```mermaid
flowchart LR
    R[Request + effort level] --> E{"Claude evaluates<br/>the prompt"}
    E -- hard --> T["Thinks up front<br/>thinking block"]
    E -- easy --> N[Skips thinking]
    T --> A[Text answer]
    N --> A
    A -. "thinking tokens billed as output" .-> C[Cost and latency]
```

- **Thinking = reasoning before the answer.** Claude works through the problem in its own words, checks results and drops bad paths; that arrives in `thinking` content blocks before the `text`. It helps most on maths, coding, analysis and long agentic work.<sup>1</sup>
- **It costs output tokens.** Thinking tokens are billed as output, even if the text is not returned, and count toward `max_tokens`.<sup>1</sup>
- **Adaptive thinking:** Claude decides whether and how much to think, guided by effort. Fable, Mythos, Opus 5.5 and Sonnet 5.5 default to adaptive; on Opus 5.5 it is always on.<sup>1,3</sup>
- **Extended thinking is the old manual mode:** `thinking: {"type":"enabled","budget_tokens":N}`. It is deprecated on Opus 4.6 and Sonnet 4.6 and not accepted on later models.<sup>3</sup>
- **Effort has five levels:** `low` (most efficient, e.g. subagents), `medium` (balanced), `high` (complex reasoning, coding, agents), `xhigh` (long-horizon work over 30 minutes) and `max` (no limit on token spend).<sup>2</sup> `xhigh` is not on every model that has `max`.<sup>2</sup>
- **Defaults:** `high` on most models, `medium` on Opus 5.5 and Haiku 5.5. Sending the default equals omitting `effort`.<sup>2</sup> Set it with `output_config.effort`.<sup>2</sup>
- **Effort is a signal, not a budget,** and it applies to all output tokens: text, tool calls and thinking. It works with or without thinking, and lower effort gives fewer, terser tool calls.<sup>2</sup>
- **Which dial to turn:** lower `effort` to cut cost or latency; raise it if Claude thinks too little; use `max_tokens` for a hard spend ceiling, because effort is only soft guidance.<sup>1</sup>
- **Start from the recommendation, then sweep.** For Opus 5.5 start at `medium`; for Fable 5.2 start at `high` (most capability gain is already there). Run an effort sweep on your own evals instead of copying settings from an older model.<sup>2</sup>

**Traps and failure modes**
- **Wrong `thinking` value = 400.** Opus 5.5, Fable and Mythos reject `disabled`, `enabled` + `budget_tokens` and `between_tools`; Sonnet 5.5 rejects `disabled`, and its lowest setting is `between_tools`.<sup>1</sup>
- **Passing `adaptive` as an effort value.** `adaptive` is a thinking mode, not an effort level.<sup>1</sup>
- **Too small `max_tokens` at high effort.** At `high` and above set a large `max_tokens`; it is a hard limit on thinking plus text.<sup>2</sup>
- **Billed tokens ≠ visible tokens.** With summarized thinking you pay for the full thinking, not the summary you read.<sup>1</sup>
- **`max` is rarely worth it.** It is for measuring the ceiling; it is slower and costs more than `xhigh`, often for a small gain.<sup>2</sup>

<details><summary>⊕ Edge case: Opus 4.5 and legacy budgets</summary>

- On Opus 4.5, the only extended-thinking-only model that supports effort, effort works together with `budget_tokens`: set effort for the task, then a thinking budget for the depth.<sup>2</sup>
</details>

<details><summary>⊕ Optimisation: change effort mid-conversation</summary>

- Opus 5.5 and Fable 5.2 (on supported platforms) accept a per-message `output_config` to change effort mid-conversation, which keeps the prompt cache.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) — the levels table and per-model advice · free · ~10 min
- 📘 [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) — the per-model table of what each `thinking` value does · free · ~15 min

**Try it** — predict, then run: what does each model do with each `thinking` value?

```python
# Rows copied from the docs' "Configuring thinking" table (adaptive / enabled+budget / between_tools / disabled)
table = {
 "claude-opus-5-5":   ("adaptive", "400", "400", "400"),
 "claude-sonnet-5-5": ("adaptive", "400", "up-front thinking off (effort <= high)", "400"),
 "claude-haiku-5-5":  ("adaptive", "400", "400", "thinking off (effort <= high)"),
 "claude-opus-4-6":   ("adaptive", "extended (deprecated)", "400", "thinking off"),
}
cols = ["adaptive", "enabled+budget_tokens", "between_tools", "disabled"]
for m, row in table.items():
    print(m); [print("   ", c, "->", r) for c, r in zip(cols, row)]
print("Opus 5.5 with thinking disabled ->", table["claude-opus-5-5"][3])
```

**Quiz**

<details><summary>Q1 — You want a cheaper, faster answer from Opus 5.5 on an easy task. Which setting do you change, and why not `thinking: disabled`?</summary>

Lower `effort` (e.g. `low`). Opus 5.5 always thinks adaptively and rejects `disabled` with a 400.<sup>1,2</sup>
</details>

<details><summary>Q2 — Does effort set a token budget?</summary>

No. It is a behavioural signal that affects all output tokens; use `max_tokens` for a hard ceiling.<sup>1,2</sup>
</details>

<details><summary>Q3 — Why can your bill be higher than the tokens you can see in a response with summarized thinking?</summary>

You are billed for the full thinking tokens, not the summary.<sup>1</sup>
</details>

<details><summary>Q4 — What does the last "Try it" line print?</summary>

`Opus 5.5 with thinking disabled -> 400`.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) · official
2. Anthropic — [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) · official
3. Anthropic — [Models overview](https://platform.claude.com/docs/en/models/overview) · official

---
← [Models compared](models-compared.md) · → [Fast mode](fast-mode.md)
