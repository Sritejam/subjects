# How tool use works: client and server tools

*A contract: you declare tools, Claude decides when to call them, someone runs them.*

```mermaid
sequenceDiagram
  App->>Claude: request + tool definitions
  Claude-->>App: tool_use
  App->>Claude: tool_result
```

- **Tool use is a contract between your application and the model:** you specify operations and their input/output shapes; Claude decides when and how to call them.<sup>1</sup>
- **Client tools run in your application;** the response has stop_reason tool_use and you send tool_result blocks back.<sup>2</sup>
- **Server tools run on Anthropic's side:** the response shows a server_tool_use block (id prefix srvtoolu_) and you do not reply with a result.<sup>3</sup>

**Traps and failure modes**
- **Forgetting to return a tool_result** after a client tool call.<sup>2</sup>

**See it, go deeper**
- 📘 [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works) — official · free · ~10 min
- 📘 [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) — official · free · ~10 min
- 📘 [Server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools) — official · free · ~10 min

**Think it through** — who executes a web search server tool?

**Quiz**

<details><summary>Q1 — Prefix of server tool ids?</summary>

srvtoolu_.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Anthropic; you just see the call and result.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works) · official (read 2026-12-13)
2. Anthropic — [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) · official (read 2026-12-13)
3. Anthropic — [Server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools) · official (read 2026-12-13)

---
← [Context isolation with subagents](context-isolation-subagents.md) · → [Designing tools: names, descriptions, schemas, results](designing-tools.md)
