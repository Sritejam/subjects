# Kubernetes and GKE

*How Kubernetes objects fit together and how GKE runs, secures and scales them.*

```mermaid
mindmap
  root((Kubernetes and GKE))
    Architecture
      Control plane and nodes
      Objects and desired state
    Workloads
      Pods and Deployments
      Config and probes
      Scheduling
    Networking
      Services and Gateway
      DNS and policies
    Security
      RBAC and admission
      Workload identity
    GKE
      Autopilot vs Standard
      Autoscaling and upgrades
      Observing
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 [Cluster architecture](cluster-architecture.md): control plane and nodes
- 🖼 [Deployments](deployments.md): ReplicaSets and rolling updates
- 🖼 [Services](services.md): stable address for Pods
- 🖼 [Autopilot vs Standard](autopilot-vs-standard.md): who manages nodes
- 🖼 [Autoscaling](autoscaling-hpa-vpa.md): HPA vs VPA

**Notes in this chapter**
1. [Cluster architecture: control plane and nodes](cluster-architecture.md)
2. [Objects, manifests and desired state](objects-manifests.md)
3. [Extending Kubernetes: CRDs, operators, CNI/CSI/CRI](extending-kubernetes.md)
4. [Packaging: Helm and Kustomize](helm-kustomize.md)
5. [Highly available control plane](ha-control-plane.md)
6. [Pods](pods.md)
7. [Deployments, ReplicaSets, rolling updates and rollbacks](deployments.md)
8. [StatefulSets, DaemonSets and Jobs](statefulsets-daemonsets-jobs.md)
9. [ConfigMaps and Secrets](configmaps-secrets.md)
10. [Requests, limits and scheduling](requests-limits-scheduling.md)
11. [Health checks: liveness, readiness and startup probes](health-probes.md)
12. [The Kubernetes network model](k8s-network-model.md)
13. [Services: ClusterIP, NodePort, LoadBalancer](services.md)
14. [Ingress and the Gateway API](ingress-gateway.md)
15. [Cluster DNS (CoreDNS)](cluster-dns.md)
16. [Network policies](network-policies.md)
17. [Persistent volumes, claims and storage classes](persistent-volumes.md)
18. [RBAC and service accounts](k8s-rbac-service-accounts.md)
19. [Admission control and Pod Security Standards](admission-pod-security.md)
20. [GKE access: IAM and RBAC together](gke-iam-rbac.md)
21. [Workload Identity Federation for GKE](gke-workload-identity.md)
22. [Hardening a GKE cluster](hardening-gke.md)
23. [Pulling images from Artifact Registry](artifact-registry-gke.md)
24. [GKE overview: what Google runs for you](gke-overview.md)
25. [Autopilot vs Standard](autopilot-vs-standard.md)
26. [Node pools and ComputeClasses](node-pools-computeclasses.md)
27. [Autoscaling Pods: HPA and VPA](autoscaling-hpa-vpa.md)
28. [Cluster autoscaling](cluster-autoscaling.md)
29. [Upgrades: release channels, auto-upgrade, auto-repair](gke-upgrades.md)
30. [Observing clusters: logs, metrics, events](observing-clusters.md)
31. [Troubleshooting: Pods, nodes, networking](k8s-troubleshooting.md)
