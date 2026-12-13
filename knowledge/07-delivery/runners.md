# Runners: GitHub-hosted, self-hosted, runner groups

*Hosted runners are clean and managed; self-hosted give control and cost you the maintenance and security.*

```mermaid
flowchart LR
  J["job"] --> H["GitHub-hosted: clean VM, maintained"]
  J --> S["Self-hosted: your hardware"]
  S --> G["runner group: who may use"]
```

- **Hosted runners are Linux, Windows or macOS VMs with the runner app and tools preinstalled;** maintenance is handled for you.<sup>1</sup>
- **Larger runners** (more cores, GPU) are available on paid plans.<sup>1</sup>
- **Self-hosted runners run on your own infrastructure:** more control over hardware and software, free to use but you maintain and secure them; only the runner app auto-updates.<sup>2</sup>
- **Self-hosted runners need not be clean between jobs.**<sup>2</sup>
- **Runner groups enforce access policy:** organise runners, restrict which organisations and repositories use them, route jobs to a group, and set concurrency limits.<sup>3</sup>

**Traps and failure modes**
- **Self-hosted runners on public repos** can run untrusted code on your network. ⚠ our guidance.

**See it, go deeper**
- 📘 [GitHub-hosted runners](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners) — overview · free · ~5 min
- 📘 [Self-hosted runners](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners) — trade-offs · free · ~10 min

**Think it through** — a build needs access to an internal database and 64 GB RAM. Which runner?

**Quiz**

<details><summary>Q1 — What do runner groups do?</summary>

Control which repos can use which runners and route jobs.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Self-hosted (or larger runners with private networking), accepting the maintenance duty.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [GitHub-hosted runners](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Self-hosted runners](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners) · official (read from github/docs source, commit 9fb6558)
3. GitHub Docs — [Runner groups](https://docs.github.com/en/actions/concepts/runners/runner-groups) · official (read from github/docs source, commit 9fb6558)

---
← [Custom actions: JavaScript, Docker, composite](custom-actions.md) · → [Governing Actions in an organisation](governing-actions-org.md)
