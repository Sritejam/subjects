# Designing tools: names, descriptions, schemas, results

*Tool descriptions are prompts: ambiguity makes Claude pick the wrong tool.*

```mermaid
flowchart LR
  N["name"] --> D["clear description"] --> S["input schema"] --> R["useful result"]
```

- **Client tools are declared in the tools parameter of the request.**<sup>1</sup>
- **Ambiguous descriptions make Claude call the wrong tool;** sharpen them.<sup>2</sup>
- **Duplicate names or overly generic schemas can mean a tool is never called.**<sup>2</sup>
- **Tool definitions and tool_result blocks consume context window,** so manage them for long-running agents.<sup>3</sup>
- **Anthropic's guidance on writing tools for agents** stresses that agents are non-deterministic, unlike traditional software contracts.<sup>4</sup>

**Traps and failure modes**
- **Dumping huge results into tool_result.**<sup>3</sup>

**See it, go deeper**
- 📘 [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) — official · free · ~10 min
- 📘 [Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) — official · free · ~10 min
- 📘 [Manage tool context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) — official · free · ~10 min
- 📘 [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) — official · free · ~10 min

**Think it through** — Claude keeps calling search_a instead of search_b. First fix?

**Quiz**

<details><summary>Q1 — Why watch result size?</summary>

It uses the context window.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Make the descriptions distinguish them.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) · official (read 2026-12-13)
2. Anthropic — [Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use) · official (read 2026-12-13)
3. Anthropic — [Manage tool context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) · official (read 2026-12-13)
4. Anthropic — [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) · official (read 2026-12-13)

---
← [How tool use works: client and server tools](how-tool-use-works.md) · → [Handling tool calls, errors and parallel tools](handling-tool-calls.md)
