# Go errors

*Errors are values you check, not exceptions.*

```mermaid
flowchart LR
  F["call"] --> E{"err != nil?"} --> H["handle / return"]
```

- **Go has a built-in error type;** functions such as os.Open return a non-nil error value on failure.<sup>1</sup>
- **Callers check the error and decide:** return it, log it or stop.<sup>1</sup>
- **Guard-clause style:** return early on error so the happy path stays unindented.<sup>2</sup>
- **defer runs cleanup like closing a file when the function returns,** in last-in-first-out order.<sup>2</sup>

**Traps and failure modes**
- **Ignoring returned errors.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Error handling and Go](https://go.dev/blog/error-handling-and-go) — official · free · ~10 min
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~10 min

**Think it through** — a file open fails. What should the function do?

**Quiz**

<details><summary>Q1 — How does Go signal failure?</summary>

A non-nil error value.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Return the error to the caller (and close what was opened).
</details>

**Sources** · checked 2026-12-13
1. Go project — [Error handling and Go](https://go.dev/blog/error-handling-and-go) · official (read 2026-12-13)
2. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)

---
← [Go methods and interfaces](go-methods-interfaces.md) · → [Go generics](go-generics.md)
