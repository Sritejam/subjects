# Memory management compared: GC, reference counting, ownership

*Three ways to know when memory can be reused.*

```mermaid
flowchart LR
  G["garbage collector"] --- R["reference counting + cycle collector"] --- O["ownership (compile-time rules)"]
```

- **Languages split into garbage collection, manual allocation, and Rust's ownership,** where compiler-checked rules manage memory.<sup>1</sup>
- **Rust's ownership features do not slow the program at run time.**<sup>1</sup>
- **Go arranges storage for you:** values live on the stack when the compiler can know their lifetime, otherwise they escape to the heap.<sup>2</sup>
- **Python uses reference counting supplemented by a cycle-collecting garbage collector;** you may disable it if you create no reference cycles.<sup>3</sup>

**Traps and failure modes**
- **Assuming GC means memory problems vanish:** you still pay in CPU and memory (see [next note](memory-stalls-leaks-scaling.md)).<sup>2</sup>

**See it, go deeper**
- 📘 [Rust: What is ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) — official · free · ~10 min
- 📘 [Go GC guide](https://go.dev/doc/gc-guide) — official · free · ~10 min
- 📘 [Python gc module](https://docs.python.org/3/library/gc.html) — official · free · ~10 min

**Think it through** — which approach avoids runtime pauses entirely, and what does it cost?

**Quiz**

<details><summary>Q1 — Why does Python also have a GC?</summary>

To free reference cycles that counting cannot.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Ownership: no run-time collector, but you satisfy compiler rules.
</details>

**Sources** · checked 2026-12-13
1. Rust project — [Rust: What is ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) · official (read 2026-12-13)
2. Go project — [Go GC guide](https://go.dev/doc/gc-guide) · official (read 2026-12-13)
3. Python docs — [Python gc module](https://docs.python.org/3/library/gc.html) · official (read 2026-12-13)

---
→ [Why memory shows up as stalls, leaks and scaling limits](memory-stalls-leaks-scaling.md)
