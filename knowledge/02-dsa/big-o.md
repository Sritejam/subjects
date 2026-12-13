# Big O

*How the work grows as the input grows, so you can tell "fine at 10 items" from "dies at a million". The trade-off: you give up exact timings to get a rule that holds on any machine.*

```mermaid
flowchart LR
  A["O(1)<br/>constant"] --> B["O(log n)"] --> C["O(n)"] --> D["O(n log n)"] --> E["O(n²)"] --> F["O(2ⁿ)<br/>explodes"]
```

- **Big O is an upper bound on growth.** An algorithm is O(f(n)) if, past some input size, it never needs more than a constant times f(n) steps.<sup>1</sup>
- **Common classes, fastest to slowest:** O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) quasilinear, O(n²) quadratic, O(n³) cubic, O(2ⁿ) exponential, then O(n!).<sup>1</sup>
- **Constants and small terms drop out.** Only the fastest-growing term decides the class, so two O(n) loops can still differ in real time. ⚠ not yet sourced: the "3n²+5n+100 is O(n²)" style of example.
- **Nested loops multiply, sequential loops add.** A loop inside a loop over the same n items is n × n; a simple scan of a list for one value is O(n) in the worst case.<sup>2</sup>
- **Best, average and worst case differ.** Searching an array is O(1) if the value is first and O(n) if it is absent; hash tables are O(1) on average only.<sup>2,3</sup>
- **Space counts too.** Trading memory for time (a hash table, a cache, an index) is the most common optimisation. ⚠ not yet sourced: space complexity wording.

**Traps and failure modes**
- **"Fast on my laptop".** At n=100 anything works; compare classes at n=1,000,000. ⚠ not yet sourced numbers.
- **AI-written code with a hidden loop.** A membership test on a list inside a loop is O(n) per check, so the whole is O(n²); a hash set makes each check O(1).<sup>2,3</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: sorting](https://visualgo.net/en/sorting) — run bubble sort and merge sort on the same input and count operations · free · ~10 min
- 🧪 [AlgoVision: merge sort](https://www.algovision.dev/m/merge-sort) — scrub the timeline (page loads by script; ⚠ not opened in a text fetch) · free · ~10 min

**Think it through** — a report page loops over 50,000 orders and, for each, searches a list of 50,000 customers. What class is it, and what one change fixes it?

**Quiz**

<details><summary>Q1 — Which grows faster, O(n log n) or O(n²)?</summary>

O(n²).<sup>1</sup>
</details>

<details><summary>Q2 — Why does an array search have two answers?</summary>

Best case O(1) (first item), worst case O(n) (absent); Big O talks about a case.<sup>2</sup>
</details>

<details><summary>Q3 — Two sequential loops over n items: class?</summary>

O(n): they add, not multiply.
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

O(n²) (50,000 × 50,000 checks). Put the customers in a hash table keyed by id: each lookup is O(1) on average, so the whole is O(n).
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Sorting: e-Lecture on asymptotic analysis](https://visualgo.net/en/sorting) · official
2. VisuAlgo (NUS) — [Array](https://visualgo.net/en/array) · official
3. VisuAlgo (NUS) — [Hash table](https://visualgo.net/en/hashtable) · official

---
→ [Arrays and dynamic arrays](arrays.md)
