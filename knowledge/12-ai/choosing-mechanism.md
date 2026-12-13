# Choosing the mechanism: built-in tool, custom tool, Skill or MCP

*Use the lightest mechanism that fits.*

```mermaid
flowchart TD
  Q{"what do you need?"} --> B["built-in tool"]
  Q --> C["custom tool"]
  Q --> S["Skill"]
  Q --> M["MCP server"]
```

- **Skills package procedures and resources.**<sup>1</sup>
- **Tools are a contract with your app;** MCP connects remote servers.<sup>2</sup>
- **Writing-tools guidance: tools for agents differ from ordinary APIs because agents are non-deterministic.**<sup>3</sup>
- **⚠ A decision table is our own synthesis; verify against the pages.**

**Traps and failure modes**
- **Building an MCP server for a one-line helper.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) — official · free · ~10 min
- 📘 [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) — official · free · ~10 min
- 📘 [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) — official · free · ~10 min

**Think it through** — Claude needs your company wiki search. Mechanism?

**Quiz**

<details><summary>Q1 — When a Skill?</summary>

For reusable instructions and resources.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A custom tool or an MCP server, depending on reuse.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) · official (read 2026-12-13)
2. Anthropic — [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) · official (read 2026-12-13)
3. Anthropic — [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) · official (read 2026-12-13)

---
← [Agent Skills](agent-skills.md) · → [Memory for agents](memory-for-agents.md)
