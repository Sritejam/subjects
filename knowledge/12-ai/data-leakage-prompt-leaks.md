# Data leakage, PII and prompt leaks

*Assume anything in a prompt can come out.*

```mermaid
flowchart LR
  S["secret in prompt"] --> M["model"] --> L["leak"]
```

- **Prompt leaks can expose information you expect to be hidden in your prompt.**<sup>1</sup>
- **No method is foolproof, but separating context from queries and other strategies reduce risk.**<sup>1</sup>
- **Use leak-resistant techniques only when absolutely necessary:** they can make the task harder and degrade performance.<sup>1</sup>

**Traps and failure modes**
- **Putting secrets or personal data in the system prompt.** ⚠ our guidance; keep them server-side.

**See it, go deeper**
- 📘 [Reduce prompt leak](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak) — official · free · ~10 min

**Think it through** — is the system prompt secret?

**Quiz**

<details><summary>Q1 — Foolproof?</summary>

No.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Assume it can leak; keep secrets out.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Reduce prompt leak](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak) · official (read 2026-12-13)

---
← [Prompt injection and jailbreaks](prompt-injection-jailbreaks.md) · → [Guardrails and responsible AI](guardrails-responsible-ai.md)
