# Configuration management: CLAUDE.md, settings, prompt and model versions

*Persistent instructions and settings, versioned like code.*

```mermaid
flowchart LR
  C["CLAUDE.md"] --> S["Claude Code session"]
  J["settings.json"] --> S
```

- **CLAUDE.md files hold instructions you write for persistent context across sessions;** auto memory lets Claude learn from corrections.<sup>1</sup>
- **Settings are JSON keys controlling model, permissions, readable files and appearance,** read from files such as ~/.claude/settings.json.<sup>2</sup>
- **Settings can be set at several scopes** with a defined precedence.<sup>2</sup>
- **Pin model versions and review prompt changes** (see [Model versions](model-versions-pinning.md)).

**Traps and failure modes**
- **Unreviewed edits to CLAUDE.md** change behaviour silently. ⚠ our guidance.

**See it, go deeper**
- 📘 [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory) — official · free · ~10 min
- 📘 [Settings](https://code.claude.com/docs/en/settings) — official · free · ~10 min

**Think it through** — two scopes set the same key. Which wins?

**Quiz**

<details><summary>Q1 — What does CLAUDE.md carry?</summary>

Persistent instructions across sessions.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The documented precedence order applies. ⚠ read the page for the order.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory) · official (read 2026-12-13)
2. Anthropic — [Settings](https://code.claude.com/docs/en/settings) · official (read 2026-12-13)

---
← [Software engineering foundations for Claude apps](engineering-foundations-for-claude-apps.md) · → [Prompting best practices](prompting-best-practices.md)
