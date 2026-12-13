# Designing a news feed

*Fan-out on write (precompute feeds) versus on read (assemble when opened).*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Fan-out on write.** Push each post into followers' feeds: fast reads, heavy writes for popular accounts ⚠ design exercise from this chapter's notes, not an official source.
- **Fan-out on read.** Build the feed when opened: cheap writes, slow reads ⚠ design exercise from this chapter's notes, not an official source.
- **Hybrid.** Precompute for normal users, merge celebrities at read time ⚠ design exercise from this chapter's notes, not an official source.
- **Caching.** Cache ready feeds ([Caching](caching-in-design.md)) and page results ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — a celebrity with 50 million followers posts. Why is fan-out on write a problem?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

One post causes 50 million feed writes; merge celebrity posts at read time instead.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Designing a chat app](design-chat-app.md) · → [Designing a notification system](design-notification-system.md)
