# Structured outputs

*Get JSON that matches your schema, or tool inputs that are always valid.*

```mermaid
flowchart LR
  S["JSON schema"] --> M["Claude"] --> J["valid JSON"]
```

- **Two features: JSON outputs (output_config.format) and strict tool use (strict: true).**<sup>1</sup>
- **JSON outputs return a response in a specific format,** for example extraction from text or images.<sup>1</sup>
- **Strict tool use guarantees schema validation on tool names and inputs.**<sup>1,2</sup>
- **Without them Claude can produce malformed JSON or invalid tool inputs** that break applications.<sup>1</sup>

**Traps and failure modes**
- **Assuming every JSON Schema feature works:** there is a supported subset.<sup>2</sup>

**See it, go deeper**
- 📘 [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) — official · free · ~10 min
- 📘 [Strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) — official · free · ~10 min

**Think it through** — your parser crashes on occasional malformed model JSON. Fix?

**Quiz**

<details><summary>Q1 — Two features?</summary>

JSON outputs and strict tool use.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Use structured outputs (schema-constrained).
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) · official (read 2026-12-13)
2. Anthropic — [Strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) · official (read 2026-12-13)

---
← [SDKs over REST, streaming and connections](sdks-streaming.md) · → [Validating and parsing model output](validating-model-output.md)
