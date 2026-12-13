# Resource hierarchy: organisation, folders, projects

*Google Cloud resources sit in a tree; access and policy flow down it.*

```mermaid
flowchart TD
  O["Organization"] --> F["Folder"] --> P["Project"] --> R["Resources: VMs, buckets"]
```

- **The hierarchy organises resources as organizations, folders and projects** in a parent-child structure.<sup>1</sup>
- **Organization is the root, folders are optional groupings, projects hold the actual service resources** such as VMs and buckets.<sup>1</sup>
- **Every resource except the top one has exactly one parent.**<sup>1</sup>
- **Ownership:** a resource's lifecycle is bound to its parent, and projects belong to the organization, not to the employee who created them.<sup>1</sup>
- **Inheritance:** access control and organization policies attach at any level and flow down.<sup>1</sup>

**Traps and failure modes**
- **Everything in one project** removes the boundaries that quotas, billing and access rely on. ⚠ our guidance.

**See it, go deeper**
- 📘 [Resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy) — overview · free · ~10 min

**Think it through** — a developer leaves and their personal project hosted production. What would the hierarchy have prevented?

**Quiz**

<details><summary>Q1 — What are the three levels?</summary>

Organization, folders, projects.<sup>1</sup>
</details>

<details><summary>Q2 — Where do VMs live?</summary>

In projects.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Projects belong to the organization, so ownership and access survive the person.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy) · official (read 2026-12-13)

---
→ [Organization policies](organization-policies.md)
