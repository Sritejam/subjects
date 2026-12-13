# Encryption and keys: default, CMEK, EKM

*Everything is encrypted at rest; you choose who controls the keys.*

```mermaid
flowchart LR
  G["Google-managed"] --- C["CMEK (Cloud KMS)"] --- E["EKM (outside Google)"]
```

- **Google encrypts all customer content at rest by default,** with no action required.<sup>1</sup>
- **CMEK gives you ownership and control of the Cloud KMS keys protecting your data at rest.**<sup>2</sup>
- **Services using your keys have a CMEK integration.**<sup>2</sup>
- **Cloud EKM lets you use keys managed in an external key manager** reached via the internet or a VPC.<sup>3</sup>

**Traps and failure modes**
- **CMEK adds operational duty:** losing or disabling the key makes data unreadable. ⚠ our reasoning; confirm.

**See it, go deeper**
- 📘 [Default encryption](https://docs.cloud.google.com/docs/security/encryption/default-encryption) — overview · free · ~10 min
- 📘 [CMEK](https://docs.cloud.google.com/kms/docs/cmek) — overview · free · ~10 min
- 📘 [Cloud EKM](https://docs.cloud.google.com/kms/docs/ekm) — overview · free · ~10 min

**Think it through** — a regulator wants you to hold the keys. Which option?

**Quiz**

<details><summary>Q1 — Is default encryption automatic?</summary>

Yes.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

CMEK (or EKM for keys held outside Google).
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Default encryption](https://docs.cloud.google.com/docs/security/encryption/default-encryption) · official (read 2026-12-13)
2. Google Cloud — [CMEK](https://docs.cloud.google.com/kms/docs/cmek) · official (read 2026-12-13)
3. Google Cloud — [Cloud EKM](https://docs.cloud.google.com/kms/docs/ekm) · official (read 2026-12-13)

---
← [VPC Service Controls and Access Context Manager](vpc-service-controls.md) · → [Secret Manager](secret-manager.md)
