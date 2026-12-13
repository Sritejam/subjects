# Deployment strategies: rolling, blue/green, canary

*How you replace the old version decides how much of your users see a bad release and how fast you can undo it.*

```mermaid
flowchart LR
  U["traffic"] --> B["blue: v1"]
  U -.->|"switch"| G["green: v2"]
```

- **In-place: stop the old version, install the new one on the same machines.** No new infrastructure, but availability can suffer; it can be all-at-once (outage) or rolling.<sup>1</sup>
- **Blue/green runs two identical environments** and shifts traffic from old (blue) to new (green); you can test green before the switch and roll back on problems.<sup>1</sup>
- **Canary exposes a small part of traffic first** to reduce the risk of a bad version hitting everyone.<sup>1</sup>
- **Google Cloud Deploy supports standard and canary strategies:** canary rolls out progressively to part of the infrastructure and tests there before going wider; standard deploys to targets with easy rollback.<sup>2</sup>
- **Cost:** blue/green doubles capacity for a while. ⚠ our reading.

**Traps and failure modes**
- **Database changes** that break the old version make rollback impossible. ⚠ our guidance.

**See it, go deeper**
- 📘 [AWS: deployment strategies](https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/deployment-strategies.html) — definitions · free · ~10 min
- 📘 [Cloud Deploy strategies](https://docs.cloud.google.com/deploy/docs/deployment-strategies) — standard vs canary · free · ~5 min

**Think it through** — a release has a subtle bug that only shows under real traffic. Which strategy limits the damage?

**Quiz**

<details><summary>Q1 — Blue/green in one line?</summary>

Two identical environments with traffic switched between them.<sup>1</sup>
</details>

<details><summary>Q2 — Why canary?</summary>

Reduces risk by exposing few users first.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Canary: only a small share of users get it, and you roll back when metrics degrade.
</details>

**Sources** · checked 2026-12-13
1. AWS — [Deployment strategies](https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/deployment-strategies.html) · official
2. Google Cloud — [Cloud Deploy deployment strategies](https://docs.cloud.google.com/deploy/docs/deployment-strategies) · official

---
← [CI and CD: what each stage buys you](ci-cd-concepts.md) · → [Versioning releases: semver and Conventional Commits](semver-conventional-commits.md)
