# DNS

*The phone book of the internet: names become addresses through a distributed, cached lookup, which is also why DNS changes are slow and DNS failures look like everything is down.*

```mermaid
flowchart LR
  U["App"] --> R["Resolver"] --> N["Name servers<br/>hierarchy"]
  R -.->|"cache"| R
  N --> A["IP address"]
```

- **DNS is a hierarchical, decentralised naming system** that maps domain names to resources such as IP addresses (a DNS lookup); reverse DNS goes from address to name.<sup>1</sup>
- **It replaced a single HOSTS.TXT file** that every host downloaded, which stopped scaling.<sup>2</sup>
- **The database is distributed with local caching** for performance, and the data's owner controls the trade-off between update speed and cache accuracy.<sup>2</sup>
- **Organisations run redundant name servers;** programs ask through resolvers.<sup>2</sup>
- **Cache lifetime (TTL) is how that trade-off is set.** ⚠ the word TTL not seen in the RFC extract read.

**Traps and failure modes**
- **"It works for me" after a DNS change.** Old answers live in caches until they expire. ⚠ inferred from the caching design.<sup>2</sup>
- **DNS as a hidden dependency.** If names do not resolve, healthy servers look dead.

**See it, go deeper**
- 📘 [DNS (MDN glossary)](https://developer.mozilla.org/en-US/docs/Glossary/DNS) — short definition · free · ~3 min
- 📘 [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034) — section 2 on why and how · free · ~15 min

**Think it through** — you move a site to a new server and update its DNS record. Half the users still land on the old server for an hour. Why, and how could you have prepared?

**Quiz**

<details><summary>Q1 — What problem did DNS replace?</summary>

The single HOSTS.TXT file.<sup>2</sup>
</details>

<details><summary>Q2 — What is reverse DNS?</summary>

Finding the name for an IP address.<sup>1</sup>
</details>

<details><summary>Q3 — Why cache DNS answers?</summary>

Performance in a huge distributed database.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Resolvers cached the old answer. Lower the record's cache lifetime before the move (⚠ TTL not sourced here).
</details>

**Sources** · checked 2026-12-13
1. MDN — [DNS (glossary)](https://developer.mozilla.org/en-US/docs/Glossary/DNS) · reference
2. IETF — [RFC 1034: Domain names, concepts and facilities](https://www.rfc-editor.org/rfc/rfc1034) · official standard

---
← [How the internet works: IP, TCP, TLS](how-the-internet-works.md) · → [HTTP: requests, responses, versions](http-basics.md)
