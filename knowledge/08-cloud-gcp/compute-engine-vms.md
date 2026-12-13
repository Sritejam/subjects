# Compute Engine VMs: machine types, Spot VMs, disks, OS Login

*Rent virtual machines, choose their shape, and decide how to pay and how people log in.*

```mermaid
flowchart LR
  M["machine family/series/type"] --> VM["VM"] --> D["disks"]
  VM --> OS["OS Login (IAM-based SSH)"]
```

- **Machine families are divided into series and predefined machine types.**<sup>1</sup>
- **Spot VMs use excess capacity at significant discounts but can be preempted at any time.**<sup>2</sup>
- **OS Login manages SSH access with IAM instead of individual SSH keys** and is the recommended way for many users.<sup>3</sup>
- **A connected user can use all IAM permissions of the service account attached to the VM.**<sup>3</sup>

**Traps and failure modes**
- **Running state you cannot lose on Spot VMs.** They can be reclaimed.<sup>2</sup>

**See it, go deeper**
- 📘 [Machine families](https://docs.cloud.google.com/compute/docs/machine-resource) — overview · free · ~10 min
- 📘 [Spot VMs](https://docs.cloud.google.com/compute/docs/instances/spot) — overview · free · ~10 min
- 📘 [OS Login](https://docs.cloud.google.com/compute/docs/oslogin) — overview · free · ~10 min

**Think it through** — a nightly batch job tolerates restarts. How to cut cost?

**Quiz**

<details><summary>Q1 — Risk of Spot VMs?</summary>

Preemption at any time.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Run it on Spot VMs.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Machine families](https://docs.cloud.google.com/compute/docs/machine-resource) · official (read 2026-12-13)
2. Google Cloud — [Spot VMs](https://docs.cloud.google.com/compute/docs/instances/spot) · official (read 2026-12-13)
3. Google Cloud — [OS Login](https://docs.cloud.google.com/compute/docs/oslogin) · official (read 2026-12-13)

---
← [Choosing compute: Compute Engine, GKE, Cloud Run, Cloud Run functions](choosing-compute.md) · → [Managed instance groups and autoscaling](managed-instance-groups.md)
