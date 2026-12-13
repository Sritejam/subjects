# Recursion and dynamic programming

*A problem solved by solving smaller copies of itself; when the copies overlap, remembering answers turns exponential work into linear.*

```mermaid
flowchart TB
  F5["fib(5)"] --> F4["fib(4)"]
  F5 --> F3a["fib(3)"]
  F4 --> F3b["fib(3) again"]
  F4 --> F2["fib(2)"]
```

- **A recursion tree shows each sub-call.** Repeated subproblems appear again in the tree.<sup>1</sup>
- **Naive recursive Fibonacci is exponential, Ω(2^(n/2)).** The DP version is O(n).<sup>1</sup>
- **Dynamic programming sees the same problem as a DAG** where each subproblem is computed once.<sup>1</sup>
- **Complete search, greedy and DP differ** on the same recursion tree, for example coin change.<sup>1</sup>
- **Overlapping subproblems are the trigger for DP;** memoisation = cache the answer. ⚠ term not defined in text read.

**Traps and failure modes**
- **Plain recursion on overlapping problems** blows up exponentially.<sup>1</sup>
- **Greedy is not always correct** (coin change example in the page).<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: recursion tree and DP DAG](https://visualgo.net/en/recursion) — compare the Fibonacci tree and DAG · free · ~10 min
- 🧪 [AlgoVision: coin change](https://www.algovision.dev/m/coin-change) — script-loaded; ⚠ not opened in text fetch · free · ~10 min

**Think it through** — a pricing function calls itself on overlapping sub-cases and takes minutes for n=50. What do you ask the AI to add?

**Quiz**

<details><summary>Q1 — Cost of naive recursive Fibonacci?</summary>

Exponential, Ω(2^(n/2)).<sup>1</sup>
</details>

<details><summary>Q2 — Cost with DP?</summary>

O(n).<sup>1</sup>
</details>

<details><summary>Q3 — Why can greedy fail?</summary>

It commits to one branch; coin change shows a case where that is not optimal.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Memoisation or a bottom-up DP table so each subproblem is solved once.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Recursion tree and DAG](https://visualgo.net/en/recursion) · official

---
← [Shortest paths and spanning trees](shortest-paths-mst.md) · → [Patterns: two pointers and sliding window](two-pointers-sliding-window.md)
