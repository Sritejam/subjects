# Validating and parsing model output

*Even typed output still needs checks for meaning.*

```mermaid
flowchart LR
  O["model output"] --> V["validate"] --> U["use or retry"]
```

- **Structured outputs reduce malformed JSON and invalid tool inputs.**<sup>1</sup>
- **Schema validity is not truth:** values can still be wrong, so validate meaning and handle refusals (see [Refusals](refusals-fallback.md)). ⚠ our guidance.
- **Treat tool results and outputs as untrusted data** where they come from outside. See [Prompt injection](prompt-injection-jailbreaks.md).

**Traps and failure modes**
- **Trusting valid JSON as correct data.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — official · free · ~10 min

**Think it through** — JSON validates but the price is negative. What failed?

**Quiz**

<details><summary>Q1 — Does schema validity mean correctness?</summary>

No.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Semantic validation, which schemas alone do not do.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) · official (read 2026-12-13)

---
← [Structured outputs](structured-outputs.md) · → [Files, PDFs and images](files-pdfs-images.md)
