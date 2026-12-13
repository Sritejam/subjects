# LLM application risks

*Prompt injection and friends: a Top 10 for generative AI.*

```mermaid
flowchart LR
  I["untrusted input"] --> M["LLM app"] --> A["actions and data"]
```

- **The OWASP GenAI Security Project grew from the Top 10 for LLM applications** and documents risks of generative AI.<sup>1</sup>
- **The latest Top 10 for LLM is published at genai.owasp.org.**<sup>1</sup>
- **⚠ individual risk entries not yet read; add them (see [Safety](../12-ai/README.md)).**

**Traps and failure modes**
- **Giving agents broad tools without limits.** ⚠ our guidance.

**See it, go deeper**
- 📘 [OWASP Top 10 for LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — cheat sheet · free · ~10 min

**Think it through** — a chatbot reads emails containing hidden instructions. Which class of risk?

**Quiz**

<details><summary>Q1 — Where is the latest list?</summary>

genai.owasp.org.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Prompt injection. ⚠ confirm on the LLM Top 10 page.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [OWASP Top 10 for LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) · official / community standard (read 2026-12-13)

---
← [SSRF](ssrf.md) · → [Secrets management](secrets-management.md)
