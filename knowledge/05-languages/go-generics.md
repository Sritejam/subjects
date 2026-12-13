# Go generics

*Write one function or type for many types, constrained by what the type must support.*

```mermaid
flowchart LR
  F["one generic function<br/>with a type parameter"] --> U1["[]int"]
  F --> U2["[]string"]
  F --> U3["any type that supports =="]
```

- **A type parameter lets one function work on many types.** The parameter list sits before the normal arguments, and each type parameter has a constraint.<sup>2</sup>
- **A constraint says what the type must support.** The built-in `comparable` allows `==` and `!=`, which is enough to write a function that finds a value in a slice of any comparable type.<sup>2</sup>
- **Generic types too:** a type can be parameterised, for example a singly linked list that holds any kind of value, which is the natural use for generic data structures.<sup>2</sup>
- **Generics arrived after Effective Go was written,** so that document does not cover them.<sup>1</sup>

**Traps and failure modes**
- **Using generics where an interface is clearer.** If the code only needs to call a method, an interface already expresses that; ⚠ this is common Go guidance, not stated in the pages read.
- **Using `==` on an unconstrained type parameter.** The compiler only allows what the constraint guarantees.<sup>2</sup>

<details><summary>⊕ Edge case: what this note does not cover</summary>

- The tour only shows type parameters, the `comparable` constraint and generic types. Custom constraints and type sets are not covered. ⚠ read the Go spec or the generics blog posts before relying on them.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Tour: generics](https://go.dev/tour/generics/1) — official · free · ~10 min (runs code in the browser)
- 📘 [Effective Go (note on age)](https://go.dev/doc/effective_go) — official · free · ~10 min

**Think it through** — you need a function that returns the position of a value in a slice, for slices of numbers, strings and your own struct. What constraint does the function need, and what would break for a struct containing a slice?

**Quiz**

<details><summary>Q1 — Is Effective Go a complete guide today?</summary>

No: it was written before generics, so it does not cover them.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

`comparable`, which allows `==`. A struct containing a slice is not comparable, so it can't be used with that function.<sup>2</sup>
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go (note on age)](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: generics (source text)](https://github.com/golang/website/blob/master/_content/tour/generics.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)

---
← [Go errors](go-errors.md) · → [Go concurrency: goroutines, channels, select, mutexes](go-concurrency.md)
