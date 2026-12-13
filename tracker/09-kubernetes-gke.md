# Tracker: Kubernetes and GKE

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from the official [CKA curriculum](https://github.com/cncf/curriculum) (CNCF, version of 2026-12-11; used as the Kubernetes syllabus, kubeadm install steps left out as AI/GKE handle them), the GKE items of the ACE and PCSE exam guides (see [08-cloud-gcp](08-cloud-gcp.md)), and the old `archive/15-gke` checklist. Every source opened 2026-12-13. ⚠ = source not reachable yet.

### A · How Kubernetes works

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Cluster architecture: control plane and nodes | API server, etcd, scheduler, controllers, kubelet; the reconcile loop | [Components](https://kubernetes.io/docs/concepts/overview/components/) · [Architecture](https://kubernetes.io/docs/concepts/architecture/) | CKA: cluster architecture |  | [✅ written](../knowledge/09-kubernetes-gke/cluster-architecture.md) |
| Objects, manifests and desired state | spec vs status, labels and selectors, declarative management, kubectl | [Objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) · [kubectl](https://kubernetes.io/docs/reference/kubectl/) | CKA | kubectl | [✅ written](../knowledge/09-kubernetes-gke/objects-manifests.md) |
| Extending Kubernetes: CRDs, operators, CNI/CSI/CRI | how add-ons plug in | [Custom resources](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/) · [Operators](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/) · [Network plugins](https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/extending-kubernetes.md) |
| Packaging: Helm and Kustomize | templating vs overlays; when to use which | [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/) · ⚠ helm.sh (host not allowed) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/helm-kustomize.md) |
| Highly available control plane | what HA means for a cluster; what GKE manages for you | [HA with kubeadm](https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/) · [Regional clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/regional-clusters) | CKA | Regional vs zonal clusters | [✅ written](../knowledge/09-kubernetes-gke/ha-control-plane.md) |

### B · Workloads and scheduling

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Pods | the unit of scheduling, containers sharing network and storage, lifecycle | [Pods](https://kubernetes.io/docs/concepts/workloads/pods/) | CKA | Pods | [✅ written](../knowledge/09-kubernetes-gke/pods.md) |
| Deployments, ReplicaSets, rolling updates and rollbacks | self-healing stateless apps, rollout strategy | [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) | CKA · ACE 4.2 | Deployments and ReplicaSets | [✅ written](../knowledge/09-kubernetes-gke/deployments.md) |
| StatefulSets, DaemonSets and Jobs | stable identity and storage; one per node; run-to-completion | [StatefulSets](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/) · [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/) · [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/) | CKA | StatefulSets | [✅ written](../knowledge/09-kubernetes-gke/statefulsets-daemonsets-jobs.md) |
| ConfigMaps and Secrets | config outside the image; what Secrets do and don't protect | [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/) · [Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) | CKA | ConfigMaps and Secrets | [✅ written](../knowledge/09-kubernetes-gke/configmaps-secrets.md) |
| Requests, limits and scheduling | resources, node affinity, taints and tolerations | [Resources](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) · [Assigning Pods](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) · [Taints](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/requests-limits-scheduling.md) |
| Health checks: liveness, readiness and startup probes | how Kubernetes decides a container is healthy | [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/health-probes.md) |

### C · Networking

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| The Kubernetes network model | every Pod gets an IP; Pod-to-Pod connectivity; VPC-native on GKE | [Cluster networking](https://kubernetes.io/docs/concepts/cluster-administration/networking/) · [VPC-native clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips) | CKA | VPC-native clusters | [✅ written](../knowledge/09-kubernetes-gke/k8s-network-model.md) |
| Services: ClusterIP, NodePort, LoadBalancer | stable addresses, endpoints, load balancers on GKE | [Service](https://kubernetes.io/docs/concepts/services-networking/service/) · [LoadBalancer Services](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/service-load-balancer) | CKA · ACE 4.2 | Services; Services and load balancing | [✅ written](../knowledge/09-kubernetes-gke/services.md) |
| Ingress and the Gateway API | HTTP routing into the cluster; why Gateway replaces Ingress | [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) · [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) · [Gateway on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gateway-api) | CKA | Ingress and Gateway | [✅ written](../knowledge/09-kubernetes-gke/ingress-gateway.md) |
| Cluster DNS (CoreDNS) | service discovery by name | [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/cluster-dns.md) |
| Network policies | default-allow and how to lock traffic down | [Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) · [On GKE](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/network-policy) | CKA | Network policies | [✅ written](../knowledge/09-kubernetes-gke/network-policies.md) |

### D · Storage

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Persistent volumes, claims and storage classes | static vs dynamic provisioning, access modes, reclaim policies | [Persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) · [Storage classes](https://kubernetes.io/docs/concepts/storage/storage-classes/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/persistent-volumes.md) |

### E · Security

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| RBAC and service accounts | roles, bindings, least privilege for people and Pods | [RBAC](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) · [Service accounts](https://kubernetes.io/docs/concepts/security/service-accounts/) | CKA | RBAC and IAM | [✅ written](../knowledge/09-kubernetes-gke/k8s-rbac-service-accounts.md) |
| Admission control and Pod Security Standards | what can be blocked before a Pod runs | [Admission controllers](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/) · [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) | CKA · PCSE 4.1 |  | [✅ written](../knowledge/09-kubernetes-gke/admission-pod-security.md) |
| GKE access: IAM and RBAC together | who can do what in a GKE cluster | [Access control](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/access-control) | ACE · PCSE | RBAC and IAM | [✅ written](../knowledge/09-kubernetes-gke/gke-iam-rbac.md) |
| Workload Identity Federation for GKE | Pods calling Google APIs without keys | [Workload Identity Federation for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity) | PCSE 1.2 | Workload Identity Federation for GKE (default on Autopilot, not on Standard) | [✅ written](../knowledge/09-kubernetes-gke/gke-workload-identity.md) |
| Hardening a GKE cluster | network isolation, private nodes, shielded nodes, Binary Authorization | [Security overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/security-overview) · [Hardening](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/hardening-your-cluster) · [Network isolation](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept) | PCSE 4.1 | Private clusters | [✅ written](../knowledge/09-kubernetes-gke/hardening-gke.md) |
| Pulling images from Artifact Registry | permissions and setup | [Artifact Registry with GKE](https://docs.cloud.google.com/artifact-registry/docs/integrate-gke) | ACE 4.2 | Access to Artifact Registry | [✅ written](../knowledge/09-kubernetes-gke/artifact-registry-gke.md) |

### F · GKE: cluster modes and cost

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| GKE overview: what Google runs for you | managed control plane, node lifecycle | [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview) | ACE 3.2 |  | [✅ written](../knowledge/09-kubernetes-gke/gke-overview.md) |
| Autopilot vs Standard | who manages nodes, pricing, limits; choosing a mode | [Modes of operation](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/choose-cluster-mode) · [Autopilot](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview) · [Pricing](https://docs.cloud.google.com/kubernetes-engine/pricing) | ACE 3.2 | Autopilot vs Standard (choosing a cluster mode); Pricing by mode | [✅ written](../knowledge/09-kubernetes-gke/autopilot-vs-standard.md) |
| Node pools and ComputeClasses | machine shapes per workload, Spot nodes | [Node pools](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-pools) · [Custom ComputeClasses](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/about-custom-compute-classes) | ACE 4.2 | Node pools; Autopilot ComputeClasses in Standard clusters | [✅ written](../knowledge/09-kubernetes-gke/node-pools-computeclasses.md) |

### G · Scaling and operations

| Planned note | Covers | Official source | Syllabus / exam | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Autoscaling Pods: HPA and VPA | scaling out vs right-sizing | [Autoscaling workloads](https://kubernetes.io/docs/concepts/workloads/autoscaling/) · [HPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler) · [VPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/verticalpodautoscaler) | CKA · ACE 4.2 | Horizontal Pod Autoscaler; Vertical Pod Autoscaler | [✅ written](../knowledge/09-kubernetes-gke/autoscaling-hpa-vpa.md) |
| Cluster autoscaling | adding and removing nodes | [Cluster autoscaler](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler) | ACE 4.2 | Cluster autoscaler | [✅ written](../knowledge/09-kubernetes-gke/cluster-autoscaling.md) |
| Upgrades: release channels, auto-upgrade, auto-repair | staying current without outages | [Release channels](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels) · [Auto-upgrade](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-upgrades) · [Auto-repair](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-repair) | CKA (lifecycle) | Auto-upgrade and auto-repair; Release channels and upgrades | [✅ written](../knowledge/09-kubernetes-gke/gke-upgrades.md) |
| Observing clusters: logs, metrics, events | container output, resource usage, Managed Prometheus | [Logging](https://kubernetes.io/docs/concepts/cluster-administration/logging/) · [Observability for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/observability) | CKA · ACE 4.6 | Logging and monitoring (Managed Service for Prometheus) | [✅ written](../knowledge/09-kubernetes-gke/observing-clusters.md) |
| Troubleshooting: Pods, nodes, networking | a decision path from symptom to cause (30% of CKA) | [Monitoring, logging, debugging](https://kubernetes.io/docs/tasks/debug/) | CKA |  | [✅ written](../knowledge/09-kubernetes-gke/k8s-troubleshooting.md) |

## Misses
_None logged._
