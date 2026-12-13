# Go concurrency: goroutines, channels, select, mutexes

*Goroutines run concurrently; channels pass values between them, and a mutex guards state they share.*

```mermaid
flowchart LR
  G1["goroutine A"] -- "ch <- v (blocks until received)" --> C(("channel"))
  C -- "v := <-ch" --> G2["goroutine B"]
  G3["goroutine"] -. "select: first ready case" .-> C
```

- **A goroutine is a lightweight thread managed by the Go runtime,** started with the `go` keyword. The arguments are evaluated in the current goroutine; the call runs in the new one.<sup>3</sup>
- **Goroutines share one address space,** so shared memory must be synchronised; the `sync` package helps, but other primitives often make it unnecessary.<sup>3</sup>
- **A channel is a typed conduit** for sending and receiving values with `<-`. It must be created with `make`, and by default a send and a receive block until the other side is ready, which synchronises goroutines without explicit locks.<sup>3</sup>
- **Buffered channels** block a send only when the buffer is full and a receive only when it is empty.<sup>3</sup>
- **Closing tells receivers there is nothing more.** A receiver can test for closure with the second value of a receive, and a `range` loop over a channel ends when it is closed. Only the sender should close, never the receiver; sending on a closed channel panics, and channels often needn't be closed at all.<sup>3</sup>
- **`select` waits on several channel operations** and runs the first ready case (random if several are ready). A `default` case runs when none is ready, giving a non-blocking attempt.<sup>3</sup>
- **`sync.Mutex` gives mutual exclusion** (`Lock` and `Unlock`) when goroutines don't need to communicate, only to avoid touching one variable at the same time; `defer` makes sure it is unlocked.<sup>3</sup>
- **A pipeline is a series of stages connected by channels,** each a group of goroutines running the same function; the first stage is the source or producer, the last the sink or consumer.<sup>1</sup>
- **Pipelines need clean cancellation,** because operations can fail or the consumer can stop early.<sup>1</sup>
- **Protect shared data with channel operations or the `sync` and `sync/atomic` primitives;** the memory model defines when one goroutine's writes are visible to another.<sup>2</sup>

**Traps and failure modes**
- **Leaking goroutines** that never receive a cancel signal and block forever on a send or receive.<sup>1</sup>
- **Maps are not safe for concurrent use,** so a shared map needs a mutex (or a different design).<sup>3</sup>
- **Closing from the receiving side,** or sending after close, panics.<sup>3</sup>
- **Unbuffered send with no receiver** blocks forever; a buffer only delays the problem.<sup>3</sup>

<details><summary>⊕ Optimisation: channels versus mutexes</summary>

- Use channels when goroutines must communicate or hand over ownership of data; use a mutex when several goroutines just guard shared state. The tour presents both and the memory model covers both.<sup>2,3</sup>
</details>

**See it, go deeper**
- 📘 [Pipelines and cancellation](https://go.dev/blog/pipelines) — official · free · ~15 min
- 📘 [The Go memory model](https://go.dev/ref/mem) — official · free · ~20 min
- 📘 [Tour: concurrency](https://go.dev/tour/concurrency/1) — official · free · ~30 min (runs code in the browser)

**Think it through** — a pipeline has a producer, a worker and a consumer. The consumer stops after the first error. What happens to the producer and worker goroutines, and what must the design add so they exit?

**Quiz**

<details><summary>Q1 — What does a send on an unbuffered channel do?</summary>

It blocks until another goroutine receives.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

They block forever on their sends and leak; add a cancellation signal (such as a done channel) that every stage selects on so they can exit.<sup>1</sup>
</details>

<details><summary>Q3 — Who should close a channel?</summary>

The sender, only when receivers must be told no more values will come.<sup>3</sup>
</details>

<details><summary>Q4 — When would you choose a mutex over a channel?</summary>

When goroutines need no communication, only exclusive access to a shared variable.<sup>3</sup>
</details>

**Sources** · checked 2026-12-13
1. Go project — [Pipelines and cancellation](https://go.dev/blog/pipelines) · official (read 2026-12-13)
2. Go project — [The Go memory model](https://go.dev/ref/mem) · official (read 2026-12-13)
3. Go project — [Tour: concurrency (source text)](https://github.com/golang/website/blob/master/_content/tour/concurrency.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)

---
← [Go generics](go-generics.md) · → [Go tooling: modules, testing, vet, fmt](go-tooling.md)
