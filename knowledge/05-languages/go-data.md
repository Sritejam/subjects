# Go data: pointers, structs, slices, maps

*Zero values that work, and references you must understand.*

```mermaid
flowchart LR
  S["struct"] --- SL["slice"] --- M["map"] --- P["pointer"]
```

- **Design types so the zero value is usable,** for example sync.Mutex zero value is an unlocked mutex.<sup>1</sup>
- **Returning the address of a local variable is fine;** the storage survives.<sup>1</sup>
- **Slices, maps and pointers:** ⚠ the details come from the interactive tour, not readable here.

**Traps and failure modes**
- **Assuming slices copy data.** ⚠ detail not read.

**See it, go deeper**
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~10 min
- 📘 [Tour: more types](https://go.dev/tour/moretypes/1) — official · free · ~10 min

**Think it through** — why is "zero value usable" a design goal?

**Quiz**

<details><summary>Q1 — Zero value of sync.Mutex?</summary>

Unlocked.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

No constructor needed; safer defaults.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: more types](https://go.dev/tour/moretypes/1) · official (read 2026-12-13)

---
← [Go basics: packages, functions, types, control flow](go-basics.md) · → [Go methods and interfaces](go-methods-interfaces.md)
