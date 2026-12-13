# Handling tool calls, errors and parallel tools

*Run each requested tool, return results (or errors), and allow parallel calls.*

```mermaid
flowchart LR
  T["tool_use blocks"] --> R["run tools"] --> B["tool_result blocks"]
```

- **Your code runs each tool_use and sends back tool_result blocks, including errors.**<sup>1</sup>
- **Use the SDK tool runner unless you need custom control** like human approval or logging.<sup>1,2</sup>
- **One assistant turn can contain several tool_use blocks;** you may run them concurrently or sequentially.<sup>3</sup>
- **Troubleshooting maps symptoms to causes and fixes.**<sup>4</sup>

**Traps and failure modes**
- **Running parallel calls that depend on each other.** ⚠ our reasoning.

**See it, go deeper**
- 📘 [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) — official · free · ~10 min
- 📘 [Tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner) — official · free · ~10 min
- 📘 [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use) — official · free · ~10 min
- 📘 [Troubleshooting](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) — official · free · ~10 min

**Think it through** — a tool throws an exception. What does Claude need?

**Quiz**

<details><summary>Q1 — Who orders parallel execution?</summary>

You choose; the API prescribes none.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A tool_result describing the error so it can adapt.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) · official (read 2026-12-13)
2. Anthropic — [Tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner) · official (read 2026-12-13)
3. Anthropic — [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use) · official (read 2026-12-13)
4. Anthropic — [Troubleshooting](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) · official (read 2026-12-13)

---
← [Designing tools: names, descriptions, schemas, results](designing-tools.md) · → [Built-in tools: web search, web fetch, code execution](builtin-tools.md)
