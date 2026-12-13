# Multi-agent systems: orchestrators and subagents

*Delegate focused work to separate agent instances.*

```mermaid
flowchart TD
  O["orchestrator"] --> S1["subagent A"]
  O --> S2["subagent B"]
```

- **Subagents are separate agent instances the main agent spawns for focused subtasks.**<sup>1</sup>
- **They isolate context, run analyses in parallel and apply specialised instructions.**<sup>1</sup>
- **A side task that would flood the main conversation is a good fit;** the subagent returns only a summary.<sup>2</sup>
- See also [Context isolation](context-isolation-subagents.md).

**Traps and failure modes**
- **Many subagents for a trivial task** adds cost. ⚠ our guidance.

**See it, go deeper**
- 📘 [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents) — official · free · ~10 min
- 📘 [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) — official · free · ~10 min

**Think it through** — a research step reads 50 files. Where should it run?

**Quiz**

<details><summary>Q1 — Main benefit?</summary>

Context isolation.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

In a subagent, returning only findings.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents) · official (read 2026-12-13)
2. Anthropic — [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) · official (read 2026-12-13)

---
← [Hooks: deterministic actions and guardrails](hooks.md) · → [Planning and reasoning in agents](planning-reasoning-agents.md)
