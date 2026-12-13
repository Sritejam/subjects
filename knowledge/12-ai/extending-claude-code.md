# Extending Claude Code: skills, commands, subagents, hooks, plugins

*Five ways to customise it, from a prompt to a bundle.*

```mermaid
flowchart LR
  S["skills"] --- C["commands"] --- A["subagents"] --- H["hooks"] --- P["plugins"]
```

- **A skill is a SKILL.md Claude adds to its toolkit;** you can invoke it with /skill-name.<sup>1</sup>
- **Commands switch models, manage permissions, clear context or run workflows.**<sup>2</sup>
- **Subagents handle task-specific work in their own context.**<sup>3</sup>
- **Hooks run automatically at lifecycle points.**<sup>4</sup>
- **A plugin is a directory bundling skills, agents, hooks and MCP servers,** installed as one unit, usually from a marketplace.<sup>5</sup>

**Traps and failure modes**
- **A plugin where a skill suffices.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Skills](https://code.claude.com/docs/en/skills) — official · free · ~10 min
- 📘 [Commands](https://code.claude.com/docs/en/commands) — official · free · ~10 min
- 📘 [Subagents](https://code.claude.com/docs/en/sub-agents) — official · free · ~10 min
- 📘 [Hooks](https://code.claude.com/docs/en/hooks) — official · free · ~10 min
- 📘 [Plugins](https://code.claude.com/docs/en/plugins/overview) — official · free · ~10 min

**Think it through** — share a team workflow with several components. Choose?

**Quiz**

<details><summary>Q1 — What is a plugin?</summary>

A bundle of skills, agents, hooks, MCP servers.<sup>5</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A plugin.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Skills](https://code.claude.com/docs/en/skills) · official (read 2026-12-13)
2. Anthropic — [Commands](https://code.claude.com/docs/en/commands) · official (read 2026-12-13)
3. Anthropic — [Subagents](https://code.claude.com/docs/en/sub-agents) · official (read 2026-12-13)
4. Anthropic — [Hooks](https://code.claude.com/docs/en/hooks) · official (read 2026-12-13)
5. Anthropic — [Plugins](https://code.claude.com/docs/en/plugins/overview) · official (read 2026-12-13)

---
← [Claude Code: sessions, modes and settings](claude-code-sessions.md) · → [Success criteria and evals](success-criteria-evals.md)
