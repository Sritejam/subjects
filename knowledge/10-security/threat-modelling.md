# Threat modelling

*Ask "what can go wrong?" before building, with a structured, repeatable process.*

```mermaid
flowchart LR
  M["model the system"] --> T["identify threats"] --> R["decide responses"]
```

- **Threat modelling is a structured, repeatable process** to gain actionable insight into a system's security characteristics.<sup>1</sup>
- **It models the system, identifies applicable threats, and determines responses.**<sup>1</sup>
- **It analyses the system from an adversary's perspective,** focusing on how an attacker could exploit it.<sup>1</sup>

**Traps and failure modes**
- **Doing it once at the end** instead of during design. ⚠ our guidance.

**See it, go deeper**
- 📘 [Threat modeling cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — a new feature lets users upload images. What do you ask first?

**Quiz**

<details><summary>Q1 — What are the three parts?</summary>

Model, identify threats, decide responses.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

What can an attacker do with uploads, and how will we respond?
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Threat modeling cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
→ [Least privilege and defence in depth](least-privilege-defence-in-depth.md)
