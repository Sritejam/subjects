# Sources: Thinking and effort

Record for [knowledge/12-ai/thinking-effort.md](../../knowledge/12-ai/thinking-effort.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) | official | `build-with-claude/thinking.md` (intro, How thinking works, Configuring thinking table, Summarized thinking, Thinking and effort) |
| 2 | [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) | official | `build-with-claude/effort.md` (How effort works, levels table, Recommended levels, Effort with thinking) |
| 3 | [Models overview](https://platform.claude.com/docs/en/models/overview) | official | `models/overview.md` (Thinking row note on extended thinking) |

**Coverage**
- [1] ✔ what thinking is and that it is billed as output and counts toward `max_tokens` · ✔ thinking blocks come before text · ✔ per-model config table (4 rows used) · ✔ summarized thinking: billed for full tokens · ✔ pick-the-control rules (effort vs thinking vs `max_tokens`) · ⊕ signatures / passing blocks back · ✗ interleaved thinking, tool use, encryption, redacted blocks, display, streaming thinking (tools / streaming / agents notes later) · ✗ steering page (`thinking-steering-and-cost`, not read ⚠)
- [2] ✔ five levels, descriptions, defaults · ✔ effort is a behavioural signal, not a budget · ✔ affects all output tokens · ✔ default = omitted · ⊕ Fable 5.2 / Opus 5.5 advice (start `high`/`medium`, sweep on evals, large `max_tokens`) · ⊕ mid-conversation effort keeps the cache · ✗ other models' per-model advice
- [3] ✔ extended thinking = manual `enabled` + `budget_tokens`, deprecated on Opus 4.6 / Sonnet 4.6, not accepted on later models

**Still needed**
- ⚠ Minimum / maximum `budget_tokens` and how legacy extended thinking behaves: the extended-thinking page was not read.
- ⚠ Exact latency / cost change per effort level (the steering page has a per-level table; not read).
