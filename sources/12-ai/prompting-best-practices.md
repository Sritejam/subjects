# Sources: Prompting best practices

Record for [knowledge/12-ai/prompting-best-practices.md](../../knowledge/12-ai/prompting-best-practices.md). Not printed in the book.

**Read on 2026-12-13** (live docs page as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | official | `build-with-claude/prompt-engineering/claude-prompting-best-practices.md` (General principles, Long context prompting, Control the format of responses, Migrating away from prefilled responses, Chain complex prompts, Migration considerations) |

**Coverage**
- [1] ✔ be clear and direct; colleague test; numbered steps when order matters · ✔ add context (the "why") · ✔ examples (pointer to [few-shot note](../../knowledge/12-ai/few-shot-prompting.md), one-home rule) · ✔ XML tags, consistent names, nesting · ✔ role in the system prompt · ✔ long data first, query last (up to 30 % better in tests), `<document>` structure, quote first · ✔ format control: say what to do, not what not to do; match prompt style to output style · ✔ prefill removed on the last assistant turn from Claude 4.6 models on (400 error) and its replacements · ⊕ chaining and self-correction · ⊕ model-specific guide table (belongs to the revising-prompts note) · ✗ tool use, thinking, agentic, frontend, vision, medication-dosing sections (own notes: tools, thinking-effort, agents)

**Still needed**
- ⚠ "System vs user placement": the page only says to set the role in the system prompt and to put long documents above the query. A fuller rule (what belongs in system vs user) is not stated there; the Messages API note should cover it.
