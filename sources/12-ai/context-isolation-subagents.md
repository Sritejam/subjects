# Sources: Context isolation with subagents

Record for [knowledge/12-ai/context-isolation-subagents.md](../../knowledge/12-ai/context-isolation-subagents.md). Not printed in the book.

**Read on 2026-12-13** (live pages; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents) | official | "Benefits of using subagents", "What subagents inherit" |
| 2 | [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | official (Anthropic engineering blog) | context rot, "smallest set of high-signal tokens", just-in-time retrieval, long-horizon techniques |

**Coverage**
- [1] ✔ four benefits (context isolation, parallelism, specialised instructions, tool restrictions) · ✔ only the final message returns · ✔ a subagent starts fresh; only the Agent tool's prompt string passes down · ✔ what it does and doesn't receive · ⊕ output scanning · ✗ code definitions, config table
- [2] ✔ context rot, finite attention budget · ✔ smallest high-signal set · ✔ just-in-time retrieval · ✔ compaction, note-taking, subagents and when each fits · ✔ subagents return ~1,000-2,000 tokens · ✗ position-encoding detail

**Still needed**
- ⚠ Forks (subagent that inherits the conversation) only mentioned; details live on the sub-agents page, not read.
