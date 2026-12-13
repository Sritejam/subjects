# Go concurrency: goroutines, channels, select, mutexes

*Goroutines run concurrently; channels and locks coordinate them.*

```mermaid
flowchart LR
  P["producer"] -->|"channel"| W["workers"] -->|"channel"| C["consumer"]
```

- **A pipeline is a series of stages connected by channels,** each a group of goroutines running the same function.<sup>1</sup>
- **The first stage is the source or producer; the last the sink or consumer.**<sup>1</sup>
- **Operations can fail, so pipelines need clean cancellation techniques.**<sup>1</sup>
- **Protect shared data with channel operations or sync / sync/atomic primitives.**<sup>2</sup>

**Traps and failure modes**
- **Leaking goroutines** that never receive a cancel signal.<sup>1</sup>

**See it, go deeper**
- 📘 [Pipelines and cancellation](https://go.dev/blog/pipelines) — official · free · ~10 min
- 📘 [Memory model](https://go.dev/ref/mem) — official · free · ~10 min
- 📘 [Tour: concurrency](https://go.dev/tour/concurrency/1) — official · free · ~10 min

**Think it through** — a consumer stops early. What happens to producers?

**Quiz**

<details><summary>Q1 — What connects pipeline stages?</summary>

Channels.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

They must be cancelled or they leak.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Pipelines and cancellation](https://go.dev/blog/pipelines) · official (read 2026-12-13)
2. Go project — [Memory model](https://go.dev/ref/mem) · official (read 2026-12-13)
3. Go project — [Tour: concurrency](https://go.dev/tour/concurrency/1) · official (read 2026-12-13)

---
← [Go generics](go-generics.md) · → [Go tooling: modules, testing, vet, fmt](go-tooling.md)
