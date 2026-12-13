# Container networking and storage

*Containers get isolated networks and throw-away filesystems; publish ports to reach them and use volumes to keep data.*

```mermaid
flowchart LR
  C["Container"] --- N["Network driver<br/>bridge · host · none"]
  C --- V["Volume<br/>kept on host"]
```

- **Networking is on by default** and containers can make outgoing connections; each sees an interface, IP, gateway and DNS.<sup>1</sup>
- **The default network is the "default bridge",** and containers reach the outside by masquerading through the host.<sup>1</sup>
- **Drivers:** bridge (default), host (no isolation from the host), none (fully isolated), overlay (across hosts).<sup>1</sup>
- **Volumes are the preferred way to persist data;** they are managed by Docker and easier to back up or migrate than bind mounts.<sup>2</sup>
- **Bind mounts depend on the host's directory structure and OS.**<sup>2</sup>

**Traps and failure modes**
- **Data in the container filesystem** disappears with the container (⚠ inferred from ephemerality).
- **Host networking removes isolation.**<sup>1</sup>

**See it, go deeper**
- 📘 [Docker networking](https://docs.docker.com/engine/network/) — driver table · free · ~10 min
- 📘 [Volumes](https://docs.docker.com/engine/storage/volumes/) — when to use volumes · free · ~10 min

**Think it through** — a database container is replaced during an upgrade and all data is gone. What was missing?

**Quiz**

<details><summary>Q1 — Preferred persistence mechanism?</summary>

Volumes.<sup>2</sup>
</details>

<details><summary>Q2 — Which driver removes isolation?</summary>

host.<sup>1</sup>
</details>

<details><summary>Q3 — What is the default network?</summary>

The default bridge.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

A volume holding the data directory, so the data outlives the container.
</details>

**Sources** · checked 2026-12-13
1. Docker — [Networking overview](https://docs.docker.com/engine/network/) · vendor
2. Docker — [Volumes](https://docs.docker.com/engine/storage/volumes/) · vendor

---
← [Building good images](building-good-images.md) · → [Building images in CI](building-images-in-ci.md)
