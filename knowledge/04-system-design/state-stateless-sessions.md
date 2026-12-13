# State: stateless vs stateful services, sessions vs tokens

*Stateless servers can be added and removed freely; state has to live somewhere else, and that place becomes your hardest scaling problem.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A1["app 1"]
  LB --> A2["app 2"]
  A1 --> S["shared state:<br/>DB / cache"]
  A2 --> S
```

- **HTTP is stateless by default.** Cookies let a server remember state: it sends a small piece of data, the browser stores it and sends it back.<sup>1</sup>
- **Typical sign-in:** the user sends credentials, the server recognises later requests from the same browser via the cookie.<sup>1</sup>
- **A stateless service keeps nothing between requests,** so any replica can serve any request. ⚠ definition not in the pages read.
- **Critical state needs care.** Processes crash and restart; keeping a consistent view of state across them calls for distributed consensus.<sup>2</sup>
- **Session vs token:** a server-side session stores data on the server (needs shared storage when scaled out); a signed token carries the data to the client. ⚠ not sourced here; see Security chapter.

**Traps and failure modes**
- **Sticky sessions hide state in one server;** it dies with that server. ⚠ our guidance.

**See it, go deeper**
- 📘 [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — sign-in example · free · ~10 min

**Think it through** — after you scale from 1 to 4 app servers, users get logged out randomly. Why, and what are two fixes?

**Quiz**

<details><summary>Q1 — Is HTTP stateful?</summary>

No, stateless by default; cookies add state.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Sessions live in one server's memory. Fix: shared session store (cache/database) or signed tokens.
</details>

**Sources** · checked 2026-12-13
1. MDN — [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) · reference
2. Google SRE book — [Managing critical state](https://sre.google/sre-book/managing-critical-state/) · official (Google)

---
← [Availability and failure domains](availability-failure-domains.md) · → [Load balancing](load-balancing.md)
