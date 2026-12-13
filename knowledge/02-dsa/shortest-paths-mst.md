# Shortest paths and spanning trees

*Pick the cheapest route (Dijkstra, Bellman-Ford) or the cheapest set of links connecting everything (Kruskal, Prim); the graph's weights decide which tool.*

```mermaid
flowchart TB
  G["Weighted graph"] --> SP{"Need cheapest route from one source?"}
  SP -->|"weights ≥ 0"| DJ["Dijkstra"]
  SP -->|"negative edges"| BF["Bellman-Ford O(V×E)"]
  G --> MST["Connect all cheaply: Kruskal/Prim"]
```

- **Single-source shortest paths has several algorithms** (BFS for unweighted, Dijkstra for positive weights, Bellman-Ford, tree DFS, DP for DAGs), chosen by the graph's nature.<sup>1</sup>
- **Negative edges (and negative cycles) break the simple methods.** Bellman-Ford handles them in O(V×E).<sup>1</sup>
- **Dijkstra runs in O((V+E) log V)** in its original form, O(V + E log V) in the modified version.<sup>1</sup>
- **A spanning tree connects N vertices with N-1 edges;** the minimum one has the least total weight.<sup>2</sup>
- **Kruskal is O(E log V):** sort edges by weight and add them if they create no cycle (with a union-find structure).<sup>2</sup>
- **Prim is the other MST method** the page teaches. Uses: routing and network design (intuition). ⚠ Prim cost not captured.

**Traps and failure modes**
- **Dijkstra with negative weights.** The negative-edge case needs Bellman-Ford.<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: shortest paths](https://visualgo.net/en/sssp) — run Dijkstra and Bellman-Ford on the same graph · free · ~10 min
- 🧪 [VisuAlgo: MST](https://visualgo.net/en/mst) — watch Kruskal choose edges · free · ~10 min

**Think it through** — you must lay cable to connect 12 offices at minimum total length, and separately route traffic from one hub to each office by lowest latency. Which problem is which?

**Quiz**

<details><summary>Q1 — Edges in a spanning tree of N vertices?</summary>

N-1.<sup>2</sup>
</details>

<details><summary>Q2 — Complexity of Kruskal?</summary>

O(E log V).<sup>2</sup>
</details>

<details><summary>Q3 — Which algorithm copes with negative weights?</summary>

Bellman-Ford.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Cable: minimum spanning tree. Traffic: shortest paths from the hub (Dijkstra if latencies are positive).
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Single-source shortest paths](https://visualgo.net/en/sssp) · official
2. VisuAlgo (NUS) — [Minimum spanning tree](https://visualgo.net/en/mst) · official

---
← [Graph traversal: BFS and DFS](graph-traversal-bfs-dfs.md) · → [Recursion and dynamic programming](recursion-dynamic-programming.md)
