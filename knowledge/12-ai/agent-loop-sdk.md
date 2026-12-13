# The agent loop and the Agent SDK

*Evaluate, call tools, observe, repeat until done.*

```mermaid
flowchart LR
  P["prompt"] --> C["Claude evaluates"] --> T["calls tools"] --> R["results"] --> C
```

- **The Agent SDK embeds Claude Code's autonomous loop in your app,** with the same tools and context management, in Python and TypeScript.<sup>1</sup>
- **Claude evaluates the prompt, calls tools, receives results, and repeats.**<sup>2</sup>
- **The SDK gives control over tools, permissions, cost limits and output.**<sup>2</sup>
- **The tool runner SDK abstraction replaces a hand-written loop;** the tutorial builds both.<sup>3,4</sup>

**Traps and failure modes**
- **Unbounded loops** without limits. See [Planning](planning-reasoning-agents.md).

**See it, go deeper**
- 📘 [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) — official · free · ~10 min
- 📘 [Agent loop](https://code.claude.com/docs/en/agent-sdk/agent-loop) — official · free · ~10 min
- 📘 [Tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner) — official · free · ~10 min
- 📘 [Build a tool-using agent](https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent) — official · free · ~10 min

**Think it through** — what ends the loop?

**Quiz**

<details><summary>Q1 — What does the SDK expose?</summary>

Tools, permissions, cost limits, output.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Claude responding without further tool calls (or a limit you set).
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) · official (read 2026-12-13)
2. Anthropic — [Agent loop](https://code.claude.com/docs/en/agent-sdk/agent-loop) · official (read 2026-12-13)
3. Anthropic — [Tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner) · official (read 2026-12-13)
4. Anthropic — [Build a tool-using agent](https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent) · official (read 2026-12-13)

---
← [Workflow or agent? Choosing the pattern](workflow-or-agent.md) · → [Hooks: deterministic actions and guardrails](hooks.md)
