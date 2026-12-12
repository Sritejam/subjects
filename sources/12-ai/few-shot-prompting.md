# Sources: Zero-, one- and few-shot prompting

Record for [knowledge/12-ai/few-shot-prompting.md](../../knowledge/12-ai/few-shot-prompting.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | official | `build-with-claude/prompt-engineering/claude-prompting-best-practices.md` (Be clear and direct, Use examples effectively, Structure prompts with XML tags, thinking tips) |
| 2 | [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | official | see [prompt-caching.md source record](prompt-caching.md) ("especially useful for prompts with many examples") |
| 3 | [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) | official | see [tokens-context-windows.md source record](tokens-context-windows.md) (examples count toward the window) |

**Coverage**
- [1] ✔ "few-shot or multishot" = a few well-crafted examples; improves accuracy and consistency · ✔ examples are among the most reliable ways to steer format, tone, structure · ✔ relevant, diverse, structured (`<example>`, `<examples>`) · ✔ 3–5 examples · ✔ clear and direct instructions (the no-example baseline) · ✔ colleague test · ⊕ examples shape thinking (problem, method, answer) · ⊕ ask Claude to review or generate examples · ⊕ manual chain of thought when thinking is off, `<answer>` tags · ✗ model-specific prompting guides (Domain 6 notes)
- [2][3] ✔ examples cost input tokens each request; caching helps; count toward the window

**Still needed**
- ⚠ Definitions of "zero-shot" and "one-shot": the docs read use only "few-shot or multishot". The note gives them from general usage and marks them ⚠.
- ⚠ The dedicated "Use examples (multishot prompting)" page of the older docs was not found in llms.txt; Domain 6 note will cover prompt design in depth.
