# Graphs: how to represent them

*A graph is things and links between them; the representation (matrix, list, edge list) decides memory and speed.*

```mermaid
flowchart LR
  G["Graph<br/>V vertices, E edges"] --> M["Adjacency matrix<br/>O(V²) space"]
  G --> A["Adjacency list<br/>O(V+E)"]
  G --> L["Edge list"]
```

- **V vertices and E edges.** A simple graph has between 0 and O(V²) edges; a complete graph has V(V-1)/2.<sup>1</sup>
- **A tree has V-1 edges** and is usually considered sparse.<sup>1</sup>
- **Adjacency matrix: a V×V grid of weights.** It costs O(V²) space even when the graph is sparse.<sup>1</sup>
- **Adjacency list: one list of neighbours per vertex.** ⚠ complexity stated in the page beyond the definition not captured here.
- **Edge list: just the list of edges.** The visualisation shows all three, each with strengths and weaknesses.<sup>1</sup>
- **Graphs are everywhere:** networks, dependencies, routes. ⚠ not yet sourced as a claim.

**Traps and failure modes**
- **Matrix for a huge sparse graph** wastes O(V²) memory.<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: graph data structures](https://visualgo.net/en/graphds) — draw a graph and watch the three forms update · free · ~10 min

**Think it through** — a service dependency graph has 5,000 services and about 15,000 links. Matrix or list?

**Quiz**

<details><summary>Q1 — Space of an adjacency matrix?</summary>

O(V²).<sup>1</sup>
</details>

<details><summary>Q2 — Edges in a tree with V vertices?</summary>

V-1.<sup>1</sup>
</details>

<details><summary>Q3 — Max edges in a simple graph?</summary>

O(V²).<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

List: sparse (15,000 ≪ 25 million), so O(V+E) memory beats a 25-million-cell matrix.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Graph data structures](https://visualgo.net/en/graphds) · official

---
← [Heaps and priority queues](heaps-priority-queues.md) · → [Bits and bitmasks](bitmasks.md)
