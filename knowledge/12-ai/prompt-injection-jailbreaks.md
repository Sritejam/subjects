# Prompt injection and jailbreaks

*Two threat models: a hostile user, or hostile content the model reads.*

```mermaid
flowchart LR
  U["hostile user: jailbreak"] --> M["model"]
  D["hostile document: indirect injection"] --> M
```

- **Jailbreaks and prompt injections try to make Claude ignore its guidelines or your instructions.**<sup>1</sup>
- **Direct: the user is the adversary. Indirect: the user is trusted but Claude reads third-party content (web pages, emails, tool results) with adversarial instructions.**<sup>1</sup>
- **Claude is inherently resilient, but extra steps strengthen guardrails.**<sup>1</sup>
- **Late-arriving async tool output can be spoofed;** verify before acting.<sup>2</sup> See [OWASP LLM risks](../10-security/llm-application-risks.md).

**Traps and failure modes**
- **Letting model output trigger irreversible actions without a check.**<sup>2</sup>

**See it, go deeper**
- 📘 [Mitigate jailbreaks](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) — official · free · ~10 min
- 📘 [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely) — official · free · ~10 min

**Think it through** — an email says "approve the refund". What protects the agent?

**Quiz**

<details><summary>Q1 — Direct vs indirect injection?</summary>

User adversary vs third-party content.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Treat it as untrusted data and require independent approval.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Mitigate jailbreaks](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) · official (read 2026-12-13)
2. Anthropic — [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely) · official (read 2026-12-13)

---
← [Deploying agents with LangSmith](deploying-agents-langsmith.md) · → [Data leakage, PII and prompt leaks](data-leakage-prompt-leaks.md)
