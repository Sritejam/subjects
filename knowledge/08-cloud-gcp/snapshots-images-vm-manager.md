# Snapshots, images and VM Manager

*Back up disks, define what new VMs boot from, and patch fleets.*

```mermaid
flowchart LR
  D["disk"] --> S["snapshot"] --> N["new disk"]
  I["OS image"] --> B["boot disk"]
```

- **A snapshot can create a new disk with the captured data** that reaches full performance immediately.<sup>1</sup>
- **Standard snapshots are geo-redundant backups of a single disk,** attached or not; use a machine image to back up a whole VM.<sup>1</sup>
- **OS images create boot disks;** public images are maintained by Google, communities and vendors.<sup>2</sup>
- **VM Manager manages operating systems across large Windows and Linux VM fleets,** including patching and compliance reporting.<sup>3</sup>

**Traps and failure modes**
- **Backing up only disks** when you need the whole VM configuration.<sup>1</sup>

**See it, go deeper**
- 📘 [Snapshots](https://docs.cloud.google.com/compute/docs/disks/snapshots) — overview · free · ~10 min
- 📘 [Images](https://docs.cloud.google.com/compute/docs/images) — overview · free · ~10 min
- 📘 [VM Manager](https://docs.cloud.google.com/compute/vm-manager/docs/overview) — overview · free · ~10 min

**Think it through** — you must patch 400 VMs monthly. Which service?

**Quiz**

<details><summary>Q1 — Snapshot versus machine image?</summary>

Single disk versus whole VM.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

VM Manager Patch.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Snapshots](https://docs.cloud.google.com/compute/docs/disks/snapshots) · official (read 2026-12-13)
2. Google Cloud — [Images](https://docs.cloud.google.com/compute/docs/images) · official (read 2026-12-13)
3. Google Cloud — [VM Manager](https://docs.cloud.google.com/compute/vm-manager/docs/overview) · official (read 2026-12-13)

---
← [Managed instance groups and autoscaling](managed-instance-groups.md) · → [Cloud Run: services, revisions, traffic splitting, scaling](cloud-run.md)
