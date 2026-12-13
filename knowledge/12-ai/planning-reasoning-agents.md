# Planning and reasoning in agents

*Give long tasks a budget so the model paces itself.*

```mermaid
flowchart LR
  B["task budget"] --> A["agent works"] --> F["finishes gracefully"]
```

- **Task budgets give Claude an advisory token budget for the whole agentic loop.**<sup>1</sup>
- **The model sees a running countdown and prioritises, finishing gracefully as it is consumed.**<sup>1</sup>
- **They suit multi-step workflows with many tool calls.**<sup>1</sup>

**Traps and failure modes**
- **Treating the budget as a hard cap.** It is advisory.<sup>1</sup>

**See it, go deeper**
- 📘 [Task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets) — official · free · ~10 min

**Think it through** — an agent keeps exploring and never summarises. Remedy?

**Quiz**

<details><summary>Q1 — Is a task budget enforced?</summary>

No, it is advisory.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Set a task budget so it wraps up.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets) · official (read 2026-12-13)

---
← [Multi-agent systems: orchestrators and subagents](multi-agent.md) · → [Claude Managed Agents](managed-agents.md)
