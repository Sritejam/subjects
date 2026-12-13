# Success criteria and evals

*Decide what good means, then measure it.*

```mermaid
flowchart LR
  C["success criteria"] --> T["test cases"] --> E["eval"] --> I["improve prompt"] --> E
```

- **Building an LLM app starts with clear success criteria and evaluations to measure them.**<sup>1</sup>
- **Good criteria are specific and measurable.**<sup>1</sup>
- **Prompt engineering is a loop:** draft, test against cases, refine, and finish with held-out evals.<sup>1</sup>

**Traps and failure modes**
- **Tuning prompts on the same cases you report** hides overfitting. Hold out evals.<sup>1</sup>

**See it, go deeper**
- 📘 [Define success and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) — official · free · ~10 min

**Think it through** — how do you know a prompt change helped?

**Quiz**

<details><summary>Q1 — What makes a good criterion?</summary>

Specific, measurable.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Run it against held-out evals.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Define success and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) · official (read 2026-12-13)

---
← [Extending Claude Code: skills, commands, subagents, hooks, plugins](extending-claude-code.md) · → [Debugging: model output or integration?](debugging-llm-apps.md)
