# Sources: Revising prompts and per-model differences

Record for [knowledge/12-ai/revising-prompts-models.md](../../knowledge/12-ai/revising-prompts-models.md). Not printed in the book.

**Read on 2026-12-13** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | official | "Model-specific guidance" table, "General principles" intro, "Migration considerations" |
| 2 | [Prompting Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) | official | intro, "Calibrate effort", "Prompts written for thinking disabled", "Unattended agentic runs" |

**Coverage**
- [1] ✔ every current model has its own prompting page; read yours first · ✔ a technique that names a model was measured on that model: test on your own evals · ✔ migration list: be specific, request extras explicitly, adaptive thinking and effort replace `budget_tokens` (400 error on 4.7+), prefill unsupported, reduce anti-laziness prompting, pass thinking blocks back unchanged · ✗ the per-model details of the other eight guides (not read; the table only)
- [2] ✔ start from "the section that matches what you observe" · ✔ effort default `medium` on Opus 5.5 (Opus 5: `high`); set it explicitly and test levels · ✔ `max_tokens` must leave room for thinking · ✔ lowering effort reduces thinking more reliably than prompt instructions · ⊕ changing top-level effort invalidates the cache; per-message effort (beta) keeps it · ✔ thinking disabled returns 400 on Opus 5.5 · ✔ text-only end of turn is a report, not proof the task is done (unattended loops) · ✗ safeguard refusals, progress updates, frontend, vision sections

**Still needed**
- ⚠ Prompt-revision process in general (iterate against a test set): the "develop tests" page was not read; this note only says "test on your own evals".
