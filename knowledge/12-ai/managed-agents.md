# Claude Managed Agents

*Anthropic runs the agent harness and sandbox for you.*

```mermaid
flowchart LR
  Y["your definition"] --> M["Managed Agents harness"] --> S["sandbox: files, commands, web"]
```

- **Managed Agents is a pre-built, configurable agent harness on managed infrastructure** (beta).<sup>1</sup>
- **You skip building the loop, tool execution and runtime;** Claude can read files, run commands, browse and run code securely.<sup>1</sup>
- **The harness has built-in prompt caching and compaction.**<sup>1</sup>
- **Sessions are stateful;** transcripts persist until you delete them.<sup>1</sup>
- **You choose a cloud environment (Anthropic-run sandbox) or run your own.**<sup>2</sup>

**Traps and failure modes**
- **Beta status:** interfaces can change. ⚠ re-check before relying.<sup>1</sup>

**See it, go deeper**
- 📘 [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview) — official · free · ~10 min
- 📘 [Choosing an environment](https://platform.claude.com/docs/en/managed-agents/choosing-an-environment) — official · free · ~10 min

**Think it through** — you do not want to operate agent infrastructure. Option?

**Quiz**

<details><summary>Q1 — Is it GA?</summary>

Beta at time of reading.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Managed Agents with a cloud environment.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview) · official (read 2026-12-13)
2. Anthropic — [Choosing an environment](https://platform.claude.com/docs/en/managed-agents/choosing-an-environment) · official (read 2026-12-13)

---
← [Planning and reasoning in agents](planning-reasoning-agents.md) · → [Agent frameworks: LangChain/LangGraph, Strands, PydanticAI](agent-frameworks.md)
