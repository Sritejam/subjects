# Cloud: GCP

*How Google Cloud is organised and secured: hierarchy, IAM, compute, storage, networking, operations.*

```mermaid
mindmap
  root((Google Cloud))
    Organisation and identity
      Hierarchy and org policy
      IAM and service accounts
      Billing and quotas
    Compute
      Compute Engine
      Cloud Run
      Events
    Data
      Databases
      Cloud Storage
      BigQuery, Pub/Sub
    Networking
      VPC and firewalls
      Hybrid and load balancing
    Security
      Perimeters and keys
      Secrets and supply chain
    Operations
      Monitoring and logging
      Audit and telemetry
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 [Resource hierarchy](resource-hierarchy.md): organisation, folders, projects
- 🖼 [IAM](iam-principals-roles.md): principal, role, resource
- 🖼 [Choosing compute](choosing-compute.md): how much you operate
- 🖼 [Choosing a database](choosing-a-database-gcp.md): workload to engine
- 🖼 [VPC](vpc-subnets-ips.md): global network, regional subnets
- 🖼 [Logging](cloud-logging.md): router and sinks

**Notes in this chapter**
1. [Resource hierarchy: organisation, folders, projects](resource-hierarchy.md)
2. [Organization policies](organization-policies.md)
3. [IAM: principals, roles and policies](iam-principals-roles.md)
4. [IAM conditions, deny policies and Privileged Access Manager](iam-conditions-deny-pam.md)
5. [Service accounts: keys, impersonation, short-lived credentials](service-accounts.md)
6. [Workload and Workforce Identity Federation](workload-workforce-federation.md)
7. [Cloud Identity: users, groups, SSO, 2-step verification](cloud-identity.md)
8. [Billing: accounts, budgets, alerts and exports](billing-budgets.md)
9. [APIs, quotas and the gcloud CLI](apis-quotas-gcloud.md)
10. [Choosing compute: Compute Engine, GKE, Cloud Run, Cloud Run functions](choosing-compute.md)
11. [Compute Engine VMs: machine types, Spot VMs, disks, OS Login](compute-engine-vms.md)
12. [Managed instance groups and autoscaling](managed-instance-groups.md)
13. [Snapshots, images and VM Manager](snapshots-images-vm-manager.md)
14. [Cloud Run: services, revisions, traffic splitting, scaling](cloud-run.md)
15. [Event-driven apps: Cloud Run functions, Eventarc, Pub/Sub triggers](event-driven-gcp.md)
16. [Choosing a database: Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery](choosing-a-database-gcp.md)
17. [Cloud Storage: classes, lifecycle and access](cloud-storage.md)
18. [Block storage: Persistent Disk and Hyperdisk](block-storage.md)
19. [BigQuery basics](bigquery-basics.md)
20. [Pub/Sub and Dataflow](pubsub-dataflow.md)
21. [Moving and backing up data](moving-backing-up-data.md)
22. [VPC networks, subnets and IP addresses](vpc-subnets-ips.md)
23. [Firewall rules and Cloud NGFW policies](firewall-rules.md)
24. [Shared VPC and VPC Network Peering](shared-vpc-peering.md)
25. [Hybrid connectivity: Cloud VPN and Interconnect](hybrid-vpn-interconnect.md)
26. [Load balancing on Google Cloud](load-balancing-gcp.md)
27. [Cloud DNS and Cloud NAT](cloud-dns-nat.md)
28. [Private access to Google APIs and services](private-google-access.md)
29. [Regions, zones and Network Service Tiers](regions-zones-network-tiers.md)
30. [Perimeter: IAP, Cloud Armor, Secure Web Proxy](perimeter-iap-armor-swp.md)
31. [VPC Service Controls and Access Context Manager](vpc-service-controls.md)
32. [Encryption and keys: default, CMEK, EKM](encryption-keys.md)
33. [Secret Manager](secret-manager.md)
34. [Sensitive Data Protection](sensitive-data-protection.md)
35. [Confidential Computing](confidential-computing.md)
36. [Software supply chain: Artifact Analysis and Binary Authorization](supply-chain-gcp.md)
37. [Security Command Center and posture management](security-command-center.md)
38. [Securing AI workloads](securing-ai-workloads-gcp.md)
39. [Compliance: shared responsibility, Assured Workloads, Access Transparency](compliance-shared-responsibility.md)
40. [Cloud Monitoring: metrics, dashboards, alerts](cloud-monitoring.md)
41. [Cloud Logging: router, sinks, buckets, Log Analytics](cloud-logging.md)
42. [Cloud Audit Logs](cloud-audit-logs.md)
43. [Ops Agent and Managed Service for Prometheus](ops-agent-prometheus.md)
44. [Network telemetry: VPC Flow Logs, Packet Mirroring, Cloud IDS](network-telemetry.md)
45. [Infrastructure as code on Google Cloud](iac-on-gcp.md)
