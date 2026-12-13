# System design

*How to put building blocks together so a system scales, stays up and stays understandable.*

```mermaid
mindmap
  root((System design))
    Foundations
      Pillars
      Estimation
      Availability
      State
    Building blocks
      Load balancing, CDN
      Caching
      Queues
      Microservices
    Distributed data
      Consistency
      CAP, consensus
      Sharding
      Sagas
      Locks
    Resilience
      Rate limiting
      Retries, breakers
      Cascading failures
      Cost
    Practice designs
      Six case studies
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 📘 Cloud Load Balancing — compare L4 and L7 types → [Load balancing](load-balancing.md)
- 📘 SRE: addressing cascading failures — the domino example → [Cascading failures](cascading-failures.md)

**Notes in this chapter**
1. [Design principles: the well-architected pillars](well-architected-pillars.md)
2. [Back-of-the-envelope estimation](back-of-envelope-estimation.md)
3. [Availability and failure domains](availability-failure-domains.md)
4. [State: stateless vs stateful services, sessions vs tokens](state-stateless-sessions.md)
5. [Load balancing](load-balancing.md)
6. [CDNs](cdns.md)
7. [Caching in system design](caching-in-design.md)
8. [Queues and pub/sub](queues-pubsub.md)
9. [Microservices vs monolith](microservices-vs-monolith.md)
10. [Replication and consistency: the system view](consistency-system-view.md)
11. [CAP and consensus](cap-consensus.md)
12. [Sharding and consistent hashing](sharding-consistent-hashing.md)
13. [Distributed transactions: sagas and the outbox](distributed-transactions-sagas.md)
14. [Locks, leases and fencing](locks-leases-fencing.md)
15. [Rate limiting and load shedding](rate-limiting-load-shedding.md)
16. [Retries, backoff and circuit breakers](retries-backoff-circuit-breakers.md)
17. [Cascading failures](cascading-failures.md)
18. [Cost-aware design](cost-aware-design.md)
19. [Designing a URL shortener](design-url-shortener.md)
20. [Designing a rate limiter](design-rate-limiter.md)
21. [Designing a chat app](design-chat-app.md)
22. [Designing a news feed](design-news-feed.md)
23. [Designing a notification system](design-notification-system.md)
24. [Designing a key-value store](design-key-value-store.md)
25. [Designing a distributed scheduler (cron)](design-distributed-scheduler.md)
