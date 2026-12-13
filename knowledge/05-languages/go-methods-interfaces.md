# Go methods and interfaces

*No classes: methods are functions with a receiver, and interfaces are satisfied implicitly by having the right methods.*

```mermaid
flowchart LR
  T["type + methods"] -- "has the methods" --> I["interface (set of method signatures)"]
  I --> V["interface value = (concrete value, concrete type)"]
  V --> A["type assertion / type switch<br/>to get the concrete type back"]
```

- **Go has no classes; you define methods on types.** A method is a function with a special receiver argument, and you can attach one to any type defined in the same package (not to built-in types or another package's types).<sup>2</sup>
- **Pointer or value receiver?** Use a pointer receiver when the method must modify the receiver, or to avoid copying a large value on each call. A value receiver works on a copy. Keep all methods of one type on the same kind of receiver.<sup>2</sup>
- **Calls are forgiving.** A method with a pointer receiver can be called on an addressable value and Go takes the address for you; plain functions are strict about whether they take a value or a pointer.<sup>2</sup>
- **An interface is a set of method signatures,** and a value of that type can hold any value that implements them.<sup>2</sup>
- **Satisfaction is implicit.** There is no `implements` keyword, so an interface can be defined in a different package from its implementations, with no prearrangement.<sup>2</sup>
- **An interface value is a pair: (value, concrete type).** Calling a method runs the method of the underlying type.<sup>2</sup>
- **The empty interface (`any`) holds a value of any type,** used by code that handles unknown types, such as `fmt.Print`.<sup>2</sup>
- **Type assertions get the concrete value back.** The single-result form panics if the type is wrong; the two-result form returns an `ok` flag instead. A type switch tests several types in a row.<sup>2</sup>
- **`Stringer` is a ubiquitous interface:** a type that can describe itself as a string, which `fmt` uses when printing.<sup>2</sup>
- **Naming conventions.** A one-method interface is named for its method plus -er (Reader, Writer); getters omit "Get" (a field `owner` has a method `Owner`, a setter is `SetOwner`).<sup>1</sup>

**Traps and failure modes**
- **A nil pointer inside an interface is not a nil interface.** An interface holding a nil concrete value is itself non-nil, and methods can be written to cope with a nil receiver; a truly nil interface has no type, so calling a method on it is a run-time error.<sup>2</sup>
- **Mixing value and pointer receivers** on one type; then only the pointer type may satisfy an interface, which surprises people.<sup>2</sup>
- **Unchecked type assertions** panic; use the two-value form when you are not sure.<sup>2</sup>
- **Huge interfaces** are hard to satisfy and to fake in tests; ⚠ this is common Go guidance, not stated in the pages read.

**See it, go deeper**
- 📘 [Tour: methods and interfaces](https://go.dev/tour/methods/1) — official · free · ~30 min (runs code in the browser)
- 📘 [Effective Go: interfaces and methods](https://go.dev/doc/effective_go) — official · free · ~15 min

**Think it through** — a function returns an `error` interface. Inside, it returns a nil pointer of a custom error type. The caller checks `err != nil` and takes the error path. Why, using the "value plus type" picture of an interface?

**Quiz**

<details><summary>Q1 — What is the naming convention for a one-method interface?</summary>

The method name plus -er: Read gives Reader, Write gives Writer.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The interface holds a concrete type (the custom pointer type) with a nil value, so the interface itself is not nil; return a literal nil when there is no error.<sup>2</sup>
</details>

<details><summary>Q3 — When must a method use a pointer receiver?</summary>

When it has to modify the receiver, or to avoid copying a large value each call.<sup>2</sup>
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: methods (source text)](https://github.com/golang/website/blob/master/_content/tour/methods.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)

---
← [Go data: pointers, structs, slices, maps](go-data.md) · → [Go errors](go-errors.md)
