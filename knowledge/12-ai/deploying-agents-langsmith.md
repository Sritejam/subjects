# Deploying agents with LangSmith

*Run agents as managed services with monitoring.*

```mermaid
flowchart LR
  C["code"] --> D["deploy"] --> M["monitor"]
```

- **LangSmith covers deploying as well as testing, monitoring and improving agents.**<sup>1</sup>
- **Its agent runtime builds agents with LangSmith Managed Agents, Deep Agents, LangChain and LangGraph.**<sup>1</sup>
- **⚠ deployment mechanics not read.**

**Traps and failure modes**
- **Deploying without evals or tracing.** ⚠ our guidance.

**See it, go deeper**
- 📘 [LangChain docs](https://docs.langchain.com/) — official · free · ~10 min

**Think it through** — what must exist before you deploy an agent?

**Quiz**

<details><summary>Q1 — Which platform feature set?</summary>

Test, deploy, monitor, improve.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Evals and tracing so you can see failures.
</details>

**Sources** · checked 2026-12-13
1. LangChain — [LangChain docs](https://docs.langchain.com/) · official (read 2026-12-13)

---
← [LangSmith: tracing, experiments and online evals](langsmith-tracing-evals.md) · → [Prompt injection and jailbreaks](prompt-injection-jailbreaks.md)
