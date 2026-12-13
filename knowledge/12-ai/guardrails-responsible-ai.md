# Guardrails and responsible AI

*Layered controls around the model.*

```mermaid
flowchart LR
  I["input checks"] --> M["model"] --> O["output checks"] --> H["human review for high stakes"]
```

- **Anthropic's guardrail guides cover jailbreak mitigation and prompt-leak reduction.**<sup>1,2</sup>
- **Hooks can enforce rules deterministically.**<sup>3</sup>
- **⚠ responsible-AI policy and evaluation guidance not read; add.**

**Traps and failure modes**
- **One guardrail as the only defence.** ⚠ our guidance (defence in depth, see [Security](../10-security/least-privilege-defence-in-depth.md)).

**See it, go deeper**
- 📘 [Mitigate jailbreaks](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) — official · free · ~10 min
- 📘 [Reduce prompt leak](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak) — official · free · ~10 min
- 📘 [Hooks](https://code.claude.com/docs/en/hooks) — official · free · ~10 min

**Think it through** — a high-stakes decision relies on model output. What layer?

**Quiz**

<details><summary>Q1 — Why layers?</summary>

No single control is foolproof.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Human review plus deterministic checks.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Mitigate jailbreaks](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) · official (read 2026-12-13)
2. Anthropic — [Reduce prompt leak](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak) · official (read 2026-12-13)
3. Anthropic — [Hooks](https://code.claude.com/docs/en/hooks) · official (read 2026-12-13)

---
← [Data leakage, PII and prompt leaks](data-leakage-prompt-leaks.md) · → [Fine-tuning: when (not) to](fine-tuning.md)
