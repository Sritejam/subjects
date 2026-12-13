# Concurrency models: threads, goroutines, async

*Many things in flight: OS threads, light goroutines, or event loops.*

```mermaid
flowchart LR
  T["OS threads"] --- G["goroutines"] --- A["async tasks"]
```

- **Go programs that modify data accessed by several goroutines must serialise access,** using channels or sync primitives.<sup>1</sup>
- **A data race is a write concurrent with another access to the same location,** unless all are atomic.<sup>1</sup>
- **Data-race-free Go programs behave sequentially consistently.**<sup>1</sup>
- **Python's GIL limits one thread at a time executing bytecode** on most builds, so async or processes are used for scale.<sup>2</sup> ⚠ async detail not read.

**Traps and failure modes**
- **Shared mutable state without synchronisation.**<sup>1</sup>

**See it, go deeper**
- 📘 [Go memory model](https://go.dev/ref/mem) — official · free · ~10 min
- 📘 [Python GIL glossary](https://docs.python.org/3/glossary.html#term-global-interpreter-lock) — official · free · ~10 min

**Think it through** — two goroutines increment a counter. What is needed?

**Quiz**

<details><summary>Q1 — What is a data race?</summary>

Unsynchronised concurrent access with a write.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Synchronisation: a mutex, a channel or atomics.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Go memory model](https://go.dev/ref/mem) · official (read 2026-12-13)
2. Python docs — [Python GIL glossary](https://docs.python.org/3/glossary.html#term-global-interpreter-lock) · official (read 2026-12-13)

---
← [Why memory shows up as stalls, leaks and scaling limits](memory-stalls-leaks-scaling.md) · → [Go basics: packages, functions, types, control flow](go-basics.md)
