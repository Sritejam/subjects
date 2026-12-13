# Agent Skills

*Packaged instructions and scripts Claude loads when relevant.*

```mermaid
flowchart LR
  S["Skill: instructions + resources"] --> C["Claude loads when relevant"]
```

- **A Skill packages instructions, metadata and optional resources (scripts, templates)** that Claude uses automatically when relevant.<sup>1</sup>
- **In the Messages API list skills in container.skills with code execution;** Managed Agents attach them in a skills array.<sup>1</sup>
- **Good Skills are concise, structured and tested with real usage;** the context window is a shared resource.<sup>2</sup>
- **In Claude Code a skill is a SKILL.md file;** create one when you keep pasting the same procedure.<sup>3</sup>

**Traps and failure modes**
- **Long, bloated skills** waste context.<sup>2</sup>

**See it, go deeper**
- 📘 [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) — official · free · ~10 min
- 📘 [Best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) — official · free · ~10 min
- 📘 [Skills](https://code.claude.com/docs/en/skills) — official · free · ~10 min

**Think it through** — a procedure keeps being pasted into chat. What do you create?

**Quiz**

<details><summary>Q1 — Skill file in Claude Code?</summary>

SKILL.md.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A Skill.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) · official (read 2026-12-13)
2. Anthropic — [Best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) · official (read 2026-12-13)
3. Anthropic — [Skills](https://code.claude.com/docs/en/skills) · official (read 2026-12-13)

---
← [MCP: servers, tools, resources and prompts](mcp.md) · → [Choosing the mechanism: built-in tool, custom tool, Skill or MCP](choosing-mechanism.md)
