# Providers and the dependency lock file

*Providers are the plugins that know how to talk to each platform; the lock file pins which versions you got.*

```mermaid
flowchart LR
  C["configuration"] --> P["provider plugin"] --> API["cloud API"]
  C --> L[".terraform.lock.hcl"]
```

- **Providers are plugins that extend Terraform to interact with external systems;** every resource type comes from a provider.<sup>1</sup>
- **Modules and providers are the two dependency types,** published and updated independently of Terraform itself.<sup>2</sup>
- **Version constraints in configuration say which versions are compatible;** the lock file remembers which version was selected so future runs make the same choice.<sup>2</sup>
- **The lock file tracks only provider dependencies,** not remote modules; for modules, use an exact version constraint to get the same version every time.<sup>2</sup>
- **It is named .terraform.lock.hcl, lives in the working directory, and is created or updated by terraform init;** commit it to version control so dependency changes get code review.<sup>2</sup>

**Traps and failure modes**
- **Not committing the lock file** lets teammates and CI silently use different provider versions.<sup>2</sup>

**See it, go deeper**
- 📘 [Providers](https://developer.hashicorp.com/terraform/language/providers) — what a provider is · free · ~10 min
- 📘 [Dependency lock file](https://developer.hashicorp.com/terraform/language/files/dependency-lock) — lock file rules · free · ~10 min

**Think it through** — CI suddenly fails after a provider release though nobody changed the code. What was missing?

**Quiz**

<details><summary>Q1 — Which dependencies does the lock file track?</summary>

Providers only.<sup>2</sup>
</details>

<details><summary>Q2 — Which command updates it?</summary>

terraform init.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

A committed lock file pinning the provider version.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Providers](https://developer.hashicorp.com/terraform/language/providers) · official (read 2026-12-13)
2. HashiCorp — [Dependency lock file](https://developer.hashicorp.com/terraform/language/files/dependency-lock) · official (read 2026-12-13)

---
← [Infrastructure as code and why Terraform](terraform-iac.md) · → [The core workflow: init, validate, plan, apply, destroy, fmt](terraform-core-workflow.md)
