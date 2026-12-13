# Large tool sets: tool search and programmatic tool calling

*Load tools on demand and let code filter data before it reaches the model.*

```mermaid
flowchart LR
  Q["many tools"] --> S["tool search"] --> L["load a few"]
```

- **Tool search lets Claude search your tool catalog and load only the definitions it needs,** scaling to hundreds or thousands of tools.<sup>1</sup>
- **Mark tools defer_loading instead of loading all schemas up front.**<sup>2</sup>
- **Programmatic tool calling lets Claude write code that calls tools,** reducing latency and token use by filtering data before it enters context.<sup>3</sup>
- **It builds on code execution containers.**<sup>3</sup>

**Traps and failure modes**
- **Hundreds of tools in every request** crowd out context.<sup>2</sup>

**See it, go deeper**
- 📘 [Tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) — official · free · ~10 min
- 📘 [Manage tool context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) — official · free · ~10 min
- 📘 [Programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling) — official · free · ~10 min

**Think it through** — 50 tool schemas fill your context. What do you do?

**Quiz**

<details><summary>Q1 — What does programmatic calling save?</summary>

Round trips and tokens.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Defer loading and add tool search.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) · official (read 2026-12-13)
2. Anthropic — [Manage tool context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) · official (read 2026-12-13)
3. Anthropic — [Programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling) · official (read 2026-12-13)

---
← [Computer, browser, bash and text-editor tools](computer-bash-editor-tools.md) · → [Async tools](async-tools.md)
