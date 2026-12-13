# Debugging: model output or integration?

*Separate "the model was wrong" from "my plumbing was wrong".*

```mermaid
flowchart LR
  S["symptom"] --> Q{"model or integration?"}
```

- **Troubleshooting tool use lists symptoms, likely causes and fixes,** such as ambiguous descriptions making the wrong tool run.<sup>1</sup>
- **stop_reason tells you why the model stopped,** which narrows the cause.<sup>2</sup>
- **Check tool names, schemas and returned results** before blaming the model.<sup>1</sup>

**Traps and failure modes**
- **Changing the prompt for a bug that is really an integration bug.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) — official · free · ~10 min
- 📘 [Stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) — official · free · ~10 min

**Think it through** — Claude never calls your tool. Two checks?

**Quiz**

<details><summary>Q1 — First field to read?</summary>

stop_reason.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Duplicate or generic tool definitions; description clarity.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) · official (read 2026-12-13)
2. Anthropic — [Stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) · official (read 2026-12-13)

---
← [Success criteria and evals](success-criteria-evals.md) · → [LangSmith: tracing, experiments and online evals](langsmith-tracing-evals.md)
