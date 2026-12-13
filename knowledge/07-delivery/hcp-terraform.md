# HCP Terraform: workspaces, projects, governance

*A hosted place to run Terraform together: shared state, controlled runs, policy.*

```mermaid
flowchart LR
  VCS["repo"] --> W["workspace"] --> R["remote run"] --> S["state"]
```

- **HCP Terraform helps teams use Terraform together,** with shared state, access controls for approving changes, a private registry and policy controls.<sup>1</sup>
- **It manages runs in a consistent remote environment.**<sup>1</sup>
- **A workspace holds everything for one infrastructure collection** like a separate working directory.<sup>2</sup>
- **Policies govern configuration contents;** they work with workspaces and Stacks.<sup>3</sup>
- **Managing project permissions needs a paid edition.**<sup>4</sup>

**Traps and failure modes**
- **Using a backend block** with HCP workspaces conflicts with the cloud block.<sup>5</sup>

**See it, go deeper**
- 📘 [HCP Terraform](https://developer.hashicorp.com/terraform/cloud-docs) — overview · free · ~10 min
- 📘 [Workspaces](https://developer.hashicorp.com/terraform/cloud-docs/workspaces) — contents · free · ~10 min

**Think it through** — ten teams share one cloud account. How do you separate state and rules?

**Quiz**

<details><summary>Q1 — What is a workspace?</summary>

A group of infrastructure managed together.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Separate workspaces under projects with policies.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [HCP Terraform](https://developer.hashicorp.com/terraform/cloud-docs) · official (read 2026-12-13)
2. HashiCorp — [Workspaces](https://developer.hashicorp.com/terraform/cloud-docs/workspaces) · official (read 2026-12-13)
3. HashiCorp — [Policy enforcement](https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement) · official (read 2026-12-13)
4. HashiCorp — [Projects](https://developer.hashicorp.com/terraform/cloud-docs/projects) · official (read 2026-12-13)
5. HashiCorp — [Backend block](https://developer.hashicorp.com/terraform/language/backend) · official (read 2026-12-13)

---
← [Inspecting state and debugging](terraform-state-debugging.md)
