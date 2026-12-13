# Tracker: Languages

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from the official [Tour of Go](https://go.dev/tour/), [Effective Go](https://go.dev/doc/effective_go), the [Go memory model](https://go.dev/ref/mem) and [GC guide](https://go.dev/doc/gc-guide), and the Python docs. Go is learned to **read and review** AI-written code and to reason about runtime behaviour, not to type it (owner's principle). Every source opened 2026-12-13. ⚠ = host not allowed yet.

### A · How languages run and manage memory

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Memory management compared: GC, reference counting, ownership | stack vs heap; Go's concurrent GC, Python refcount + cycle collector, Rust ownership | [Go GC guide](https://go.dev/doc/gc-guide) · [Python gc module](https://docs.python.org/3/library/gc.html) · ⚠ Rust book (doc.rust-lang.org not allowed) | — | Go: the garbage collector is concurrent; Rust: ownership; Python: reference counting plus a cycle collector | [✅ written](../knowledge/05-languages/memory-management-compared.md) |
| Why memory shows up as stalls, leaks and scaling limits | GC pauses, retained references, the GIL | [Go GC guide](https://go.dev/doc/gc-guide) · [Python GIL (glossary)](https://docs.python.org/3/glossary.html#term-global-interpreter-lock) · [Go diagnostics](https://go.dev/doc/diagnostics) | — | Why each of these shows up as stalls, leaks, or scaling limits | [✅ written](../knowledge/05-languages/memory-stalls-leaks-scaling.md) |
| Concurrency models: threads, goroutines, async | what a scheduler does; shared memory vs messages | [Go memory model](https://go.dev/ref/mem) · [Tour: concurrency](https://go.dev/tour/concurrency/1) | — |  | [✅ written](../knowledge/05-languages/concurrency-models.md) |

### B · Go: reading it fluently

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Go basics: packages, functions, types, control flow | enough to read AI-written Go: packages, exported names, multiple results, for/if/switch, defer | [Tour: basics](https://go.dev/tour/basics/1) · [Tour: flow control](https://go.dev/tour/flowcontrol/1) | — | Packages, imports, exported names; Functions and multiple results; Variables, basic types, type conversions; Constants; for; if / else; switch; defer | [✅ written](../knowledge/05-languages/go-basics.md) |
| Go data: pointers, structs, slices, maps | value vs pointer, slice aliasing traps | [Tour: more types](https://go.dev/tour/moretypes/1) | — | Pointers; Structs; Arrays and slices; Maps; Function values and closures | [✅ written](../knowledge/05-languages/go-data.md) |
| Go methods and interfaces | implicit interfaces, pointer receivers, type switches | [Tour: methods and interfaces](https://go.dev/tour/methods/1) · [Effective Go](https://go.dev/doc/effective_go) | — | Methods and pointer receivers; Interfaces; Type assertions and type switches; Readers | [✅ written](../knowledge/05-languages/go-methods-interfaces.md) |
| Go errors | errors as values, wrapping, when to panic | [Error handling and Go](https://go.dev/blog/error-handling-and-go) | — | Errors | [✅ written](../knowledge/05-languages/go-errors.md) |
| Go generics | type parameters, constraints, when generics help | [Tour: generics](https://go.dev/tour/generics/1) | — | Type parameters; Generic types | [✅ written](../knowledge/05-languages/go-generics.md) |
| Go concurrency: goroutines, channels, select, mutexes | patterns and pitfalls: leaks, races, deadlocks | [Tour: concurrency](https://go.dev/tour/concurrency/1) · [Pipelines and cancellation](https://go.dev/blog/pipelines) · [Memory model](https://go.dev/ref/mem) | — | Goroutines; Channels; Buffered channels; Range and close; Select; sync.Mutex; Exercise: equivalent binary trees | [✅ written](../knowledge/05-languages/go-concurrency.md) |
| Go tooling: modules, testing, vet, fmt | dependencies, tests, static checks | [Managing dependencies](https://go.dev/doc/modules/managing-dependencies) · [Add a test](https://go.dev/doc/tutorial/add-a-test) · [go vet](https://pkg.go.dev/cmd/vet) | — | Go modules; Testing (go test); go vet and formatting | [✅ written](../knowledge/05-languages/go-tooling.md) |
| A small Go HTTP service, end to end | how the pieces fit in a real service | [Tutorial: web service](https://go.dev/doc/tutorial/web-service-gin) | — | Build a small HTTP service | [✅ written](../knowledge/05-languages/go-http-service.md) |

## Misses
_None logged._
