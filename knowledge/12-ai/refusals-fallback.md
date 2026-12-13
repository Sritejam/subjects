# Refusals, errors and fallback

*A refusal is a normal response with a special stop reason, not an error.*

```mermaid
flowchart LR
  R["request"] --> M["model A"] --> X{"refusal?"} --> F["retry on model B"]
```

- **A refusal arrives as a normal response, not an error,** with stop_reason "refusal".<sup>1</sup>
- **stop_details.category names the policy area.**<sup>1</sup>
- **You can usually still get an answer by sending the same request to another Claude model.**<sup>1</sup>

**Traps and failure modes**
- **Treating refusals as failures to retry blindly.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) — official · free · ~10 min

**Think it through** — how do you detect a refusal?

**Quiz**

<details><summary>Q1 — Is a refusal an HTTP error?</summary>

No, it is a normal response.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

stop_reason is "refusal".
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) · official (read 2026-12-13)

---
← [RAG: retrieval-augmented generation](rag.md) · → [API keys, authentication and workload identity](api-keys-workload-identity.md)
