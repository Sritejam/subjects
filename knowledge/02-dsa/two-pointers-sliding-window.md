# Patterns: two pointers and sliding window

*Two cheap interview patterns that replace nested loops with one pass; here only what the sources show.*

```mermaid
flowchart LR
  A["left pointer"] --> B["array"] --> C["right pointer"]
```

- **Two pointers is a method for sorted arrays,** named among the ways to solve problems on a sorted array.<sup>1</sup>
- **It replaces a nested O(n²) search with a single pass.** ⚠ not yet sourced: the AlgoVision module pages load by script and were not readable.
- **Sliding window keeps a moving range over a sequence** and updates it instead of recomputing. ⚠ not yet sourced.

**Traps and failure modes**
- **Using it on unsorted data** where order matters. ⚠ not yet sourced.

**See it, go deeper**
- 🧪 [AlgoVision: two pointers](https://www.algovision.dev/m/two-pointers) — ⚠ unverified, script-loaded · free · ~5 min
- 🧪 [AlgoVision: sliding window](https://www.algovision.dev/m/sliding-window) — ⚠ unverified, script-loaded · free · ~5 min

**Think it through** — find two numbers in a sorted list of 1 million that add to a target. Nested loops or something faster?

**Quiz**

<details><summary>Q1 — On which kind of array is two pointers named?</summary>

A sorted one.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Two pointers from both ends moves inward in one pass (O(n)) instead of O(n²). ⚠ reasoning, not from a read source.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Array: sorted array](https://visualgo.net/en/array) · official

---
← [Recursion and dynamic programming](recursion-dynamic-programming.md)
