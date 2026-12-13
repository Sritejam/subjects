# Go basics: packages, functions, types, control flow

*Small language, strong conventions.*

```mermaid
flowchart LR
  P["package"] --> F["functions"] --> T["types"]
```

- **Go is open source and focuses on simplicity, reliability and efficiency,** for building software at scale.<sup>1</sup>
- **A name is visible outside its package if its first letter is upper case.**<sup>1</sup>
- **gofmt produces the standard layout;** let it decide formatting.<sup>1</sup>
- **Do not translate C++ or Java directly:** idiomatic Go differs.<sup>1</sup>

**Traps and failure modes**
- **Using the tour as the only source.** ⚠ interactive tour pages unreadable here.

**See it, go deeper**
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~10 min
- 📘 [Tour](https://go.dev/tour/) — official · free · ~10 min

**Think it through** — how does Go decide what is public?

**Quiz**

<details><summary>Q1 — Tool for formatting?</summary>

gofmt.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Capitalised names are exported.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour](https://go.dev/tour/) · official (read 2026-12-13)

---
← [Concurrency models: threads, goroutines, async](concurrency-models.md) · → [Go data: pointers, structs, slices, maps](go-data.md)
