# Context isolation with subagents

*Treat context as a scarce budget: give each task a fresh window and take back only a short result. You gain focus and parallel work; you pay in coordination and the detail left behind (CCDV-F Domain 6).*

**Before this:** [Long sessions: compaction and context editing](long-sessions-compaction.md) · [Tokens and context windows](tokens-context-windows.md)

```mermaid
flowchart TB
    M["Main agent<br/>plan and synthesis"] -->|"task prompt only"| A["Subagent A<br/>explores, many tokens"]
    M -->|"task prompt only"| B["Subagent B"]
    A -->|"short summary"| M
    B -->|"short summary"| M
```

- **Context is finite with diminishing returns.** As tokens grow, recall of earlier content falls ("context rot"); every token draws on an attention budget. The aim is the smallest set of high-signal tokens.<sup>2</sup>
- **A subagent is a separate agent with its own window.** Its tool calls and results stay inside; only its final message returns to the parent, so reading dozens of files does not bloat the main chat.<sup>1</sup>
- **The parent gets a summary, typically 1,000–2,000 tokens,** even if the subagent used tens of thousands exploring.<sup>2</sup>
- **A fresh start means you must brief it.** A subagent does not get the parent's history, results or system prompt. The only thing passed down is the task prompt, so put file paths, errors and decisions in it.<sup>1</sup>
- **Three more benefits:** parallel work (finish in the time of the slowest), specialised instructions that don't clutter the main prompt, and restricted tools (a reviewer that can only read).<sup>1</sup>
- **Pick the technique by task.** Compaction suits long back-and-forth; note-taking suits iterative work with milestones; multi-agent suits research where parallel exploration pays.<sup>2</sup>
- **Fetch just in time.** Keep light references (paths, links, queries) and load data with tools when needed, instead of pre-loading everything.<sup>2</sup>

**Traps and failure modes**
- **Under-briefed subagent.** It cannot see what you discussed; a vague task prompt gives a vague result.<sup>1</sup>
- **Lossy hand-back.** The parent may summarise the report again; ask explicitly if you need it verbatim.<sup>1</sup>
- **Bloated tool sets.** If a human cannot say which tool fits, the agent cannot either; keep tools minimal.<sup>2</sup>
- **Aggressive compaction** can drop subtle context whose value shows up later.<sup>2</sup>

<details><summary>⊕ Optimisation: structured note-taking</summary>

- The agent writes notes to storage outside the window (a to-do list, a notes file) and reads them back after a context reset, keeping progress across many tool calls.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — Anthropic's own essay · free · ~15 min
- 📘 [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents) — "Benefits" and "What subagents inherit" · free · ~8 min

**Think it through** — an agent must audit 300 files for one risky pattern and report a list. Do you run it in one chat, or have subagents each take a slice? What goes in each task prompt, and what comes back?

**Quiz**

<details><summary>Q1 — What does a subagent send back to its parent?</summary>

Only its final message; intermediate tool calls and results stay inside.<sup>1</sup>
</details>

<details><summary>Q2 — What does a subagent know about the parent's conversation?</summary>

Nothing, apart from what is in the task prompt (and its own system prompt, tools and project instructions).<sup>1</sup>
</details>

<details><summary>Q3 — When does compaction suit better than subagents?</summary>

For tasks with long back-and-forth conversation flow.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Split by slice; each task prompt names its files, the pattern and the output shape; each returns a short findings list; the parent merges them.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents) · official
2. Anthropic — [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · official

---
← [Reducing hallucinations and keeping output consistent](reducing-hallucinations.md) · → [How tool use works: client and server tools](how-tool-use-works.md)
