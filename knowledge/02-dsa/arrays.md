# Arrays and dynamic arrays

*A numbered row of boxes: jumping to box i is instant, inserting in the middle means shuffling everyone along.*

```mermaid
flowchart LR
  A["get(i)<br/>O(1)"] --- B["search(v)<br/>O(n) worst"] --- C["insert/remove at front<br/>O(n)"] --- D["insert/remove at end<br/>O(1)"]
```

- **Index access is one step.** get(i) is a single access, O(1).<sup>1</sup>
- **Searching an unsorted array is a scan.** Best case O(1) (first item), worst case O(n) when the value is absent.<sup>1</sup>
- **Insert and remove cost depends on position.** At the end no shifting is needed (O(1)); at the front all n items shift (O(n)).<sup>1</sup>
- **A fixed size is the weakness.** A plain array has a fixed space; the fix is the resize-able array that grows by doubling when full.<sup>1</sup>
- **Sorted arrays unlock faster tools:** binary search is O(log n), and the min, k-th smallest and max sit at known positions.<sup>1</sup>
- **Compact means no gaps.** The list ADT (an ordered collection) is easy to build on a compact array.<sup>1</sup>

**Traps and failure modes**
- **Front inserts in a loop.** Each costs O(n), so n of them cost O(n²).<sup>1</sup>
- **Variable-size collections with frequent insert/remove** are a poor fit for a fixed array; consider a linked list.<sup>2</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: array](https://visualgo.net/en/array) — insert at index 0 versus the end and watch the shifting · free · ~10 min

**Think it through** — a job queue is an array and workers always take item 0. 100,000 jobs are waiting. Why does throughput collapse, and what structure fits better?

**Quiz**

<details><summary>Q1 — Cost of get(i) on an array?</summary>

O(1).<sup>1</sup>
</details>

<details><summary>Q2 — Worst-case cost to insert at index 0?</summary>

O(n), everything shifts.<sup>1</sup>
</details>

<details><summary>Q3 — How does a resize-able array handle running out of space?</summary>

It doubles when full.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Each removal at index 0 shifts every other item (O(n)). A queue (linked list or circular buffer) removes from the front in O(1).
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Array](https://visualgo.net/en/array) · official
2. VisuAlgo (NUS) — [Linked list, stack, queue, deque](https://visualgo.net/en/list) · official

---
← [Big O](big-o.md) · → [Linked lists, stacks, queues and deques](linked-lists-stacks-queues.md)
