# Containers and images

*A container is an isolated ordinary process; an image is the frozen, layered package it starts from; together they make "works on my machine" travel.*

```mermaid
flowchart LR
  I["Image<br/>immutable layers"] --> C1["Container 1"]
  I --> C2["Container 2"]
  R["Registry"] -->|"pull"| I
```

- **A container is an ordinary process running in isolation,** not a whole computer.<sup>1</sup>
- **A virtual machine instead pretends to be a whole computer** on a hypervisor.<sup>1</sup>
- **An image packages everything a container needs:** OS files, runtime, dependencies, code and the start command.<sup>1</sup>
- **Images are immutable and made of layers.** To change one you build a new one; containers from one image start with identical files.<sup>1</sup>
- **Image names have a registry, repository and tag,** for example docker.io/library/node:22-slim.<sup>1</sup>
- **The problem it solves:** same versions on every laptop, CI and production.<sup>1</sup>

**Traps and failure modes**
- **Treating a container like a VM** to keep data inside. See volumes.<sup>2</sup>

**See it, go deeper**
- 📘 [What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) — guide with simulated terminals · free · ~15 min

**Think it through** — your team says "it works on my machine" about a Node app. How does an image fix this?

**Quiz**

<details><summary>Q1 — Container versus VM?</summary>

A container is an isolated process; a VM emulates a whole computer.<sup>1</sup>
</details>

<details><summary>Q2 — Why are images immutable?</summary>

So every container from one image starts identical.<sup>1</sup>
</details>

<details><summary>Q3 — Parts of an image name?</summary>

Registry, repository, tag.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Everyone and CI run the same immutable image, so the Node version and dependencies are identical.
</details>

**Sources** · checked 2026-12-13
1. Docker — [What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) · vendor
2. Docker — [Volumes](https://docs.docker.com/engine/storage/volumes/) · vendor

---
← [Pull requests and code review](github-pull-requests.md) · → [Building good images](building-good-images.md)
