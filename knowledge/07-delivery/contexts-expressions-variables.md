# Contexts, expressions and variables

*Contexts are objects of run information; expressions read them; and what is available depends on when it is evaluated.*

```mermaid
flowchart LR
  C["context: github, env, secrets, matrix"] --> E["expression"] --> U["if: / values"]
```

- **A context is an object of properties** (strings or objects); the matrix context is only filled for matrix jobs.<sup>1</sup>
- **Default environment variables exist only on the runner;** most contexts can be used anywhere, including before a job reaches a runner.<sup>1</sup>
- **An expression combines literals, context references and functions with operators,** commonly in if conditions (where the wrapper can be omitted).<sup>2</sup>
- **Treat github context values like titles, bodies and branch names as untrusted** input.<sup>3</sup>

**Traps and failure modes**
- **Putting secrets into expressions that are echoed or logged.** ⚠ our guidance; see [Secrets](secrets-variables.md).

**See it, go deeper**
- 📘 [Contexts](https://docs.github.com/en/actions/concepts/workflows-and-actions/contexts) — when to use contexts · free · ~10 min
- 📘 [Expressions](https://docs.github.com/en/actions/concepts/workflows-and-actions/expressions) — if conditions · free · ~5 min

**Think it through** — a step must run only on the main branch. Which two things do you need?

**Quiz**

<details><summary>Q1 — Where are default env vars available?</summary>

Only on the runner.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An if condition (expression) reading the github context's ref.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Contexts](https://docs.github.com/en/actions/concepts/workflows-and-actions/contexts) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Expressions](https://docs.github.com/en/actions/concepts/workflows-and-actions/expressions) · official (read from github/docs source, commit 9fb6558)
3. GitHub Docs — [Script injections](https://docs.github.com/en/actions/concepts/security/script-injections) · official (read from github/docs source, commit 9fb6558)

---
← [Matrix strategies](matrix-strategies.md) · → [Passing data: outputs, artifacts, caching, job summaries](passing-data-artifacts-cache.md)
