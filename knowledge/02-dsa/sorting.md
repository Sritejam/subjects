# Sorting

*Putting items in order is often the hidden cost behind "find" and "group" tasks; the family you pick sets how it scales.*

```mermaid
flowchart LR
  A["Comparison sorts"] --> B["Bubble, selection, insertion<br/>O(N²)"]
  A --> C["Merge, quick<br/>O(N log N)"]
  D["Non-comparison"] --> E["Counting, radix<br/>O(N)"]
```

- **Eight algorithms, two kinds.** Six are comparison-based (compare pairs and decide whether to swap), two are not.<sup>1</sup>
- **Bubble, selection and insertion sort run in O(N²).** Easy to implement, not efficient.<sup>1</sup>
- **Merge sort and quick sort are divide-and-conquer** and run in O(N log N); the merge and partition subroutines are O(N).<sup>1</sup>
- **Counting and radix sort are non-comparison sorts** with O(N) special cases.<sup>1</sup>
- **Best, worst and average cases differ,** and quick sort has a randomised variant.<sup>1</sup>
- **Why order matters:** sorted data enables O(log n) binary search.<sup>2</sup>

**Traps and failure modes**
- **Re-sorting inside a loop.** Sort once, outside.<sup>2</sup>
- **Stability (equal items keep their order)** is not covered in the page text read. ⚠ not yet sourced.

**See it, go deeper**
- 🧪 [VisuAlgo: sorting](https://visualgo.net/en/sorting) — race bubble sort against merge sort on the same input · free · ~10 min

**Think it through** — a nightly job sorts 5 million rows with a hand-written nested-loop sort. What class is that and what do you replace it with?

**Quiz**

<details><summary>Q1 — Which sorts are O(N log N)?</summary>

Merge sort and quick sort.<sup>1</sup>
</details>

<details><summary>Q2 — What are comparison-based sorts?</summary>

Ones that compare pairs of elements.<sup>1</sup>
</details>

<details><summary>Q3 — What does sorting unlock for searching?</summary>

Binary search, O(log n).<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

O(N²). Use the language or database built-in, an O(N log N) sort; or let an index keep data ordered.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Sorting](https://visualgo.net/en/sorting) · official
2. VisuAlgo (NUS) — [Array](https://visualgo.net/en/array) · official

---
← [Bits and bitmasks](bitmasks.md) · → [Searching and binary search](searching-binary-search.md)
