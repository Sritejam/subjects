# Trees and balanced search trees

*Keep items ordered in a tree so search, insert and remove cost the tree height; balancing keeps that height logarithmic.*

```mermaid
flowchart TB
  R["root"] --> L["smaller keys"]
  R --> G["larger keys"]
  L --> L1["..."]
  G --> G1["..."]
```

- **A binary search tree supports search, insert and remove in O(h)** where h is the tree height.<sup>1</sup>
- **Unbalanced shape ruins it.** The same operations degrade to O(N) when the tree is skewed.<sup>1</sup>
- **An AVL tree is a self-balancing BST** that keeps its height within O(log N), so the operations become O(log N).<sup>1</sup>
- **It restores balance with O(1) tree rotations** after insert and remove, tracked with a height value per vertex.<sup>1</sup>
- **A balanced BST implements the Table (Map) ADT** (key-to-value lookup with ordered keys).<sup>1</sup>
- **Why databases use B-trees instead** is covered in the data chapter (indexes). ⚠ not yet sourced here.

**Traps and failure modes**
- **Inserting sorted data into a plain BST** builds a chain, so lookups become O(N).<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: BST and AVL](https://visualgo.net/en/bst) — insert 1,2,3,4,5 in BST mode, then in AVL mode · free · ~10 min

**Think it through** — a team stores 1 million timestamps in a plain BST, inserted in time order. Lookups get slower every day. Why, and what fixes it?

**Quiz**

<details><summary>Q1 — Cost of BST search in terms of height?</summary>

O(h).<sup>1</sup>
</details>

<details><summary>Q2 — What does AVL guarantee?</summary>

Height O(log N).<sup>1</sup>
</details>

<details><summary>Q3 — Cost of one rotation?</summary>

O(1).<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Sorted insertion makes a skewed tree of height ~N (O(N) lookups). Use a self-balancing tree (AVL) or a database index.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [BST and AVL tree](https://visualgo.net/en/bst) · official

---
← [Hash maps and sets](hash-maps-sets.md) · → [Heaps and priority queues](heaps-priority-queues.md)
