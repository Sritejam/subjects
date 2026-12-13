# Choosing compute: Compute Engine, GKE, Cloud Run, Cloud Run functions

*Pick the level of control you want to own: VMs, containers on Kubernetes, or a managed platform.*

```mermaid
flowchart LR
  V["Compute Engine: you run VMs"] --- K["GKE: you run clusters"] --- R["Cloud Run: Google runs it"]
```

- **Compute Engine instances are VMs or bare-metal machines on Google's infrastructure.**<sup>1</sup>
- **Cloud Run is a fully managed platform for running code, functions or containers,** in any language that you can build into an image.<sup>2</sup>
- **Cloud Run can build the container from source** for common languages.<sup>2</sup>
- **More control means more to operate:** VMs you patch and scale; Cloud Run removes that work. ⚠ our reading; official comparison page not found.
- **GKE sits between;** see [the Kubernetes volume](../09-kubernetes-gke/README.md). ⚠ not sourced here.

**Traps and failure modes**
- **Choosing Kubernetes for a single small service** adds cluster operations nobody needs. ⚠ our guidance.

**See it, go deeper**
- 📘 [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances) — overview · free · ~10 min
- 📘 [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) — overview · free · ~10 min

**Think it through** — a stateless web API with spiky traffic and a two-person team. Which compute?

**Quiz**

<details><summary>Q1 — What is a Compute Engine instance?</summary>

A VM or bare-metal machine.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Cloud Run: nothing to patch and it scales with demand.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances) · official (read 2026-12-13)
2. Google Cloud — [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) · official (read 2026-12-13)

---
← [APIs, quotas and the gcloud CLI](apis-quotas-gcloud.md) · → [Compute Engine VMs: machine types, Spot VMs, disks, OS Login](compute-engine-vms.md)
