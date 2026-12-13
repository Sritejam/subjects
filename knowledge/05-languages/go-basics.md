# Go basics: packages, functions, types, control flow

*A small language with strong conventions: one loop keyword, explicit conversions, and visibility decided by a capital letter.*

```mermaid
flowchart LR
  P["package main"] --> I["imports"] --> F["functions<br/>(multiple results)"] --> V["variables and types<br/>(zero values, explicit conversion)"] --> C["control flow<br/>for, if, switch, defer"]
```

- **Go is open source and focuses on simplicity, reliability and efficiency** for building software at scale.<sup>1</sup>
- **Every program is made of packages and starts in package `main`.** By convention a package's name is the last element of its import path.<sup>2</sup>
- **A name is exported (visible outside its package) if it starts with a capital letter.** Only exported names are reachable from other packages.<sup>1,2</sup>
- **Types come after names, and a function can return several results.** Consecutive parameters of one type can share it. Named results are variables at the top of the function; a bare `return` returns them, which is fine in short functions and hurts readability in long ones.<sup>2</sup>
- **Two ways to declare variables.** `var` works anywhere and may carry a type or an initializer; `:=` is the short form and works only inside functions.<sup>2</sup>
- **Zero values instead of uninitialised memory.** A variable with no initializer is 0, `false` or `""`.<sup>2</sup>
- **Use `int` unless you have a reason not to.** It is 32 or 64 bits depending on the platform; sized and unsigned types are for specific needs.<sup>2</sup>
- **Conversions are always explicit.** Assigning between different types needs `T(v)`, unlike C. A new variable's type is inferred from its right-hand side; an untyped numeric constant becomes `int`, `float64` or `complex128`.<sup>2</sup>
- **Constants** use `const`, cannot use `:=`, and numeric constants are high-precision untyped values that take the type their context needs.<sup>2</sup>
- **There is one loop keyword, `for`.** It covers the classic three-part loop, a "while" (condition only) and the infinite loop (nothing); no parentheses, braces always required.<sup>3</sup>
- **`if` and `switch` can start with a short statement** whose variables live only in that statement (and its `else`). A `switch` runs only the chosen case (no fall-through, no `break` needed), cases need not be constants, and a switch with no condition is a tidy if-else chain.<sup>3</sup>
- **`defer` postpones a call until the surrounding function returns.** Arguments are evaluated at once; deferred calls run last-in, first-out.<sup>3</sup>
- **gofmt decides layout, and idiomatic Go is not translated C++ or Java.**<sup>1</sup>

**Traps and failure modes**
- **Expecting implicit numeric conversion.** Mixing an `int` and a `float64` is a compile error until you convert.<sup>2</sup>
- **Naked returns in long functions** hide what is being returned.<sup>2</sup>
- **A lowercase name you can't reach** from another package: exported means capitalised, nothing else controls visibility.<sup>2</sup>
- **Expecting `switch` to fall through** like C or Java; it doesn't.<sup>3</sup>

<details><summary>⊕ Prereq: what a "package" and an "import path" are</summary>

- A package is a folder of Go files that share one `package` name; an import path says where to find it (for example `math/rand`), and the code then uses the package name (`rand`).<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Tour: basics](https://go.dev/tour/basics/1) — official · free · ~25 min (runs code in the browser)
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~30 min

**Think it through** — a teammate's function `ComputeTotal` is called from another package and works, but their helper `parseLine` can't be called there. Without opening any config, what rule explains it, and how would they make the helper available?

**Quiz**

<details><summary>Q1 — How does Go decide what is public?</summary>

A name starting with a capital letter is exported; lowercase names are private to the package.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Visibility is by capitalisation: rename the helper to start with a capital letter (`ParseLine`) to export it.<sup>2</sup>
</details>

<details><summary>Q3 — Where can `:=` be used?</summary>

Only inside functions; outside, statements must start with a keyword such as `var` or `func`.<sup>2</sup>
</details>

<details><summary>Q4 — In what order do stacked defers run?</summary>

Last in, first out, when the surrounding function returns.<sup>3</sup>
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: basics (source text)](https://github.com/golang/website/blob/master/_content/tour/basics.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)
3. Go project — [Tour: flowcontrol (source text)](https://github.com/golang/website/blob/master/_content/tour/flowcontrol.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)

---
← [Concurrency models: threads, goroutines, async](concurrency-models.md) · → [Go data: pointers, structs, slices, maps](go-data.md)
