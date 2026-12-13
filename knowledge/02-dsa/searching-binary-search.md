# Searching and binary search

*On unsorted data you scan everything; on sorted data you can halve the work each step.*

```mermaid
flowchart LR
  U["Unsorted<br/>scan O(n)"] -->|"sort once"| S["Sorted"] --> B["Binary search<br/>O(log n)"]
```

- **Unsorted search is a scan:** O(1) if lucky, O(n) in the worst case.<sup>1</sup>
- **A sorted array allows binary search in O(log N).**<sup>1</sup>
- **Sorted order also puts min, max and k-th smallest at known positions,** and keeps duplicates adjacent.<sup>1</sup>
- **Ranges via two binary searches:** count items between x and y as the index difference plus 1.<sup>1</sup>
- **Two pointers is another tool on sorted data.**<sup>1</sup>

**Traps and failure modes**
- **Binary search on unsorted data** gives wrong answers.<sup>1</sup>

**See it, go deeper**
- 🧪 [AlgoVision: binary search](https://www.algovision.dev/m/binary-search) — step through halving (page loads by script; ⚠ not opened in text fetch) · free · ~5 min

**Think it through** — a lookup table of 1 million sorted ids is scanned from the start for each request. How many steps with binary search?

**Quiz**

<details><summary>Q1 — Binary search needs what?</summary>

Sorted data.<sup>1</sup>
</details>

<details><summary>Q2 — Its cost?</summary>

O(log N).<sup>1</sup>
</details>

<details><summary>Q3 — Cost of unsorted worst-case search?</summary>

O(N).<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

About 20 (log₂ of 1,000,000) instead of up to 1,000,000. ⚠ numeric example is arithmetic, not from the page.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Array: sorted array applications](https://visualgo.net/en/array) · official

---
← [Sorting](sorting.md) · → [Graph traversal: BFS and DFS](graph-traversal-bfs-dfs.md)
