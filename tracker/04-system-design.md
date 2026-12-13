# Tracker: System design

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. There is no official syllabus; built 2026-12-13 from the [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework), [AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html), the [Google SRE book](https://sre.google/sre-book/table-of-contents/) and AWS cloud design patterns, merged with the old checklist. Every source opened 2026-12-13. ⚠ = source still to find.

### A · Foundations

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Design principles: the well-architected pillars | reliability, performance, cost, security, operations as trade-offs | [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · [AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) | — | A repeatable interview framework | [✅ written](../knowledge/04-system-design/well-architected-pillars.md) |
| Back-of-the-envelope estimation | QPS, storage, bandwidth from a few numbers | ⚠ official source to find | — | Back-of-the-envelope estimation | [✅ written](../knowledge/04-system-design/back-of-envelope-estimation.md) |
| Availability and failure domains | nines, redundancy, zones and regions | [Availability and beyond (AWS)](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-and-beyond-improving-resilience.html) · [Reliability pillar (Google)](https://docs.cloud.google.com/architecture/framework/reliability) | — | — | [✅ written](../knowledge/04-system-design/availability-failure-domains.md) |
| State: stateless vs stateful services, sessions vs tokens | where state lives and why it matters for scaling | [HTTP cookies (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) · [Managing critical state (SRE)](https://sre.google/sre-book/managing-critical-state/) | — | Stateless versus stateful services; Tokens versus server-side sessions; Where state lives | [✅ written](../knowledge/04-system-design/state-stateless-sessions.md) |

### B · Building blocks

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Load balancing | L4 vs L7, algorithms, health checks | [Load balancing in the datacenter (SRE)](https://sre.google/sre-book/load-balancing-datacenter/) · [Cloud Load Balancing](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) | — | Load balancing | [✅ written](../knowledge/04-system-design/load-balancing.md) |
| CDNs | edge caching, invalidation | [Cloud CDN](https://docs.cloud.google.com/cdn/docs/overview) | — | CDNs | [✅ written](../knowledge/04-system-design/cdns.md) |
| Caching in system design | where to cache; consistency cost (detail in [03 Caching](../knowledge/03-data/caching.md)) | [Performance optimization pillar](https://docs.cloud.google.com/architecture/framework/performance-optimization) | — | Caching | [✅ written](../knowledge/04-system-design/caching-in-design.md) |
| Queues and pub/sub | decoupling, back-pressure, delivery guarantees | [What is Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) · [Exactly-once delivery](https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery) | — | Queues | [✅ written](../knowledge/04-system-design/queues-pubsub.md) |
| Microservices vs monolith | when to split; costs of distribution | [Microservices on AWS](https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html) | — | — | [✅ written](../knowledge/04-system-design/microservices-vs-monolith.md) |

### C · Distributed data

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Replication and consistency (system view) | links [03 Replication](../knowledge/03-data/replication-consistency.md); strong vs eventual; TrueTime | [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency) | — | Replication; Consistency | [✅ written](../knowledge/04-system-design/consistency-system-view.md) |
| CAP and consensus | what you give up during a partition; leader election | [Managing critical state: consensus (SRE)](https://sre.google/sre-book/managing-critical-state/) | — | CAP theorem | [✅ written](../knowledge/04-system-design/cap-consensus.md) |
| Sharding and consistent hashing | splitting data across nodes; rebalancing | [Redis cluster spec (hash slots)](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) | — | Sharding; Consistent hashing | [✅ written](../knowledge/04-system-design/sharding-consistent-hashing.md) |
| Distributed transactions: sagas and the outbox | keeping services consistent without 2PC | [Saga orchestration](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html) · [Saga choreography](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html) · [Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · ⚠ event sourcing page to find | — | — | [✅ written](../knowledge/04-system-design/distributed-transactions-sagas.md) |
| Locks, leases and fencing | why distributed locks are hard | [Distributed locks with Redis](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) | — | Locks, leases and fencing | [✅ written](../knowledge/04-system-design/locks-leases-fencing.md) |

### D · Resilience

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Rate limiting and load shedding | token bucket in words; protecting a service | [Manage traffic and load (Google)](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) · [Handling overload (SRE)](https://sre.google/sre-book/handling-overload/) | — | Rate limiting | [✅ written](../knowledge/04-system-design/rate-limiting-load-shedding.md) |
| Retries, backoff and circuit breakers | retry storms, jitter, failing fast | [Retry with backoff](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html) · [Circuit breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html) | — | Retries and circuit breakers | [✅ written](../knowledge/04-system-design/retries-backoff-circuit-breakers.md) |
| Cascading failures | how one slow dependency takes everything down | [Addressing cascading failures (SRE)](https://sre.google/sre-book/addressing-cascading-failures/) | — | — | [✅ written](../knowledge/04-system-design/cascading-failures.md) |
| Cost-aware design | designing for cost as a requirement | [Cost optimization pillar](https://docs.cloud.google.com/architecture/framework/cost-optimization) | — | — | [✅ written](../knowledge/04-system-design/cost-aware-design.md) |

### E · Practice designs

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Designing a URL shortener | case study using the building blocks | (uses the notes above) | — | URL shortener | [✅ written](../knowledge/04-system-design/design-url-shortener.md) |
| Designing a rate limiter | case study | (uses the notes above) | — | Rate limiter | [✅ written](../knowledge/04-system-design/design-rate-limiter.md) |
| Designing a chat app | case study | (uses the notes above) | — | Chat app | [✅ written](../knowledge/04-system-design/design-chat-app.md) |
| Designing a news feed | case study | (uses the notes above) | — | News feed | [✅ written](../knowledge/04-system-design/design-news-feed.md) |
| Designing a notification system | case study | (uses the notes above) | — | Notification system | [✅ written](../knowledge/04-system-design/design-notification-system.md) |
| Designing a key-value store | case study | (uses the notes above) | — | Key-value store | [✅ written](../knowledge/04-system-design/design-key-value-store.md) |
| Designing a distributed scheduler (cron) | case study | [Distributed periodic scheduling (SRE)](https://sre.google/sre-book/distributed-periodic-scheduling/) | — | — | [✅ written](../knowledge/04-system-design/design-distributed-scheduler.md) |

## Misses
_None logged._
