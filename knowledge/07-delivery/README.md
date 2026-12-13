# Delivery

*How code gets from a commit to production: CI/CD, GitHub Actions and Terraform.*

```mermaid
mindmap
  root((Delivery))
    CI/CD concepts
      Stages
      Deployment strategies
      Versioning
    GitHub Actions
      Workflows and events
      Reuse and troubleshooting
      Runners and environments
      Secrets, OIDC, supply chain
    Terraform
      Providers and lock file
      Workflow and configuration
      State and drift
      Modules and HCP Terraform
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 [Workflow, job, step, runner](actions-how-it-works.md): the building blocks
- 🖼 [Deployment strategies](deployment-strategies.md): blue/green and canary
- 🖼 [OIDC to the cloud](oidc-cloud.md): short-lived tokens instead of stored keys
- 🖼 [Core workflow](terraform-core-workflow.md): write, plan, apply
- 🖼 [State](terraform-state-backends.md): config to real objects

**Notes in this chapter**
1. [CI and CD: what each stage buys you](ci-cd-concepts.md)
2. [Deployment strategies: rolling, blue/green, canary](deployment-strategies.md)
3. [Versioning releases: semver and Conventional Commits](semver-conventional-commits.md)
4. [How GitHub Actions works: workflows, events, jobs, steps, runners](actions-how-it-works.md)
5. [Triggers and events](triggers-events.md)
6. [Workflow structure: jobs, dependencies, conditions, service containers](workflow-structure-jobs.md)
7. [Matrix strategies](matrix-strategies.md)
8. [Contexts, expressions and variables](contexts-expressions-variables.md)
9. [Passing data: outputs, artifacts, caching, job summaries](passing-data-artifacts-cache.md)
10. [Reuse: reusable workflows, templates, composite actions](reuse-workflows-actions.md)
11. [Reading runs and troubleshooting](reading-runs-troubleshooting.md)
12. [Environments, protection rules and approvals](environments-protection.md)
13. [Custom actions: JavaScript, Docker, composite](custom-actions.md)
14. [Runners: GitHub-hosted, self-hosted, runner groups](runners.md)
15. [Governing Actions in an organisation](governing-actions-org.md)
16. [Secrets and variables: scopes and use](secrets-variables.md)
17. [GITHUB_TOKEN and least privilege](github-token-least-privilege.md)
18. [OIDC to cloud providers](oidc-cloud.md)
19. [Script injection and pinning actions](script-injection-pinning.md)
20. [Artifact attestations and provenance](artifact-attestations.md)
21. [Infrastructure as code and why Terraform](terraform-iac.md)
22. [Providers and the dependency lock file](terraform-providers-lock.md)
23. [The core workflow: init, validate, plan, apply, destroy, fmt](terraform-core-workflow.md)
24. [Configuration: resources, data sources, references, dependencies](terraform-configuration.md)
25. [Variables, outputs, types, expressions and functions](terraform-variables-outputs.md)
26. [Validation and sensitive data](terraform-validation-sensitive.md)
27. [Modules](terraform-modules.md)
28. [State: purpose, backends and locking](terraform-state-backends.md)
29. [Drift, refactoring and import](terraform-drift-import.md)
30. [Inspecting state and debugging](terraform-state-debugging.md)
31. [HCP Terraform: workspaces, projects, governance](hcp-terraform.md)
