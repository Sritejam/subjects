# Agent frameworks: LangChain/LangGraph, Strands, PydanticAI

*Libraries that wrap loops, tools and state.*

```mermaid
flowchart LR
  F["framework"] --> L["LLM + tools + state"]
```

- **Anthropic observed that the most successful implementations did not use complex frameworks.**<sup>1</sup>
- **LangChain's docs present LangChain and LangGraph for building agents,** with LangSmith for testing, deploying and monitoring.<sup>2</sup>
- **⚠ Strands and PydanticAI not read yet.**

**Traps and failure modes**
- **Hiding the prompts behind a framework** makes debugging hard. ⚠ our guidance.

**See it, go deeper**
- 📘 [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — official · free · ~10 min
- 📘 [LangChain docs](https://docs.langchain.com/) — official · free · ~10 min

**Think it through** — when is a framework worth it?

**Quiz**

<details><summary>Q1 — Which platform tests and deploys agents?</summary>

LangSmith.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

When its state and tracing features save more than they obscure.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · official (read 2026-12-13)
2. LangChain — [LangChain docs](https://docs.langchain.com/) · official (read 2026-12-13)

---
← [Claude Managed Agents](managed-agents.md) · → [Claude Code: sessions, modes and settings](claude-code-sessions.md)
