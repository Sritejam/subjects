# Languages

*How languages manage memory and run code, then Go from basics to concurrency and tooling.*

```mermaid
mindmap
  root((Languages))
    Concepts
      Memory management
      Stalls and leaks
      Concurrency models
    Go
      Basics and data
      Methods and interfaces
      Errors
      Generics
      Concurrency
      Tooling
      HTTP service
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 [Memory management compared](memory-management-compared.md): GC, counting, ownership
- 🖼 [Concurrency models](concurrency-models.md): threads, goroutines, async
- 🖼 [Go concurrency](go-concurrency.md): a pipeline of channels

**Notes in this chapter**
1. [Memory management compared: GC, reference counting, ownership](memory-management-compared.md)
2. [Why memory shows up as stalls, leaks and scaling limits](memory-stalls-leaks-scaling.md)
3. [Concurrency models: threads, goroutines, async](concurrency-models.md)
4. [Go basics: packages, functions, types, control flow](go-basics.md)
5. [Go data: pointers, structs, slices, maps](go-data.md)
6. [Go methods and interfaces](go-methods-interfaces.md)
7. [Go errors](go-errors.md)
8. [Go generics](go-generics.md)
9. [Go concurrency: goroutines, channels, select, mutexes](go-concurrency.md)
10. [Go tooling: modules, testing, vet, fmt](go-tooling.md)
11. [A small Go HTTP service, end to end](go-http-service.md)
