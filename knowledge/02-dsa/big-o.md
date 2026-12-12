# Big O

*How the work grows as the input grows, so you can tell "fine at 10 items" from "dies at a million".*

```mermaid
xychart-beta
    title "Steps needed as n grows"
    x-axis "n" [1, 2, 4, 8, 16, 32]
    y-axis "steps" 0 --> 1100
    line [1, 1, 1, 1, 1, 1]
    line [0, 1, 2, 3, 4, 5]
    line [1, 2, 4, 8, 16, 32]
    line [0, 2, 8, 24, 64, 160]
    line [1, 4, 16, 64, 256, 1024]
```
_Bottom to top: O(1), O(log n), O(n), O(n log n), O(n²)._

- **Big O describes growth, not speed.** It ignores constants and keeps the fastest-growing term: 3n² + 5n + 100 is O(n²). Two O(n) loops can differ 10× in real time; an O(n) loop always beats an O(n²) one once n is large enough.
- **Five classes cover almost everything.** O(1) hash lookup · O(log n) binary search (halve each step) · O(n) one pass · O(n log n) good sorting · O(n²) nested loops over the same data.
- **Nested loops multiply, sequential loops add.** A loop inside a loop over n items is n × n = O(n²). Two separate loops are n + n = O(n).
- **The hidden loop is the usual culprit.** `if x in my_list` inside a loop is O(n) per check, so the whole thing is O(n²). Switching the list to a set makes each check O(1): a one-line fix with a huge effect.
- **Space counts too.** Building a copy, a set or a cache costs O(n) memory. Trading memory for time (a set, a cache, an index) is the most common optimization.
- **Worst, average, best differ.** Hash lookups are O(1) on average but O(n) in the worst case; quicksort is O(n log n) on average, O(n²) worst. Ask which case matters for your data.

**Traps and failure modes**
- **"It's fast on my laptop":** n was 100. At 1,000,000, O(n²) is 10¹² steps; O(n log n) is about 2 × 10⁷.
- **AI-written code:** check for `in list` inside loops, repeated sorting inside loops, and queries inside loops (the N+1 query problem).
- **Interview trap:** O(n + m) is not O(n) when m can be large; keep both inputs.

**See it, go deeper**
- 🧪 [VisuAlgo: sorting](https://visualgo.net/en/sorting) — run bubble sort and merge sort on the same 30 items and count the steps · free · 10 min
- 🧪 [AlgoVision: merge sort](https://www.algovision.dev/m/merge-sort) — edit the input array and scrub the timeline to watch the halving and merging that make it O(n log n) · free · 10 min
- 📘 *Grokking Algorithms*, ch. 1 — the gentlest explanation of Big O with pictures · book

**Quiz**

<details><summary>Q1 — What is the Big O of checking each of n items against a list of n items with `in`?</summary>

O(n²): n checks, each O(n). With a set instead of a list it becomes O(n).
</details>

<details><summary>Q2 — Why is binary search O(log n)?</summary>

Each step halves what's left, so n items take about log₂ n steps: 1,000,000 items need only ~20.
</details>

<details><summary>Q3 — Two sequential loops over n, then one loop over m. Big O?</summary>

O(n + m). Constants (the 2) drop; different inputs stay.
</details>

---
→ [Caching](../03-data/caching.md)
