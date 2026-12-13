# Hash maps and sets

*Turn a key into an array position with a hash function, so lookups are O(1) on average; the cost is collisions and wasted space.*

```mermaid
flowchart LR
  K["key"] --> H["hash function"] --> I["slot index"]
  I --> C{"occupied?"}
  C -->|"no"| P["store"]
  C -->|"yes"| R["collision handling"]
```

- **Insert, search and remove are O(1)** in a hash table, assuming a good hash function.<sup>1</sup>
- **A collision is two keys with the same hash value.** Because a large key range maps to a small table, collisions are very likely.<sup>1</sup>
- **The birthday paradox bites early.** About sqrt(n) keys in n cells already give over 50 % chance of a collision.<sup>1</sup>
- **Good hash functions are fast, use few slots, spread keys evenly and cause few collisions.** A perfect hash (no collisions) is one-to-one.<sup>1</sup>
- **Two families of fixes:** open addressing (linear probing, quadratic probing, double hashing) and separate chaining (each slot holds a list).<sup>1</sup>
- **Load factor α = N/M** (items over slots). Keeping it low, for example under 0.5, trades empty space for speed.<sup>1</sup>

**Traps and failure modes**
- **O(1) is the average case.** ⚠ not yet sourced: worst case O(n) when all keys collide.
- **Poor keys or hash functions** pile keys into a few slots, turning lookups into scans.<sup>1</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: hash table](https://visualgo.net/en/hashtable) — insert keys and compare chaining with probing · free · ~10 min

**Think it through** — a service deduplicates 10 million event ids by checking each against a growing list. It slows down daily. What do you change and what do you watch in the new structure?

**Quiz**

<details><summary>Q1 — What is a collision?</summary>

Two keys with the same hash value.<sup>1</sup>
</details>

<details><summary>Q2 — Name two collision strategies.</summary>

Separate chaining; open addressing (linear probing etc.).<sup>1</sup>
</details>

<details><summary>Q3 — What does a low load factor buy?</summary>

Fewer collisions, at the cost of empty space.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Use a hash set: each check is O(1) on average. Watch the load factor (memory) and the distribution of keys.
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Hash table](https://visualgo.net/en/hashtable) · official

---
← [Linked lists, stacks, queues and deques](linked-lists-stacks-queues.md) · → [Trees and balanced search trees](trees-bst-avl.md)
