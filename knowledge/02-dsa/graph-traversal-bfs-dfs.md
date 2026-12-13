# Graph traversal: BFS and DFS

*Two ways to visit every reachable vertex; both cost O(V+E), they differ in the order they discover things.*

```mermaid
flowchart LR
  S["start"] --> B["BFS: level by level<br/>queue"]
  S --> D["DFS: as deep as possible<br/>stack/recursion"]
```

- **DFS and BFS both traverse a graph in O(V + E).**<sup>1</sup>
- **Cycles are the catch.** Trees have none, but general graphs do (u→v→u, a→b→c→a), so visited vertices must be marked.<sup>1</sup>
- **Many algorithms are variants, all O(V+E):** topological sort, bipartite check, cut vertices and bridges, strongly connected components, 2-SAT.<sup>1</sup>
- **Topological sort orders tasks by dependencies,** relevant to build and deploy ordering.<sup>1</sup>
- **BFS uses a queue; DFS uses a stack or recursion.** ⚠ not yet sourced (page text read does not state it).

**Traps and failure modes**
- **No visited set on a cyclic graph** loops forever.<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: DFS/BFS](https://visualgo.net/en/dfsbfs) — run both from the same vertex and compare the order · free · ~10 min
- 🧪 [AlgoVision: topological sort](https://www.algovision.dev/m/topological-sort) — script-loaded; ⚠ not opened in text fetch · free · ~5 min

**Think it through** — a pipeline has 40 jobs with "must run after" links. How do you find a safe run order, and what if it reports a cycle?

**Quiz**

<details><summary>Q1 — Cost of BFS/DFS?</summary>

O(V+E).<sup>1</sup>
</details>

<details><summary>Q2 — Why mark visited vertices?</summary>

Graphs may have cycles.<sup>1</sup>
</details>

<details><summary>Q3 — What does topological sort do?</summary>

Orders vertices so every edge points forward (dependencies first).<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

A topological sort gives the order; a cycle means the dependencies are contradictory and must be fixed.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Graph traversal](https://visualgo.net/en/dfsbfs) · official

---
← [Searching and binary search](searching-binary-search.md) · → [Shortest paths and spanning trees](shortest-paths-mst.md)
