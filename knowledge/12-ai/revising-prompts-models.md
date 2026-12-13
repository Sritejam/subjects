# Revising prompts and per-model differences

*A prompt tuned for one model is a starting point on the next, not a finished product: each model has its own prompting page, and every change should be checked against your own tests (CCDV-F Domain 6).*

**Before this:** [Prompting best practices](prompting-best-practices.md) · [Models compared: Haiku, Sonnet, Opus, Fable](models-compared.md) · [Thinking and effort levels](thinking-effort.md)

```mermaid
flowchart LR
    O["Observe a problem<br/>too long, stops early, 400 error"] --> G["Read your model's<br/>prompting page"]
    G --> C["Change one thing<br/>effort, prompt, harness"]
    C --> T["Run your own evals"]
    T -->|"worse"| G
    T -->|"better"| K["Keep, record the model"]
```

- **Every current model has its own guide.** The general page lists them in a table, each with "what's different" (effort calibration, finishing long tasks, progress updates, refusals and so on). Read yours first, then the shared techniques.<sup>1</sup>
- **A tip that names a model was measured on that model.** Before using it on another, test it against your own evaluations.<sup>1</sup>
- **Start from the symptom.** The Opus 5.5 guide opens with a list of symptoms (turns run longer, unattended agent stops partway, replies cut off) and points each to its section.<sup>2</sup>
- **Effort is the first dial.** On Opus 5.5 the default is `medium` (Opus 5 defaulted to `high`). Set it explicitly and test several levels instead of copying the old setting.<sup>2</sup>
- **Lower effort to think less.** It reduces thinking, cost and latency more reliably than prompt instructions. Reserve `xhigh` and `max` for work with a measured gain.<sup>2</sup>
- **Leave room in `max_tokens`.** Thinking counts toward it even when not shown, so a limit sized for a no-thinking setup can cut replies off.<sup>2</sup>
- **Migration checklist from older models.** Be specific about the behaviour wanted, ask explicitly for extras, use adaptive thinking and effort instead of `budget_tokens`, drop prefill, and tone down old "be thorough" nudges because newer models are more proactive.<sup>1</sup>
- **Pass thinking blocks back unchanged** and keep history append-only on the newest models; editing earlier turns invalidates later thinking blocks.<sup>1</sup>

**Traps and failure modes**
- **Hard errors on migration.** Manual `budget_tokens` returns a 400 error from Claude 4.7 on; thinking disabled returns 400 on Opus 5.5; prefill fails on 4.6+. Check the migration guide before swapping the model string.<sup>1,2</sup>
- **Unattended loop ends early.** A turn that ends with text and no tool call can be a progress report, not completion. Keep a checklist, and re-prompt if items are still open.<sup>2</sup>
- **Silent cost jump.** Keeping an old effort value can mean longer turns and more output tokens on a newer model.<sup>2</sup>

<details><summary>⊕ Edge case: changing effort mid-conversation</summary>

- Changing the top-level `effort` between requests invalidates cached messages; a per-message effort change (beta) keeps the cache.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Prompting Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) — "Calibrate effort" and the symptom list · free · ~10 min

**Think it through** — you move a working agent from an older model to a newer one by changing the model name only. Replies get longer, one run ends with "next I will update the tests" and stops, and a request returns a 400 error. Where do you look for each?

**Quiz**

<details><summary>Q1 — Why not copy a tip from another model's guide straight in?</summary>

A tip that names a model was measured on it; test on your own evaluations first.<sup>1</sup>
</details>

<details><summary>Q2 — What is the most reliable way to make a model think less?</summary>

Lower the effort level; it works better than prompt instructions.<sup>2</sup>
</details>

<details><summary>Q3 — Why can an agent stop after a text-only turn?</summary>

Such a turn can be a progress report; the harness must not read it as "task done" (keep a checklist, re-prompt).<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Longer replies: effort and verbosity sections of the model's guide. Early stop: unattended-run advice (checklist, re-prompt). The 400: migration guide (budget_tokens, prefill, thinking disabled).
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) · official
2. Anthropic — [Prompting Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) · official

---
← [Zero-, one- and few-shot prompting](few-shot-prompting.md) · → [Long sessions: compaction and context editing](long-sessions-compaction.md)
