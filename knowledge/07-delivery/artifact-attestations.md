# Artifact attestations and provenance

*A signed statement of what built an artifact and from which source lets consumers verify it was not swapped.*

```mermaid
flowchart LR
  S["source + workflow"] --> B["build"] --> A["artifact + attestation"] --> V["verify before use"]
```

- **Artifact attestations alone provide SLSA v1.0 Build Level 2.**<sup>1</sup>
- **SLSA is an industry standard** with levels of increasing supply-chain assurance.<sup>1</sup>
- **Building in a shared reusable workflow can reach Build Level 3** by isolating the build from the calling workflow.<sup>1</sup>
- **An attestation links the artifact to its build instructions.**<sup>1</sup>

**Traps and failure modes**
- **Attesting without verifying** gains nothing. ⚠ our guidance.

**See it, go deeper**
- 📘 [Artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations) — SLSA levels · free · ~10 min

**Think it through** — a customer asks how they can trust your release binary. What do you provide?

**Quiz**

<details><summary>Q1 — SLSA level from attestations alone?</summary>

Build Level 2.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An attestation proving it came from your repository's workflow, which they can verify.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations) · official (read from github/docs source, commit 9fb6558)

---
← [Script injection and pinning actions](script-injection-pinning.md) · → [Infrastructure as code and why Terraform](terraform-iac.md)
