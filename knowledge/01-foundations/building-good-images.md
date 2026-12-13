# Building good images

*Small, cache-friendly, single-purpose images build faster and expose less; layer order is the lever.*

```mermaid
flowchart TB
  A["Dockerfile steps"] --> B["Each step = a layer"] --> C{"Cache hit?"}
  C -->|"yes"| D["reuse"]
  C -->|"no"| E["rebuild this and later layers"]
```

- **Use a small, trusted base image.** Fewer dependencies mean faster downloads and a smaller attack surface.<sup>1</sup>
- **Docker reuses unchanged steps from the build cache;** a changed step invalidates the later ones, so put rarely changing steps first.<sup>1</sup>
- **Exclude files with .dockerignore** instead of restructuring the repository.<sup>1</sup>
- **Make containers ephemeral:** one concern per container (web, database, cache each separate).<sup>1</sup>
- **Pin base image versions.** A tag like 3.21 resolves to the latest patch at build time; for full supply-chain integrity pin a digest.<sup>1</sup>
- **Force fresh builds when needed:** --pull checks for a newer base, --no-cache rebuilds everything.<sup>1</sup>

**Traps and failure modes**
- **Copying all source before installing dependencies** busts the cache on every edit. ⚠ our reading of the cache rule.
- **Floating tags** change underneath you.<sup>1</sup>

**See it, go deeper**
- 📘 [Building best practices](https://docs.docker.com/build/building/best-practices/) — read the cache and pinning sections · free · ~15 min

**Think it through** — every code change makes the image rebuild for 6 minutes. What do you ask the AI to restructure?

**Quiz**

<details><summary>Q1 — What does --no-cache do?</summary>

Rebuilds all layers from scratch.<sup>1</sup>
</details>

<details><summary>Q2 — Why pin versions?</summary>

Tags move; pinning keeps builds reproducible.<sup>1</sup>
</details>

<details><summary>Q3 — What is .dockerignore for?</summary>

Keeping irrelevant files out of the build.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Order the Dockerfile so dependency steps come before frequently changing code, so the cache survives.
</details>

**Sources** · checked 2026-12-13
1. Docker — [Building best practices](https://docs.docker.com/build/building/best-practices/) · vendor

---
← [Containers and images](containers-and-images.md) · → [Container networking and storage](container-networking-storage.md)
