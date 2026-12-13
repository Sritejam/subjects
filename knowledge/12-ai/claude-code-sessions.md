# Claude Code: sessions, modes and settings

*An agentic coding tool in terminal, IDE, desktop and web.*

```mermaid
flowchart LR
  S["session"] --> M["CLAUDE.md memory"]
  S --> T["settings"]
```

- **Claude Code reads your codebase, edits files, runs commands and integrates with dev tools.**<sup>1</sup>
- **It runs on the terminal, IDE extensions, a desktop app and the web.**<sup>1</sup>
- **CLAUDE.md and auto memory carry knowledge across sessions.**<sup>2</sup>
- **Settings JSON files control model, permissions and more,** with precedence between scopes.<sup>3</sup>
- **Headless mode runs it programmatically with -p** for scripts and CI.<sup>4</sup>

**Traps and failure modes**
- **Broad permissions** let it run what you did not intend. ⚠ our guidance.

**See it, go deeper**
- 📘 [Overview](https://code.claude.com/docs/en/overview) — official · free · ~10 min
- 📘 [Memory](https://code.claude.com/docs/en/memory) — official · free · ~10 min
- 📘 [Settings](https://code.claude.com/docs/en/settings) — official · free · ~10 min
- 📘 [Headless](https://code.claude.com/docs/en/headless) — official · free · ~10 min

**Think it through** — run Claude Code in CI with no human. How?

**Quiz**

<details><summary>Q1 — Where do instructions persist?</summary>

CLAUDE.md.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Headless mode (-p).
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Overview](https://code.claude.com/docs/en/overview) · official (read 2026-12-13)
2. Anthropic — [Memory](https://code.claude.com/docs/en/memory) · official (read 2026-12-13)
3. Anthropic — [Settings](https://code.claude.com/docs/en/settings) · official (read 2026-12-13)
4. Anthropic — [Headless](https://code.claude.com/docs/en/headless) · official (read 2026-12-13)

---
← [Agent frameworks: LangChain/LangGraph, Strands, PydanticAI](agent-frameworks.md) · → [Extending Claude Code: skills, commands, subagents, hooks, plugins](extending-claude-code.md)
