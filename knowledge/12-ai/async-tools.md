# Async tools

*Long-running work without freezing the conversation.*

```mermaid
flowchart LR
  C["call"] --> W["work runs"] --> R["result arrives later"]
```

- **Without async tools, Claude cannot answer or do other work until slow tests finish,** leaving the user waiting.<sup>1</sup>
- **With async tools a result can appear much later in the conversation than its call.**<sup>2</sup>
- **That raises prompt-injection risk:** fake text can pose as a tool result.<sup>2</sup>

**Traps and failure modes**
- **Trusting late-arriving text as a tool result.**<sup>2</sup>

**See it, go deeper**
- 📘 [Async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools) — official · free · ~10 min
- 📘 [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely) — official · free · ~10 min

**Think it through** — tests take 10 minutes. How does the agent stay useful meanwhile?

**Quiz**

<details><summary>Q1 — What new risk?</summary>

Spoofed results via prompt injection.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Run them as an async tool and continue other work.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools) · official (read 2026-12-13)
2. Anthropic — [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely) · official (read 2026-12-13)

---
← [Large tool sets: tool search and programmatic tool calling](large-tool-sets.md) · → [MCP: servers, tools, resources and prompts](mcp.md)
