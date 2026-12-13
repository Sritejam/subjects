# Building images in CI

*CI builds and pushes the same image on every change, signed in with a token stored as a secret.*

```mermaid
flowchart LR
  P["push / PR"] --> W["workflow"] --> B["build image"] --> T{"push?"}
  T -->|"yes"| R["registry"]
```

- **Docker offers a GitHub Builder with reusable workflows** and separate Docker GitHub Actions for custom steps.<sup>1</sup>
- **Pushing needs registry credentials stored as repository secrets** (Settings → Secrets and variables → Actions).<sup>1</sup>
- **The sample workflow runs on pushes and pull requests,** and with push disabled it skips login and signing.<sup>1</sup>
- **The builder can sign attestation manifests** when pushing (sign: auto).<sup>1</sup>

**Traps and failure modes**
- **Long-lived registry tokens in plain text.** Use secrets. See Delivery (OIDC).<sup>1</sup>

**See it, go deeper**
- 📘 [Docker Build with GitHub Actions](https://docs.docker.com/build/ci/github-actions/) — the starter workflow · free · ~10 min

**Think it through** — PRs should build the image but not publish it. Which setting expresses that?

**Quiz**

<details><summary>Q1 — Where do registry tokens go?</summary>

GitHub Actions secrets.<sup>1</sup>
</details>

<details><summary>Q2 — What does push: false do?</summary>

Skips registry login and signing.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Run the workflow on pull requests with push disabled, so no login or publish happens.
</details>

**Sources** · checked 2026-12-13
1. Docker — [Docker Build with GitHub Actions](https://docs.docker.com/build/ci/github-actions/) · vendor

---
← [Container networking and storage](container-networking-storage.md)
