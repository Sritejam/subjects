# Versioning releases: semver and Conventional Commits

*A version number is a promise about compatibility, and commit messages in a fixed format can drive it automatically.*

```mermaid
flowchart LR
  F["fix: → PATCH"] --- Ft["feat: → MINOR"] --- B["BREAKING CHANGE → MAJOR"]
```

- **Semantic Versioning needs a declared public API.**<sup>1</sup>
- **Version is MAJOR.MINOR.PATCH,** non-negative integers without leading zeroes.<sup>1</sup>
- **Bug fixes bump patch; backward-compatible additions bump minor; backward-incompatible changes bump major.**<sup>1</sup>
- **Conventional Commits describe features, fixes and breaking changes in commit messages** and map to SemVer.<sup>2</sup>
- **feat → MINOR; a footer BREAKING CHANGE (or ! after the type) → MAJOR;** other types such as build, chore, ci, docs, refactor, perf, test have no SemVer effect unless breaking.<sup>2</sup>

**Traps and failure modes**
- **Declaring no public API** makes the numbers meaningless.<sup>1</sup>

**See it, go deeper**
- 📘 [Semantic Versioning 2.0.0](https://semver.org/) — read the summary · free · ~10 min
- 📘 [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) — types table · free · ~10 min

**Think it through** — a library removes a function and publishes 1.4.3 -> 1.4.4. What is wrong?

**Quiz**

<details><summary>Q1 — What does a minor bump mean?</summary>

Backward-compatible additions.<sup>1</sup>
</details>

<details><summary>Q2 — Which commit type maps to MINOR?</summary>

feat.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

A breaking change needs a major bump (2.0.0).
</details>

**Sources** · checked 2026-12-13
1. SemVer.org — [Semantic Versioning 2.0.0](https://semver.org/) · official specification
2. Conventional Commits — [Specification 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) · official specification

---
← [Deployment strategies: rolling, blue/green, canary](deployment-strategies.md) · → [How GitHub Actions works: workflows, events, jobs, steps, runners](actions-how-it-works.md)
