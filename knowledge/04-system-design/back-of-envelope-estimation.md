# Back-of-the-envelope estimation

*Turn a few round numbers into requests per second, storage and bandwidth to see which design is even possible.*

```mermaid
flowchart LR
  U["users"] --> R["requests/day"] --> Q["QPS = /86,400"] --> P["peak = × 2–3 ⚠"]
```

- **Start from users and actions per user, then divide by seconds in a day (86,400) to get average requests per second.** ⚠ arithmetic, no official source for the method.
- **Peak is a multiple of average;** pick a factor and say so. ⚠ not sourced.
- **Storage = items × size × retention;** bandwidth = QPS × size. ⚠ not sourced.
- **Round hard** (powers of ten) and label every assumption. ⚠ our guidance.

**Traps and failure modes**
- **False precision.** One significant digit is enough; the point is order of magnitude. ⚠ our guidance.

**See it, go deeper**
- 📘 [Google Cloud: manage traffic and load](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) — capacity and quotas context · free · ~10 min

**Think it through** — a feed has 10 million daily users, each opening it 5 times. About how many requests per second on average, and why do you also need the peak?

**Quiz**

<details><summary>Q1 — Seconds in a day?</summary>

86,400. ⚠ arithmetic.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

50 million / 86,400 ≈ 600 per second average; peaks are several times higher and decide capacity. ⚠ arithmetic.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Manage traffic and load](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) · official

---
← [Design principles: the well-architected pillars](well-architected-pillars.md) · → [Availability and failure domains](availability-failure-domains.md)
