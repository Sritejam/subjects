# Go tooling: modules, testing, vet, fmt

*The go command does dependencies, tests, vetting and formatting.*

```mermaid
flowchart LR
  M["modules"] --> T["go test"] --> V["go vet"] --> F["gofmt"]
```

- **Go modules are the unit of dependency;** the go command helps keep dependencies consistent and secure.<sup>1</sup>
- **go.sum records checksums of dependency modules.**<sup>1</sup>
- **Testing uses naming conventions, the testing package and go test.**<sup>2</sup>
- **vet reports suspicious constructs** such as wrong Printf arguments.<sup>3</sup>
- **gofmt reformats code to the standard style.**<sup>4</sup>

**Traps and failure modes**
- **Skipping vet** misses simple mistakes.<sup>3</sup>

**See it, go deeper**
- 📘 [Managing dependencies](https://go.dev/doc/modules/managing-dependencies) — official · free · ~10 min
- 📘 [Add a test](https://go.dev/doc/tutorial/add-a-test) — official · free · ~10 min
- 📘 [go vet](https://pkg.go.dev/cmd/vet) — official · free · ~10 min
- 📘 [Effective Go](https://go.dev/doc/effective_go) — official · free · ~10 min

**Think it through** — how do you detect a changed dependency?

**Quiz**

<details><summary>Q1 — Test command?</summary>

go test.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Checksums in go.sum.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Managing dependencies](https://go.dev/doc/modules/managing-dependencies) · official (read 2026-12-13)
2. Go project — [Add a test](https://go.dev/doc/tutorial/add-a-test) · official (read 2026-12-13)
3. Go project — [go vet](https://pkg.go.dev/cmd/vet) · official (read 2026-12-13)
4. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)

---
← [Go concurrency: goroutines, channels, select, mutexes](go-concurrency.md) · → [A small Go HTTP service, end to end](go-http-service.md)
