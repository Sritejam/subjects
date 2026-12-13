# Managed instance groups and autoscaling

*A fleet of identical VMs that heals and scales itself.*

```mermaid
flowchart LR
  T["template"] --> M["MIG"] --> V1["VM"]
  M --> V2["VM"]
```

- **An instance group manages VMs as one entity.**<sup>1</sup>
- **Managed instance groups run apps on multiple identical VMs.**<sup>1</sup>
- **Automated MIG services: autoscaling, autohealing, regional (multi-zone) deployment, automatic updating.**<sup>1</sup>
- **Unmanaged groups only load-balance a fleet you manage yourself.**<sup>1</sup>

**Traps and failure modes**
- **Unmanaged groups** give none of the automation.<sup>1</sup>

**See it, go deeper**
- 📘 [Instance groups](https://docs.cloud.google.com/compute/docs/instance-groups) — overview · free · ~10 min

**Think it through** — a VM in your web fleet crashes at 3am. What brings it back?

**Quiz**

<details><summary>Q1 — What does a MIG add?</summary>

Autoscaling, autohealing, multi-zone, auto updates.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

MIG autohealing.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Instance groups](https://docs.cloud.google.com/compute/docs/instance-groups) · official (read 2026-12-13)

---
← [Compute Engine VMs: machine types, Spot VMs, disks, OS Login](compute-engine-vms.md) · → [Snapshots, images and VM Manager](snapshots-images-vm-manager.md)
