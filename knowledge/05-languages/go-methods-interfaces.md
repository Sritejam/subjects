# Go methods and interfaces

*Behaviour attached to types; interfaces satisfied implicitly.*

```mermaid
flowchart LR
  T["type + methods"] --> I["interface"]
```

- **By convention a one-method interface is named for the method plus -er** (e.g. Reader).<sup>1</sup>
- **Getters omit "Get":** an owner field has a method Owner, and a setter SetOwner.<sup>1</sup>
- **⚠ implicit interface satisfaction and embedding: not read from a readable source.**

**Traps and failure modes**
- **Huge interfaces.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~10 min
- 📘 [Tour: methods and interfaces](https://go.dev/tour/methods/1) — official · free · ~10 min

**Think it through** — what name for a one-method interface Write?

**Quiz**

<details><summary>Q1 — Naming convention?</summary>

Method name plus -er.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Writer.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: methods and interfaces](https://go.dev/tour/methods/1) · official (read 2026-12-13)

---
← [Go data: pointers, structs, slices, maps](go-data.md) · → [Go errors](go-errors.md)
