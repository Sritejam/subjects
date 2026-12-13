# MCP: servers, tools, resources and prompts

*A standard way to plug tools and data into AI applications.*

```mermaid
flowchart LR
  H["host app"] --> C["MCP client"] --> S["MCP server"] --> T["tools, resources, prompts"]
```

- **The Model Context Protocol has a specification plus SDKs;** most developers use the data layer through an SDK.<sup>1</sup>
- **The MCP connector connects to remote MCP servers directly from the Messages API** with mcp_servers and an mcp_toolset.<sup>2</sup>
- **Remote servers listed are third-party:** trust and review their security and terms.<sup>3</sup>

**Traps and failure modes**
- **Connecting untrusted MCP servers.**<sup>3</sup>

**See it, go deeper**
- 📘 [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture) — official · free · ~10 min
- 📘 [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) — official · free · ~10 min
- 📘 [Remote MCP servers](https://platform.claude.com/docs/en/agents-and-tools/remote-mcp-servers) — official · free · ~10 min

**Think it through** — who vets a third-party remote MCP server?

**Quiz**

<details><summary>Q1 — Two ways MCP is configured via API?</summary>

mcp_servers and mcp_toolset.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

You do.
</details>

**Sources** · checked 2026-12-13
1. Model Context Protocol — [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture) · official (read 2026-12-13)
2. Anthropic — [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) · official (read 2026-12-13)
3. Anthropic — [Remote MCP servers](https://platform.claude.com/docs/en/agents-and-tools/remote-mcp-servers) · official (read 2026-12-13)

---
← [Async tools](async-tools.md) · → [Agent Skills](agent-skills.md)
