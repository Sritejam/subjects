# Linked lists, stacks, queues and deques

*Chains of nodes that make insert and remove at the ends cheap, at the price of slow access by position; stacks, queues and deques are rules about which end you use.*

```mermaid
flowchart LR
  S["Stack<br/>LIFO"] --- Q["Queue<br/>FIFO"] --- DQ["Deque<br/>both ends"] --- L["Linked list<br/>underneath"]
```

- **A linked list stores each item with a pointer to the next** (singly), or to next and previous (doubly).<sup>1</sup>
- **Access by position is slow:** get(i) walks from the head, O(n); an array does it in O(1).<sup>1</sup>
- **Search is O(n) worst case:** you only know a value is absent after examining all n items.<sup>1</sup>
- **Insert at the head is O(1):** link a new node to the old head.<sup>1</sup>
- **Stack, queue, deque are restricted lists.** Stack and queue are variants of the singly linked list; the deque is a variant of the doubly linked list (both ends). Stacks serve last-in-first-out use, queues first-in-first-out.<sup>1</sup>
- **Why use it:** for variable-size collections with frequent insert/remove, a fixed array is a poor choice.<sup>1</sup>

**Traps and failure modes**
- **Using position lookups on a linked list** (each O(n)).<sup>1</sup>
- **A "queue" built on an array that removes at index 0** is O(n) per dequeue (see Arrays).<sup>2</sup>

**See it, go deeper**
- 🧪 [VisuAlgo: linked list, stack, queue, deque](https://visualgo.net/en/list) — switch between modes and insert at head vs tail · free · ~10 min

**Think it through** — an undo feature must reverse the last action first; a print spooler must serve documents in arrival order. Which structure for each?

**Quiz**

<details><summary>Q1 — Insert at the head of a linked list: cost?</summary>

O(1).<sup>1</sup>
</details>

<details><summary>Q2 — Which restricted list gives LIFO?</summary>

Stack.<sup>1</sup>
</details>

<details><summary>Q3 — What extra pointer makes a doubly linked list?</summary>

A previous pointer in each node.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Undo: a stack (last in, first out). Print spooler: a queue (first in, first out).
</details>

**Sources** · checked 2026-12-13
1. VisuAlgo (NUS) — [Linked list, stack, queue, deque](https://visualgo.net/en/list) · official
2. VisuAlgo (NUS) — [Array](https://visualgo.net/en/array) · official

---
← [Arrays and dynamic arrays](arrays.md) · → [Hash maps and sets](hash-maps-sets.md)
