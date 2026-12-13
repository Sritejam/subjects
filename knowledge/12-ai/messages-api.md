# The Messages API: roles, turns and stop reasons

*You send turns; the response says why the model stopped.*

```mermaid
flowchart LR
  U["user turn"] --> API["Messages API"] --> A["assistant turn + stop_reason"]
```

- **Every response includes a stop_reason** saying why Claude stopped.<sup>1</sup>
- **Check it to decide whether to use the response, continue, retry or fall back.**<sup>1</sup>
- **Values include end_turn, tool_use and refusal.**<sup>1,2</sup>
- **Sampling parameters temperature, top_p, top_k are not supported on newer models** and return an error if set.<sup>3</sup>

**Traps and failure modes**
- **Ignoring stop_reason** and treating every reply as complete.<sup>1</sup>

**See it, go deeper**
- 📘 [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) — official · free · ~10 min
- 📘 [Stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) — official · free · ~10 min

**Think it through** — a reply is cut off mid-sentence. Which field tells you why?

**Quiz**

<details><summary>Q1 — What does stop_reason tool_use mean?</summary>

Claude wants you to run a tool.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

stop_reason (e.g. max tokens).
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) · official (read 2026-12-13)
2. Anthropic — [Stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) · official (read 2026-12-13)

---
← [Claude on cloud platforms](claude-on-cloud-platforms.md) · → [SDKs over REST, streaming and connections](sdks-streaming.md)
