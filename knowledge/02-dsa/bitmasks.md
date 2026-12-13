# Bits and bitmasks

*Pack many yes/no flags into one number and read or change them with single fast operations.*

```mermaid
flowchart LR
  S["integer S"] --> B["bit 0 … bit 31"]
  B --> O["set · check · clear · toggle"]
```

- **A bitmask stores a small set of booleans in one 32- or 64-bit integer.**<sup>1</sup>
- **Each bit can be checked, turned on or off quickly** with bitwise operations.<sup>1</sup>
- **Bit positions count from 0 at the rightmost bit.**<sup>1</sup>
- **Six operations, all O(1):** set S, set j-th bit, check, clear, toggle, and find the least significant bit.<sup>1</sup>
- **Setting an already-set bit changes nothing.**<sup>1</sup>

**Traps and failure modes**
- **Off-by-one on bit index** (starts at 0, from the right).<sup>1</sup>
- **Overflowing the integer width** (32 vs 64 bits).<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: bitmask](https://visualgo.net/en/bitmask) — toggle bits and read the integer value · free · ~5 min

**Think it through** — a permissions system stores 20 on/off rights per user. What are two ways to store them, and why might a bitmask win?

**Quiz**

<details><summary>Q1 — How many bit operations are O(1) in the visualisation?</summary>

All six.<sup>1</sup>
</details>

<details><summary>Q2 — Which bit is index 0?</summary>

The rightmost.<sup>1</sup>
</details>

<details><summary>Q3 — What does a bitmask hold?</summary>

A small set of booleans in one integer.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

20 boolean columns, or one integer bitmask. The mask is compact and checks a right in O(1); the columns are easier to query in plain terms.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Bitmask](https://visualgo.net/en/bitmask) · official

---
← [Graphs: how to represent them](graphs-representation.md) · → [Sorting](sorting.md)
