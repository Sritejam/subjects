# Sources: Reducing hallucinations and keeping output consistent

Record for [knowledge/12-ai/reducing-hallucinations.md](../../knowledge/12-ai/reducing-hallucinations.md). Not printed in the book.

**Read on 2026-12-13** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) | official | `test-and-evaluate/strengthen-guardrails/reduce-hallucinations.md` (whole page) |
| 2 | [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency) | official | `test-and-evaluate/strengthen-guardrails/increase-consistency.md` (headings, tip, prefill note, examples, retrieval, chaining, character) |

**Coverage**
- [1] ✔ allow "I don't know" · ✔ direct quotes first for long documents (>20k tokens) · ✔ cite and verify each claim, retract if unsupported · ✔ best-of-N comparison · ⊕ chain-of-thought review via summarized thinking · ⊕ iterative refinement · ✔ restrict to provided documents · ✔ "reduce, not eliminate"
- [2] ✔ specify the exact output format · ✔ structured outputs for guaranteed schema · ✔ prefill not supported on Claude 4.6+ · ✔ constrain with examples · ✔ retrieval for fixed context · ✔ chain prompts · ⊕ keep Claude in character (system-prompt role)

**Still needed**
- ⚠ Why models hallucinate (cause): the pages describe it only as text that is "factually incorrect or inconsistent with the given context".
