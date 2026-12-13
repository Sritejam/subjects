# Tracker: Cloud: GCP

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject, by concept (not by exam section), so one note serves both exams. Built 2026-12-13 from the official [Associate Cloud Engineer exam guide](https://cloud.google.com/learn/certification/guides/cloud-engineer) and the [Professional Cloud Security Engineer exam guide](https://services.google.com/fh/files/misc/professional_cloud_security_engineer_exam_guide_english.pdf); every source link opened 2026-12-13. Google-specific security services live here; general security principles in [10-security](10-security.md). ⚠ = source still to find.

### A · Organisation, identity and access

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Resource hierarchy: organisation, folders, projects | how policies and IAM inherit; projects as the unit of billing and APIs | [Resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy) | ACE 1.1 · PCSE 1.5 | 1.1 Setting up cloud projects and accounts; Resource hierarchy and organization policies | — |
| Organization policies | constraints, custom policies, inheritance, drift | [Organization Policy overview](https://docs.cloud.google.com/organization-policy/overview) | ACE 1.1 · PCSE 1.5, 4.1 | Resource hierarchy and organization policies | — |
| IAM: principals, roles and policies | basic vs predefined vs custom roles, allow policies, inheritance, groups | [IAM overview](https://docs.cloud.google.com/iam/docs/overview) · [Roles](https://docs.cloud.google.com/iam/docs/roles-overview) | ACE 1.1, 5.1 · PCSE 1.4 | 5.1 Managing IAM; IAM roles and policies | — |
| IAM conditions, deny policies and Privileged Access Manager | conditional and temporary access, separation of duties, Policy Intelligence | [Conditions](https://docs.cloud.google.com/iam/docs/conditions-overview) · [Deny policies](https://docs.cloud.google.com/iam/docs/deny-overview) · [PAM](https://docs.cloud.google.com/iam/docs/pam-overview) | PCSE 1.4 |  | — |
| Service accounts: keys, impersonation, short-lived credentials | when to use one, default SAs, avoiding keys, impersonation | [Service accounts](https://docs.cloud.google.com/iam/docs/service-account-overview) · [Best practices](https://docs.cloud.google.com/iam/docs/best-practices-service-accounts) | ACE 5.2 · PCSE 1.2 | 5.2 Managing service accounts; Service accounts | — |
| Workload and Workforce Identity Federation | external workloads and users without keys | [Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation) · [Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation) | PCSE 1.1, 1.2 |  | — |
| Cloud Identity: users, groups, SSO, 2-step verification | directory sync, super admins, user lifecycle | [Cloud Identity](https://docs.cloud.google.com/identity/docs/overview) | ACE 1.1 · PCSE 1.1, 1.3 | Cloud Identity (users, groups, SSO) | — |
| Billing: accounts, budgets, alerts and exports | linking projects, budgets, export to BigQuery | [Billing concepts](https://docs.cloud.google.com/billing/docs/concepts) · [Budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets) · [Export to BigQuery](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) | ACE 1.2 | 1.2 Managing billing configuration | — |
| APIs, quotas and the gcloud CLI | enabling APIs, quotas and increases, gcloud and Cloud Shell | [Quotas](https://docs.cloud.google.com/docs/quotas/overview) · [gcloud CLI](https://docs.cloud.google.com/sdk/gcloud) · [Cloud Shell](https://docs.cloud.google.com/shell/docs) | ACE 1.1 |  | — |

### B · Compute

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Choosing compute: Compute Engine, GKE, Cloud Run, Cloud Run functions | the decision by workload, control and ops effort | ⚠ official comparison page to find; per-product: [Compute Engine](https://docs.cloud.google.com/compute/docs/instances) · [Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) | ACE 2.1, 3.3 | 2.1 Planning and configuring compute resources | — |
| Compute Engine VMs: machine types, Spot VMs, disks, OS Login | launching, SSH and OS Login, availability policy | [Instances](https://docs.cloud.google.com/compute/docs/instances) · [Spot VMs](https://docs.cloud.google.com/compute/docs/instances/spot) · [OS Login](https://docs.cloud.google.com/compute/docs/oslogin) | ACE 2.1, 3.1, 4.1 | 3.1 Compute Engine resources; 4.1 Managing Compute Engine resources | — |
| Managed instance groups and autoscaling | instance templates, autoscaling, autohealing | [Instance groups](https://docs.cloud.google.com/compute/docs/instance-groups) | ACE 3.1 |  | — |
| Snapshots, images and VM Manager | backups of disks, custom images, patching | [Snapshots](https://docs.cloud.google.com/compute/docs/disks/snapshots) · [Images](https://docs.cloud.google.com/compute/docs/images) · [VM Manager](https://docs.cloud.google.com/compute/vm-manager/docs/overview) | ACE 3.1, 4.1 · PCSE 4.1 |  | — |
| Cloud Run: services, revisions, traffic splitting, scaling | deploy new versions, split traffic, autoscaling limits | [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) · [Rollouts and traffic](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration) | ACE 3.3, 4.3 | 3.3 Cloud Run and Cloud Functions resources; 4.3 Managing Cloud Run resources | — |
| Event-driven apps: Cloud Run functions, Eventarc, Pub/Sub triggers | reacting to Storage and Pub/Sub events | [Eventarc](https://docs.cloud.google.com/eventarc/docs/overview) · [Cloud Run functions](https://docs.cloud.google.com/functions/docs/concepts/overview) | ACE 3.3 |  | — |
| GKE on the exam | clusters, node pools, autoscaling, Artifact Registry access → see [Kubernetes and GKE](../knowledge/09-kubernetes-gke/README.md) | (in 09) | ACE 3.2, 4.2 | 3.2 Google Kubernetes Engine resources; 4.2 Managing GKE resources | — |

### C · Storage and data

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Choosing a database: Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery | relational vs document vs wide-column vs analytics; scale and consistency | [Spanner](https://docs.cloud.google.com/spanner/docs/instances) · [Firestore](https://docs.cloud.google.com/firestore/native/docs/overview) · [Bigtable](https://docs.cloud.google.com/bigtable/docs/overview) · [AlloyDB](https://docs.cloud.google.com/alloydb/docs/overview) · links to [Data and databases](../knowledge/03-data/README.md) | ACE 2.2, 3.4 | 2.2 Planning and configuring data storage options; 3.4 Data solutions | — |
| Cloud Storage: classes, lifecycle and access | Standard/Nearline/Coldline/Archive, lifecycle rules, uniform access, signed URLs | [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes) · [Lifecycle](https://docs.cloud.google.com/storage/docs/lifecycle) · [Access control](https://docs.cloud.google.com/storage/docs/access-control) | ACE 2.2, 4.4 · PCSE 3.2 | 4.4 Managing storage and database solutions | — |
| Block storage: Persistent Disk and Hyperdisk | zonal vs regional disks, performance, snapshots | [Disks](https://docs.cloud.google.com/compute/docs/disks) | ACE 2.2 |  | — |
| BigQuery basics | datasets, loading, queries, cost, job status | [BigQuery intro](https://docs.cloud.google.com/bigquery/docs/introduction) | ACE 3.4, 4.4 |  | — |
| Pub/Sub and Dataflow | messaging and stream/batch pipelines | [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) · [Dataflow](https://docs.cloud.google.com/dataflow/docs/overview) | ACE 3.4, 4.4 |  | — |
| Moving and backing up data | Storage Transfer Service, loading from Cloud Storage, Cloud SQL backups | [Storage Transfer](https://docs.cloud.google.com/storage-transfer/docs/overview) · [Cloud SQL backups](https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/backups) | ACE 3.4, 4.4 |  | — |

### D · Networking

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| VPC networks, subnets and IP addresses | global VPC, custom mode, expanding subnets, static internal/external IPs | [VPC](https://docs.cloud.google.com/vpc/docs/vpc) · [Subnets](https://docs.cloud.google.com/vpc/docs/subnets) · [IP addresses](https://docs.cloud.google.com/vpc/docs/ip-addresses) | ACE 2.3, 3.5, 4.5 · PCSE 2.2 | 2.3 Planning and configuring network resources; 3.5 Networking resources; 4.5 Managing networking resources | — |
| Firewall rules and Cloud NGFW policies | ingress/egress, tags vs service accounts, hierarchical policies, L7 inspection | [Firewalls](https://docs.cloud.google.com/firewall/docs/firewalls) | ACE 3.5 · PCSE 2.1, 2.2 |  | — |
| Shared VPC and VPC Network Peering | sharing one network across projects vs connecting two | [Shared VPC](https://docs.cloud.google.com/vpc/docs/shared-vpc) · [VPC peering](https://docs.cloud.google.com/vpc/docs/vpc-peering) | ACE 3.5 · PCSE 2.2, 2.3 |  | — |
| Hybrid connectivity: Cloud VPN and Interconnect | HA VPN vs Interconnect: bandwidth, cost, encryption | [Cloud VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview) · [Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) | ACE 3.5 · PCSE 2.3 |  | — |
| Load balancing on Google Cloud | global vs regional, external vs internal, L4 vs L7 | [Load balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) | ACE 2.3 |  | — |
| Cloud DNS and Cloud NAT | private zones, DNSSEC; outbound internet without public IPs | [Cloud DNS](https://docs.cloud.google.com/dns/docs/overview) · [Cloud NAT](https://docs.cloud.google.com/nat/docs/overview) | ACE 4.5 · PCSE 2.1, 2.3 |  | — |
| Private access to Google APIs and services | Private Google Access, Private Service Connect | [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access) · [Private Service Connect](https://docs.cloud.google.com/vpc/docs/private-service-connect) | PCSE 2.3 |  | — |
| Regions, zones and Network Service Tiers | where resources live; Premium vs Standard tier | [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions) · [Network tiers](https://docs.cloud.google.com/network-tiers/docs/overview) | ACE 2.3 |  | — |

### E · Security on Google Cloud

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Perimeter: IAP, Cloud Armor, Secure Web Proxy | identity-aware access, WAF and DDoS, egress proxy | [IAP](https://docs.cloud.google.com/iap/docs/concepts-overview) · [Cloud Armor](https://docs.cloud.google.com/armor/docs/cloud-armor-overview) · [Secure Web Proxy](https://docs.cloud.google.com/secure-web-proxy/docs/overview) | PCSE 2.1 | 2.1 Designing and configuring perimeter security | — |
| VPC Service Controls and Access Context Manager | service perimeters against data exfiltration; access levels | [VPC Service Controls](https://docs.cloud.google.com/vpc-service-controls/docs/overview) · [Access Context Manager](https://docs.cloud.google.com/access-context-manager/docs/overview) | PCSE 1.4, 2.2 |  | — |
| Encryption and keys: default, CMEK, EKM | who holds the key; rotation, revocation, HSM vs software | [Default encryption](https://docs.cloud.google.com/docs/security/encryption/default-encryption) · [CMEK](https://docs.cloud.google.com/kms/docs/cmek) · [Cloud EKM](https://docs.cloud.google.com/kms/docs/ekm) | PCSE 3.2 | Encryption and key management (in 10-security) | — |
| Secret Manager | storing, versioning and accessing secrets | [Secret Manager](https://docs.cloud.google.com/secret-manager/docs/overview) | PCSE 3.1 |  | — |
| Sensitive Data Protection | discovering and de-identifying PII | [Sensitive Data Protection](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview) | PCSE 3.1 | Sensitive data discovery and protection (in 10-security) | — |
| Confidential Computing | encryption in use | [Confidential Computing](https://docs.cloud.google.com/confidential-computing/docs/confidential-computing-overview) | PCSE 3.2 |  | — |
| Software supply chain: Artifact Analysis and Binary Authorization | CVE scanning in CI/CD, deploy-time attestation | [Artifact Analysis](https://docs.cloud.google.com/artifact-analysis/docs/artifact-analysis) · [Binary Authorization](https://docs.cloud.google.com/binary-authorization/docs/overview) | PCSE 4.1 |  | — |
| Security Command Center and posture management | findings, Security Health Analytics, drift | [Security Command Center](https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview) | PCSE 4.1, 4.2 | Security Command Center configuration and monitoring (in 10-security) | — |
| Securing AI workloads | data and model protection, IaaS vs PaaS training, agent platforms | ⚠ official page to find | PCSE 3.3 |  | — |
| Compliance: shared responsibility, Assured Workloads, Access Transparency | what Google vs you secure; regulated environments | [Shared responsibility and shared fate](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) · [Assured Workloads](https://docs.cloud.google.com/assured-workloads/docs/overview) · [Access Transparency](https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview) | PCSE 5.1 | Mapping compliance requirements (in 10-security) | — |

### F · Operations

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Cloud Monitoring: metrics, dashboards, alerts | resource and custom metrics, alerting policies, uptime | [Monitoring overview](https://docs.cloud.google.com/monitoring/docs/monitoring-overview) · [Alerting](https://docs.cloud.google.com/monitoring/alerts) | ACE 4.6 | 4.6 Monitoring and logging | — |
| Cloud Logging: router, sinks, buckets, Log Analytics | routing and retention, exports to BigQuery or SIEM | [Routing](https://docs.cloud.google.com/logging/docs/routing/overview) · [Log Analytics](https://docs.cloud.google.com/logging/docs/log-analytics) | ACE 4.6 · PCSE 4.2 | Log sinks (in 10-security) | — |
| Cloud Audit Logs | admin activity vs data access logs; who did what | [Audit Logs](https://docs.cloud.google.com/logging/docs/audit) | ACE 4.6 · PCSE 4.2 | Cloud Audit Logs (in 10-security) | — |
| Ops Agent and Managed Service for Prometheus | collecting VM and app telemetry | [Ops Agent](https://docs.cloud.google.com/stackdriver/docs/solutions/agents/ops-agent) · [Managed Prometheus](https://docs.cloud.google.com/stackdriver/docs/managed-prometheus) | ACE 4.6 |  | — |
| Network telemetry: VPC Flow Logs, Packet Mirroring, Cloud IDS | seeing and inspecting traffic | [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs) · [Packet Mirroring](https://docs.cloud.google.com/vpc/docs/packet-mirroring) · [Cloud IDS](https://docs.cloud.google.com/intrusion-detection-system/docs/overview) | PCSE 4.2 |  | — |
| Infrastructure as code on Google Cloud | Terraform, Config Connector, Cloud Foundation Toolkit; links to Delivery | [Terraform on Google Cloud](https://docs.cloud.google.com/docs/terraform) · [Config Connector](https://docs.cloud.google.com/config-connector/docs/overview) | ACE 3.6 | 3.6 Infrastructure as code | — |

## Misses
_None logged._
