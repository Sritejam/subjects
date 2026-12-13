# Sources: Long sessions: compaction and context editing

Record for [knowledge/12-ai/long-sessions-compaction.md](../../knowledge/12-ai/long-sessions-compaction.md). Not printed in the book.

**Read on 2026-12-13** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Compaction overview](https://platform.claude.com/docs/en/build-with-claude/compaction) | official | `build-with-claude/compaction.md` (whole page: what it does, the comparison table, options) |
| 2 | [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) | official | `build-with-claude/context-editing.md` (Overview, Server-side strategies, caching, configuration table, "When to use compaction") |

**Coverage**
- [1] ✔ compaction = server-written summary replaces older turns, keeps context small because quality degrades as a conversation grows · ✔ three ways (on demand, at a token threshold, your own summarizer) and who decides when · ✔ both compaction kinds are beta · ⊕ keep-recent-turns, background, preserved-thinking, custom summary prompt, compact again (named only; detail pages not read) · ✗ beta headers and platform tables (change often)
- [2] ✔ context editing clears chosen content by rule; compaction is the primary strategy, context editing for finer control · ✔ tool result clearing, thinking block clearing · ✔ applied server-side, client keeps full history · ✔ cache interaction · ⊕ config options (`trigger` 100,000 tokens, `keep` 3, `clear_at_least`, `exclude_tools`, `clear_tool_inputs`) · ✔ good and poor fits for compaction · ✗ client-side SDK compaction details, memory-tool pairing, per-model thinking defaults table

**Still needed**
- ⚠ The detail pages of compaction on demand and at a token threshold (trigger values, loop, limits) were not read; only the overview was.
- ⚠ Generic "context drift and bloat" explanation beyond the one-line quality-degrades statement; the context-engineering article is read for the subagents note.
