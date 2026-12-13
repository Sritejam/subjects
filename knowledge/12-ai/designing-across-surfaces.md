# Designing across Claude surfaces

*Claude Code, the API and managed agents solve different problems.*

```mermaid
flowchart LR
  C["Claude Code"] --- A["Messages API"] --- M["Managed Agents"]
```

- **Claude Code is an agentic coding tool that reads your codebase, edits files and runs commands.**<sup>1</sup>
- **It runs on the terminal, IDE extensions, a desktop app and the web.**<sup>1</sup>
- **The Messages API is the lower-level building block.**<sup>2</sup>
- **The Agent SDK, CLI, Client SDK and Managed Agents differ in who runs the agent and what is built in.**<sup>3</sup>

**Traps and failure modes**
- **Building a custom agent loop when Claude Code or Managed Agents would do.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Claude Code overview](https://code.claude.com/docs/en/overview) — official · free · ~10 min
- 📘 [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) — official · free · ~10 min
- 📘 [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) — official · free · ~10 min

**Think it through** — embed a coding agent in your own service. Which surface?

**Quiz**

<details><summary>Q1 — Where does Claude Code run?</summary>

Terminal, IDE, desktop, web.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The Agent SDK.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Claude Code overview](https://code.claude.com/docs/en/overview) · official (read 2026-12-13)
2. Anthropic — [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) · official (read 2026-12-13)
3. Anthropic — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) · official (read 2026-12-13)

---
← [From business need to a Claude application](business-need-to-claude-app.md) · → [Software engineering foundations for Claude apps](engineering-foundations-for-claude-apps.md)
