# Memory for agents

*Files an agent writes and reads across sessions.*

```mermaid
flowchart LR
  A["agent"] --> M["memory files"] --> A
```

- **The memory tool lets Claude create, read, update and delete files that persist between sessions.**<sup>1</sup>
- **The agent records what it learns and reads it back on demand,** keeping active context focused.<sup>1</sup>
- **Claude Code uses CLAUDE.md plus auto memory for the same purpose.**<sup>2</sup>

**Traps and failure modes**
- **Memory that stores secrets.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) — official · free · ~10 min
- 📘 [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory) — official · free · ~10 min

**Think it through** — a long project spans weeks. How does the agent remember decisions?

**Quiz**

<details><summary>Q1 — What can the memory tool do to files?</summary>

Create, read, update, delete.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Memory files read on demand.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) · official (read 2026-12-13)
2. Anthropic — [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory) · official (read 2026-12-13)

---
← [Choosing the mechanism: built-in tool, custom tool, Skill or MCP](choosing-mechanism.md) · → [Workflow or agent? Choosing the pattern](workflow-or-agent.md)
