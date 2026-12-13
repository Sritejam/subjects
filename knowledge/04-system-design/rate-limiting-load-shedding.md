# Rate limiting and load shedding

*Say no early and cheaply to protect the service: rate limits cap each client, load shedding drops work when the whole system is overloaded.*

```mermaid
flowchart LR
  R["requests"] --> RL{"under limit?"}
  RL -->|"yes"| S["serve"]
  RL -->|"no"| X["429 reject"]
```

- **Quotas control consumption:** resource quotas cap what you can create; rate quotas cap API requests per period; they can be zonal, regional or global.<sup>1</sup>
- **Apply rate limiting when load rises quickly or stays high,** and set project quotas to cap billing exposure.<sup>1</sup>
- **Overload is inevitable:** handle it gracefully by redirecting, serving degraded (cheaper, less accurate) results, and handling resource errors transparently.<sup>2</sup>
- **Under extreme overload even degraded responses may be impossible,** so shed load.<sup>2</sup>
- **Token bucket in words:** a bucket refills at a steady rate; each request takes a token; empty means reject. ⚠ not sourced here.

**Traps and failure modes**
- **Clients that retry immediately on 429** turn a limit into a storm. See [Retries](retries-backoff-circuit-breakers.md).

**See it, go deeper**
- 📘 [Manage traffic and load](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) — quotas and rate limiting · free · ~10 min
- 📘 [SRE: handling overload](https://sre.google/sre-book/handling-overload/) — degrade then shed · free · ~20 min

**Think it through** — one customer's script sends 10,000 requests a second and slows everyone. What do you add and where?

**Quiz**

<details><summary>Q1 — What is a degraded response?</summary>

Less accurate or smaller but cheaper to compute.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A per-client rate limit at the edge returning 429, plus quotas; shed low-priority traffic if the service is still overloaded.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Manage traffic and load](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) · official
2. Google SRE book — [Handling overload](https://sre.google/sre-book/handling-overload/) · official (Google)

---
← [Locks, leases and fencing](locks-leases-fencing.md) · → [Retries, backoff and circuit breakers](retries-backoff-circuit-breakers.md)
