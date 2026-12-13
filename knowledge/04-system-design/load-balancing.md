# Load balancing

*A load balancer spreads requests over many backends and stops sending to broken ones; layer 4 is fast and blind, layer 7 can route by request content.*

```mermaid
flowchart LR
  U["Users"] --> LB["Load balancer"] --> B1["backend"]
  LB --> B2["backend"]
  LB --> B3["backend"]
```

- **A load balancer distributes traffic across multiple instances,** reducing the risk of performance problems.<sup>1</sup>
- **Layer 4 balancing uses network and transport data (TCP, UDP…);** layer 7 adds routing by HTTP headers and URI.<sup>1</sup>
- **Global proxy balancers use one anycast IP across regions;** regional ones keep backends and proxies in a chosen region.<sup>1</sup>
- **Ideal case:** load spread so evenly that the least and most loaded backends use the same CPU.<sup>2</sup>
- **Clients choose a backend per query;** inside a datacenter this is its own problem with its own algorithms. ⚠ algorithm names not captured.<sup>2</sup>
- **Health checks** remove failed backends. ⚠ not captured from the pages read.

**Traps and failure modes**
- **Balancing by connection count when requests differ wildly in cost.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Cloud Load Balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) — types and layers · free · ~10 min
- 📘 [SRE: load balancing in the datacenter](https://sre.google/sre-book/load-balancing-datacenter/) — ideal vs real · free · ~20 min

**Think it through** — a service has one slow backend and users see random slowness. What does the balancer need?

**Quiz**

<details><summary>Q1 — L4 vs L7?</summary>

L4 routes on network/transport data; L7 also on HTTP attributes.<sup>1</sup>
</details>

<details><summary>Q2 — What does anycast give?</summary>

One IP serving many regions.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Health checks or latency-aware balancing so the slow backend gets less traffic or is removed.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud Load Balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) · official
2. Google SRE book — [Load balancing in the datacenter](https://sre.google/sre-book/load-balancing-datacenter/) · official (Google)

---
← [State: stateless vs stateful services, sessions vs tokens](state-stateless-sessions.md) · → [CDNs](cdns.md)
