# Reducing hallucinations and keeping output consistent

*Claude can state things that are wrong or contradict your context. You cannot switch this off, only shrink it with permission to be unsure, grounding in quotes, and checks; and validate anything high-stakes (CCDV-F Domain 6).*

**Before this:** [Prompting best practices](prompting-best-practices.md) · [Sampling and non-determinism](sampling-determinism.md)

```mermaid
flowchart LR
    A["Allow 'I don't know'"] --> B["Quote the source first"]
    B --> C["Answer from quotes only"]
    C --> D["Verify each claim<br/>retract if no quote"]
    D --> E["Compare runs<br/>best-of-N"]
```

- **Hallucination = confident but wrong or off-context text.** It can undermine reliability.<sup>1</sup>
- **Give permission to be unsure.** Tell Claude to say it does not have enough information if the material is missing. This can drastically reduce false statements.<sup>1</sup>
- **Quote first for long documents.** For inputs over 20k tokens, have Claude extract word-for-word quotes, then answer based only on them, citing by number.<sup>1</sup>
- **Make claims auditable.** Ask for a supporting quote per claim; after drafting, have it find a quote for each claim and remove any it cannot support.<sup>1</sup>
- **Restrict knowledge.** Tell it to use only the provided documents, not general knowledge.<sup>1</sup>
- **Compare runs.** Run the same prompt several times (best-of-N); disagreement between runs flags likely hallucinations. Also feed outputs back in for verification (iterative refinement).<sup>1</sup>
- **Specify the format for consistency.** Define the exact output shape; examples beat abstract instructions; retrieval from a fixed knowledge set keeps chatbot answers steady; split complex work into smaller prompts.<sup>2</sup>
- **For guaranteed JSON, use structured outputs**, not prompt tricks.<sup>2</sup>

**Traps and failure modes**
- **Trusting the cure.** The techniques reduce hallucination significantly but do not eliminate it; validate critical information, especially for high-stakes decisions.<sup>1</sup>
- **Prefill for consistency.** Forcing a format by pre-writing the start of the answer is not supported on Claude 4.6+ models; use structured outputs or system instructions.<sup>2</sup>
- **Persona drift.** For role-based apps, set the role in the system prompt to keep character consistent.<sup>2</sup>

<details><summary>⊕ Optimisation: inspect the reasoning</summary>

- When an answer looks wrong, enable thinking with summarized display and read the thinking blocks for faulty logic or assumptions.<sup>1</sup>
</details>

**See it, go deeper**
- 📘 [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) — four short techniques with sample prompts · free · ~5 min
- 📘 [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency) — format, examples, retrieval, chaining · free · ~8 min

**Think it through** — a support bot answers from a 60-page policy PDF and sometimes invents a refund rule. List three changes in order of effort, and say what you would still check by hand.

**Quiz**

<details><summary>Q1 — Name two ways to ground an answer in a long document.</summary>

Extract word-for-word quotes first and answer only from them; require a supporting quote for each claim and retract claims without one.<sup>1</sup>
</details>

<details><summary>Q2 — Do these techniques eliminate hallucinations?</summary>

No. They reduce them; validate critical information.<sup>1</sup>
</details>

<details><summary>Q3 — You need output that always matches a JSON schema. Prompt wording or structured outputs?</summary>

Structured outputs; they guarantee schema compliance.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Cheap: allow "I don't know" and restrict to the policy. Medium: quote the relevant clause first and cite it. Higher: verify claims against quotes, or retrieve only the relevant sections. Still check refund rules by hand.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) · official
2. Anthropic — [Increase output consistency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency) · official

---
← [Long sessions: compaction and context editing](long-sessions-compaction.md) · → [Context isolation with subagents](context-isolation-subagents.md)
