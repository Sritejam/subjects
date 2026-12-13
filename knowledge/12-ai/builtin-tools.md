# Built-in tools: web search, web fetch, code execution

*Anthropic-run tools for the web and for sandboxed code.*

```mermaid
flowchart LR
  C["Claude"] --> WS["web search"]
  C --> WF["web fetch"]
  C --> CE["code execution sandbox"]
```

- **Web search gives Claude current web content with cited sources.**<sup>1</sup>
- **Newer web search and fetch versions use dynamic filtering** and are not ZDR eligible by default; you can turn it off.<sup>1,2</sup>
- **Code execution runs Python and Bash in a sandboxed container** to analyse data, make charts and process files.<sup>3</sup>
- **Container data is retained up to 30 days.**<sup>3</sup>

**Traps and failure modes**
- **Assuming zero data retention** with these tools. ⚠ check eligibility pages.<sup>3</sup>

**See it, go deeper**
- 📘 [Web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — official · free · ~10 min
- 📘 [Web fetch](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool) — official · free · ~10 min
- 📘 [Code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) — official · free · ~10 min

**Think it through** — a task needs a chart from uploaded CSV data. Tool?

**Quiz**

<details><summary>Q1 — Where does code execution run?</summary>

A sandboxed container.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Code execution.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) · official (read 2026-12-13)
2. Anthropic — [Web fetch](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool) · official (read 2026-12-13)
3. Anthropic — [Code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) · official (read 2026-12-13)

---
← [Handling tool calls, errors and parallel tools](handling-tool-calls.md) · → [Computer, browser, bash and text-editor tools](computer-bash-editor-tools.md)
