# LangSmith: tracing, experiments and online evals

*See every step of an agent run and score it.*

```mermaid
flowchart LR
  A["agent run"] --> T["trace"] --> E["eval / dashboard"]
```

- **LangSmith is a framework-agnostic platform for testing, deploying, monitoring and improving agents.**<sup>1</sup>
- **Traces help debug failures, monitor quality and build datasets to evaluate against.**<sup>2</sup>
- **Tracing can be added with environment variables, framework integrations or the SDK.**<sup>2</sup>
- **Dashboards and alerts track quality.**<sup>2</sup> Compare [Observability](../11-observability/three-signals.md).

**Traps and failure modes**
- **Tracing sensitive prompts** to a third party. ⚠ check data policy.

**See it, go deeper**
- 📘 [LangChain docs](https://docs.langchain.com/) — official · free · ~10 min
- 📘 [LangSmith docs](https://docs.langchain.com/langsmith/home) — official · free · ~10 min

**Think it through** — an agent failed on one user request. What helps find why?

**Quiz**

<details><summary>Q1 — Is LangSmith tied to LangChain?</summary>

No, framework-agnostic.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The trace of that run.
</details>

**Sources** · checked 2026-12-13
1. LangChain — [LangChain docs](https://docs.langchain.com/) · official (read 2026-12-13)
2. LangChain — [LangSmith docs](https://docs.langchain.com/langsmith/home) · official (read 2026-12-13)

---
← [Debugging: model output or integration?](debugging-llm-apps.md) · → [Deploying agents with LangSmith](deploying-agents-langsmith.md)
