# Workflow or agent? Choosing the pattern

*Predefined code paths or the model steering itself.*

```mermaid
flowchart LR
  W["workflow: code orchestrates LLM + tools"] --- A["agent: LLM directs its own process"]
```

- **Anthropic calls both "agentic systems" but distinguishes them:** workflows orchestrate LLMs and tools through predefined code paths.<sup>1</sup>
- **Agents are systems where the LLM dynamically directs its own process and tool use.**<sup>1</sup>
- **The most successful implementations Anthropic saw did not use complex frameworks.**<sup>1</sup>
- **The post notes that much of its tooling description has changed since December 2024;** see Managed Agents.<sup>1</sup>

**Traps and failure modes**
- **Using an autonomous agent when a fixed workflow would do.** ⚠ our guidance; the post advises simplicity.

**See it, go deeper**
- 📘 [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — official · free · ~10 min

**Think it through** — extract fields from invoices with the same steps every time. Workflow or agent?

**Quiz**

<details><summary>Q1 — Who decides next steps in an agent?</summary>

The LLM.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Workflow: the path is known.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · official (read 2026-12-13)

---
← [Memory for agents](memory-for-agents.md) · → [The agent loop and the Agent SDK](agent-loop-sdk.md)
