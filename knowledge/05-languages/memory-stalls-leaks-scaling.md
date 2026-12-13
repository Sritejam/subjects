# Why memory shows up as stalls, leaks and scaling limits

*GC trades CPU against memory; threads and locks limit scaling.*

```mermaid
flowchart LR
  A["more allocation"] --> G["more GC work"] --> S["CPU + latency"]
```

- **GC has a fundamental time/space trade-off:** collect more often and use less memory, and vice versa.<sup>1</sup>
- **GOGC sets the trade-off between GC CPU and memory** via a target heap size above the live heap.<sup>1</sup>
- **Values that escape to the heap add GC work;** the guide shows how to find and reduce them.<sup>1</sup>
- **Python's GIL means only one OS thread holds the interpreter at a time** on most builds, which limits CPU-bound threads.<sup>2</sup>
- **Go diagnostics offer profiling, tracing, debugging and runtime statistics** to find memory and latency problems.<sup>3</sup>

**Traps and failure modes**
- **Guessing instead of profiling.**<sup>3</sup>

**See it, go deeper**
- 📘 [Go GC guide](https://go.dev/doc/gc-guide) — official · free · ~10 min
- 📘 [Python GIL glossary](https://docs.python.org/3/glossary.html#term-global-interpreter-lock) — official · free · ~10 min
- 📘 [Go diagnostics](https://go.dev/doc/diagnostics) — official · free · ~10 min

**Think it through** — a Go service's memory doubles at each GC cycle. What knob and what trade-off?

**Quiz**

<details><summary>Q1 — Which tools find memory cost?</summary>

Profiling.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

GOGC: lower it to use less memory at the cost of more CPU.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Go GC guide](https://go.dev/doc/gc-guide) · official (read 2026-12-13)
2. Python docs — [Python GIL glossary](https://docs.python.org/3/glossary.html#term-global-interpreter-lock) · official (read 2026-12-13)
3. Go project — [Go diagnostics](https://go.dev/doc/diagnostics) · official (read 2026-12-13)

---
← [Memory management compared: GC, reference counting, ownership](memory-management-compared.md) · → [Concurrency models: threads, goroutines, async](concurrency-models.md)
