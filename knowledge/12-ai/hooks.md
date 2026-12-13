# Hooks: deterministic actions and guardrails

*Code that always runs at set moments, not at the model's discretion.*

```mermaid
flowchart LR
  E["event: PreToolUse"] --> H["hook"] --> D["allow / block / log"]
```

- **Hooks are user-defined commands, HTTP endpoints, MCP calls, prompts or subagents that run automatically at lifecycle points** in Claude Code.<sup>1</sup>
- **Agent SDK hooks are callbacks that run on events such as PreToolUse and PostToolUse.**<sup>2</sup>
- **Matchers filter which hooks run,** e.g. by tool name.<sup>2</sup>
- **Use them where a rule must hold every time** rather than relying on instructions. ⚠ our reading.

**Traps and failure modes**
- **Slow hooks** delay every tool call. ⚠ our guidance.

**See it, go deeper**
- 📘 [Hooks reference](https://code.claude.com/docs/en/hooks) — official · free · ~10 min
- 📘 [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks) — official · free · ~10 min

**Think it through** — block writes to a secrets file always. Mechanism?

**Quiz**

<details><summary>Q1 — What is a matcher?</summary>

A filter for which hooks run.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A PreToolUse hook.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Hooks reference](https://code.claude.com/docs/en/hooks) · official (read 2026-12-13)
2. Anthropic — [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks) · official (read 2026-12-13)

---
← [The agent loop and the Agent SDK](agent-loop-sdk.md) · → [Multi-agent systems: orchestrators and subagents](multi-agent.md)
