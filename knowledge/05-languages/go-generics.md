# Go generics

*Write one function for many types, with constraints.*

```mermaid
flowchart LR
  C["constraint"] --> F["generic function"] --> I["instantiated for types"]
```

- **Generics arrived after Effective Go was written,** so that document does not cover them.<sup>1</sup>
- **⚠ generics detail comes from the interactive tour (not readable here); add from the Go spec or blog.**

**Traps and failure modes**
- **Using generics where an interface is clearer.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Effective Go (note on age)](https://go.dev/doc/effective_go) — official · free · ~10 min
- 📘 [Tour: generics](https://go.dev/tour/generics/1) — official · free · ~10 min

**Think it through** — is Effective Go a complete guide today?

**Quiz**

<details><summary>Q1 — What does Effective Go not cover?</summary>

Generics, modules, newer libraries.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

No: it predates generics and modules.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go (note on age)](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: generics](https://go.dev/tour/generics/1) · official (read 2026-12-13)

---
← [Go errors](go-errors.md) · → [Go concurrency: goroutines, channels, select, mutexes](go-concurrency.md)
