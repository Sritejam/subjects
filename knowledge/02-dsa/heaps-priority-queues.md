# Heaps and priority queues

*A queue where the most important item leaves first; a binary heap makes that O(log n) instead of O(n).*

```mermaid
flowchart TB
  A["max at root"] --> B["child ≤ parent"]
  A --> C["child ≤ parent"]
```

- **A priority queue serves the highest-priority item first;** ties are broken arbitrarily or first-in-first-out.<sup>1</sup>
- **Enqueue puts an item in; dequeue returns the highest-priority one.**<sup>1</sup>
- **An array or linked list implementation makes one of the two operations O(N).**<sup>1</sup>
- **A binary (max) heap is a complete binary tree where each parent ≥ its children,** with height O(log N).<sup>1</sup>
- **Building a heap from N items can be O(N)** (not O(N log N) by repeated insert).<sup>1</sup>

**Traps and failure modes**
- **Assuming FIFO among equal priorities.** Not guaranteed unless you make it so.<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: binary heap](https://visualgo.net/en/heap) — insert values and extract the max · free · ~10 min

**Think it through** — a scheduler must always run the most urgent of up to 100,000 waiting tasks. List vs heap?

**Quiz**

<details><summary>Q1 — Heap property (max-heap)?</summary>

Each parent is ≥ its children.<sup>1</sup>
</details>

<details><summary>Q2 — Height of a binary heap?</summary>

O(log N).<sup>1</sup>
</details>

<details><summary>Q3 — Cost of building a heap from an array, best method?</summary>

O(N).<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

A sorted list or scan costs O(N) for one operation; a heap does both in O(log N).
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Binary heap](https://visualgo.net/en/heap) · official

---
← [Trees and balanced search trees](trees-bst-avl.md) · → [Graphs: how to represent them](graphs-representation.md)
