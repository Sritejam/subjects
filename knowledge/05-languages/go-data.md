# Go data: pointers, structs, slices, maps

*Zero values that work, and slices that are windows onto arrays rather than copies.*

```mermaid
flowchart LR
  A["array: fixed length,<br/>part of the type"] --> S["slice: pointer + length + capacity"]
  S --> S2["another slice of the same array<br/>sees the same elements"]
  S -- "append past capacity" --> N["new, bigger array"]
```

- **Design types so the zero value is usable;** for example the zero value of `sync.Mutex` is an unlocked mutex.<sup>1</sup>
- **Returning the address of a local variable is fine;** the storage survives.<sup>1</sup>
- **Pointers hold an address.** `*T` is a pointer to a `T`, its zero value is `nil`, `&` takes an address and `*` reads or writes through it. Unlike C there is no pointer arithmetic.<sup>2</sup>
- **A struct is a collection of fields, accessed with a dot, including through a pointer** (`p.X` works without writing `(*p).X`). A struct literal can name just some of its fields.<sup>2</sup>
- **An array's length is part of its type,** so it cannot be resized. In practice you use slices.<sup>2</sup>
- **A slice is a view onto an array, not a copy.** It stores no data of its own: changing its elements changes the underlying array and every other slice sharing it.<sup>2</sup>
- **Length versus capacity.** `len` is how many elements the slice holds; `cap` counts the underlying array from the slice's first element. You can re-slice up to the capacity and not beyond.<sup>2</sup>
- **The zero value of a slice is `nil`** with length and capacity 0 and no array. `make` creates a slice (or map) and lets you set length and capacity.<sup>2</sup>
- **`append` adds elements and returns the resulting slice.** If the backing array is too small a bigger one is allocated, and the returned slice points at the new array, so always keep the return value.<sup>2</sup>
- **`range` over a slice gives the index and a copy of the element;** assign to `_` to skip one.<sup>2</sup>
- **A map maps keys to values.** Its zero value is `nil`, which has no keys and cannot take new ones; create it with `make` or a literal. Reading a missing key gives the zero value, so use the two-value form (`elem, ok`) to test presence; `delete` removes a key.<sup>2</sup>
- **Functions are values and can be closures,** each bound to its own copy of the variables it captures.<sup>2</sup>

**Traps and failure modes**
- **Assuming slices copy data.** Two slices of one array share elements, so a write through one shows in the other.<sup>2</sup>
- **Writing to a nil map** is not allowed; make the map first.<sup>2</sup>
- **Ignoring `append`'s result.** The old slice may still point at the old, smaller array.<sup>2</sup>
- **Treating a missing key as an error.** It silently returns the zero value unless you check `ok`.<sup>2</sup>

<details><summary>⊕ Edge case: the slice growth blog post</summary>

- The Go blog's "Slices: usage and internals" is the deeper reference the tour points to for how slices grow.<sup>2</sup> ⚠ the post itself was not read.
</details>

**See it, go deeper**
- 📘 [Tour: more types](https://go.dev/tour/moretypes/1) — official · free · ~30 min (runs code in the browser)
- 📘 [Effective Go: data](https://go.dev/doc/effective_go) — official · free · ~15 min

**Think it through** — a function takes a slice, changes its first element, then appends one more element and returns. The caller prints its own slice. Which of the two changes does the caller see, and does the answer depend on spare capacity?

**Quiz**

<details><summary>Q1 — Why is "zero value usable" a design goal?</summary>

A freshly declared value works without extra set-up (an unlocked mutex, an empty buffer), so there is less initialisation code to get wrong.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The caller sees the change to the first element (slices share the array). It sees the appended element only if its slice's length was extended; with spare capacity the array is reused but the caller's own length is unchanged, and without spare capacity a new array is allocated, so only the returned slice sees it.<sup>2</sup>
</details>

<details><summary>Q3 — How do you tell a missing map key from a zero value?</summary>

Use the two-value read; `ok` is false when the key is absent.<sup>2</sup>
</details>

**Sources** · checked 2026-12-13
1. Go project — [Effective Go](https://go.dev/doc/effective_go) · official (read 2026-12-13)
2. Go project — [Tour: moretypes (source text)](https://github.com/golang/website/blob/master/_content/tour/moretypes.article) · official (read 2026-12-13, commit 560077d, 2026-12-11)

---
← [Go basics: packages, functions, types, control flow](go-basics.md) · → [Go methods and interfaces](go-methods-interfaces.md)
