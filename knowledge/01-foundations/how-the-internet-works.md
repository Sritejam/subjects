# How the internet works: IP, TCP, TLS

*Networks of networks pass small packets by address; TCP makes them a reliable stream and TLS makes that stream private.*

```mermaid
flowchart TB
  A["App: HTTP"] --> B["TLS: encrypt, prove identity"] --> C["TCP: ordered reliable stream"] --> D["IP: addresses, routing"] --> E["Links: cable, Wi-Fi"]
```

- **The Internet is a large network of computers that communicate together;** it is the backbone of the Web, not the same thing.<sup>1</sup>
- **A switch links local computers by MAC address** (a "fingerprint" for delivery within a local network); connecting everything by MAC alone does not scale.<sup>1</sup>
- **Routers connect separate networks and use IP addresses,** like street addresses with a shared prefix, so one rule can cover a whole group.<sup>1</sup>
- **TCP lets two hosts exchange data streams with guaranteed, in-order delivery,** and uses congestion control that starts small and grows.<sup>2</sup>
- **TLS protects against eavesdropping and tampering.** A server must show a valid digital certificate to prove its identity; browsers dropped TLS 1.0/1.1 in 2020, so use 1.2 or 1.3.<sup>3</sup>

**Traps and failure modes**
- **Mixing up "Internet" and "Web".** The Web runs on the Internet.<sup>1</sup>
- **Old TLS versions** make browsers fail with a connection error.<sup>3</sup>

**See it, go deeper**
- 📘 [How does the Internet work?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) — read the switch → router steps · free · ~10 min

**Think it through** — users report "secure connection failed" only on one old internal tool. What is the likely cause?

**Quiz**

<details><summary>Q1 — Why routers and IP addresses, not just switches?</summary>

MAC addresses have no hierarchy; IP prefixes let routers keep one rule per group.<sup>1</sup>
</details>

<details><summary>Q2 — What does TCP guarantee?</summary>

Delivery and order.<sup>2</sup>
</details>

<details><summary>Q3 — What does a TLS certificate prove?</summary>

The server's identity.<sup>3</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

The server only speaks TLS 1.0/1.1, which modern browsers removed; enable TLS 1.2 or 1.3.
</details>

**Sources** · checked 2026-12-13
1. MDN — [How does the Internet work?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) · reference
2. MDN — [TCP (glossary)](https://developer.mozilla.org/en-US/docs/Glossary/TCP) · reference
3. MDN — [TLS (glossary)](https://developer.mozilla.org/en-US/docs/Glossary/TLS) · reference

---
← [Shell essentials: navigation, pipes, exit codes](shell-essentials.md) · → [DNS](dns.md)
