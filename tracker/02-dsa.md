# Tracker: DSA intuition

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| [Big O](../knowledge/02-dsa/big-o.md) | — | — | — | — | — | — |

## Outline (planned notes)

The whole subject, for intuition (what a structure costs and when it fits), not implementation. There is no official syllabus; built 2026-12-13 from the module list of [VisuAlgo](https://visualgo.net/en) (NUS) and [AlgoVision](https://www.algovision.dev), which are also the visuals, merged with the old checklist. Every source opened 2026-12-13.

### A · Cost

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Big O | growth not speed; the five common classes; hidden loops | [VisuAlgo: sorting](https://visualgo.net/en/sorting) · [AlgoVision: merge sort](https://www.algovision.dev/m/merge-sort) | — | Time complexity; Space complexity | ✅ [written](../knowledge/02-dsa/big-o.md) |

### B · Data structures: what each is good at

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Arrays and dynamic arrays | index O(1), insert in the middle O(n), resizing | [VisuAlgo: array](https://visualgo.net/en/array) | — | Arrays | [✅ written](../knowledge/02-dsa/arrays.md) |
| Linked lists, stacks, queues, deques | order and access patterns; LIFO vs FIFO | [VisuAlgo: list, stack, queue](https://visualgo.net/en/list) | — | Stacks; Queues | [✅ written](../knowledge/02-dsa/linked-lists-stacks-queues.md) |
| Hash maps and sets | average O(1) lookup, collisions, when hashing goes wrong | [VisuAlgo: hash table](https://visualgo.net/en/hashtable) | — | Hash maps | [✅ written](../knowledge/02-dsa/hash-maps-sets.md) |
| Trees and balanced search trees | BST, AVL; why databases use B-trees (→ [03 Indexes](03-data.md)) | [VisuAlgo: BST and AVL](https://visualgo.net/en/bst) | — | Trees | [✅ written](../knowledge/02-dsa/trees-bst-avl.md) |
| Heaps and priority queues | top-k, scheduling | [VisuAlgo: binary heap](https://visualgo.net/en/heap) | — | — | [✅ written](../knowledge/02-dsa/heaps-priority-queues.md) |
| Graphs: how to represent them | adjacency list vs matrix; graphs everywhere (networks, dependencies) | [VisuAlgo: graph structures](https://visualgo.net/en/graphds) | — | Graphs | [✅ written](../knowledge/02-dsa/graphs-representation.md) |
| Bits and bitmasks | flags and sets in one number | [VisuAlgo: bitmask](https://visualgo.net/en/bitmask) | — | — | [✅ written](../knowledge/02-dsa/bitmasks.md) |

### C · Algorithms: the ideas

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Sorting | comparison sorts, stability, O(n log n) limit, when sorting is the hidden cost | [VisuAlgo: sorting](https://visualgo.net/en/sorting) | — | Sorting | [✅ written](../knowledge/02-dsa/sorting.md) |
| Searching and binary search | sorted data halves the work | [AlgoVision: binary search](https://www.algovision.dev/m/binary-search) | — | Searching | [✅ written](../knowledge/02-dsa/searching-binary-search.md) |
| Graph traversal: BFS and DFS | levels vs depth; reachability, cycles | [VisuAlgo: DFS/BFS](https://visualgo.net/en/dfsbfs) · [AlgoVision: topological sort](https://www.algovision.dev/m/topological-sort) | — | — | [✅ written](../knowledge/02-dsa/graph-traversal-bfs-dfs.md) |
| Shortest paths and spanning trees | Dijkstra, MST: routing and network design intuition | [VisuAlgo: shortest paths](https://visualgo.net/en/sssp) · [VisuAlgo: MST](https://visualgo.net/en/mst) · [AlgoVision: Dijkstra](https://www.algovision.dev/m/dijkstra) | — | — | [✅ written](../knowledge/02-dsa/shortest-paths-mst.md) |
| Recursion and dynamic programming | recursion trees, overlapping subproblems, memoisation | [VisuAlgo: recursion and DP](https://visualgo.net/en/recursion) · [AlgoVision: coin change](https://www.algovision.dev/m/coin-change) | — | Recursion | [✅ written](../knowledge/02-dsa/recursion-dynamic-programming.md) |
| Patterns: two pointers and sliding window | common interview patterns in plain words | [AlgoVision: two pointers](https://www.algovision.dev/m/two-pointers) · [AlgoVision: sliding window](https://www.algovision.dev/m/sliding-window) | — | Solve a few problems by hand | [✅ written](../knowledge/02-dsa/two-pointers-sliding-window.md) |

## Key points: Big O
- [ ] Big O describes growth, not speed
- [ ] Five classes cover almost everything
- [ ] Nested loops multiply, sequential loops add
- [ ] The hidden loop is the usual culprit
- [ ] Space counts too
- [ ] Worst, average, best differ
- [ ] "It's fast on my laptop"
- [ ] AI-written code
- [ ] Interview trap

## Misses
_None logged._
