# Tracker: Delivery

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from the official [GH-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200) (skills measured as of January 2026; D1 author and manage workflows · D2 consume and troubleshoot · D3 author actions · D4 enterprise · D5 secure and optimize) and the [Terraform Associate (004) review](https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-review-004) (objectives 1a–8c), merged with the old checklists. Every source opened 2026-12-13. ⚠ = source not reachable yet.

### A · Delivery concepts

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| CI and CD: what each stage buys you | build, test, release, deploy; feedback speed vs safety | [Continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration) · [Continuous deployment](https://docs.github.com/en/actions/get-started/continuous-deployment) | — | Workflow YAML (intro) | [✅ written](../knowledge/07-delivery/ci-cd-concepts.md) |
| Deployment strategies: rolling, blue/green, canary | risk, rollback speed, cost | [Deployment strategies (AWS)](https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/deployment-strategies.html) · [Cloud Deploy strategies](https://docs.cloud.google.com/deploy/docs/deployment-strategies) | — |  | [✅ written](../knowledge/07-delivery/deployment-strategies.md) |
| Versioning releases: semver and Conventional Commits | what a version number promises; commit messages that drive releases | ⚠ semver.org, conventionalcommits.org (hosts not allowed yet) | — | Semantic versioning (semver); Conventional Commits | [✅ written](../knowledge/07-delivery/semver-conventional-commits.md) |

### B · GitHub Actions: workflows

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| How GitHub Actions works: workflows, events, jobs, steps, runners | the model end to end | [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) | GH-200 D1 | Workflow YAML; Jobs; Steps; Runners; Jobs, steps, runners | [✅ written](../knowledge/07-delivery/actions-how-it-works.md) |
| Triggers and events | push, pull_request, schedule, workflow_dispatch inputs, webhooks; scope and permissions | [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) | GH-200 D1 | Triggers; Triggers and events | [✅ written](../knowledge/07-delivery/triggers-events.md) |
| Workflow structure: jobs, dependencies, conditions, service containers | needs, if, services | [Using jobs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs) · [Service containers](https://docs.github.com/en/actions/tutorials/use-containerized-services) · [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) | GH-200 D1 |  | [✅ written](../knowledge/07-delivery/workflow-structure-jobs.md) |
| Matrix strategies | job variations, include/exclude, fail-fast, cost | [Run job variations](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations) | GH-200 D1, D2 | Matrix builds; Matrix strategies | [✅ written](../knowledge/07-delivery/matrix-strategies.md) |
| Contexts, expressions and variables | parse-time vs run-time evaluation; avoiding secret leaks; YAML anchors | [Contexts](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) · [Expressions](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions) · [Variables](https://docs.github.com/en/actions/reference/workflows-and-actions/variables) | GH-200 D1 | Environment variables, contexts, expressions | [✅ written](../knowledge/07-delivery/contexts-expressions-variables.md) |
| Passing data: outputs, artifacts, caching, job summaries | GITHUB_OUTPUT/ENV, artifacts vs cache, retention | [Dependency caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching) · [Artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts) · [Workflow commands](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands) | GH-200 D1, D5 | Caching; Artifacts; Caching and artifacts | [✅ written](../knowledge/07-delivery/passing-data-artifacts-cache.md) |
| Reuse: reusable workflows, templates, composite actions | which to use when; workflow_call inputs and secrets | [Reusing workflow configurations](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations) · [Reusable workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusable-workflows) · [Workflow templates](https://docs.github.com/en/actions/how-tos/reuse-automations/create-workflow-templates) | GH-200 D1, D2, D4 | Reusable workflows | [✅ written](../knowledge/07-delivery/reuse-workflows-actions.md) |
| Reading runs and troubleshooting | logs, run history, re-running matrix jobs | [Workflow run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs) | GH-200 D2 | Reading workflow runs and logs | [✅ written](../knowledge/07-delivery/reading-runs-troubleshooting.md) |
| Environments, protection rules and approvals | gates before deploying | [Deployment environments](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) | GH-200 D1, D5 |  | [✅ written](../knowledge/07-delivery/environments-protection.md) |

### C · GitHub Actions: actions, runners, enterprise

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Custom actions: JavaScript, Docker, composite | types, metadata, versioning, Marketplace | [Custom actions](https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions) · [Publish in Marketplace](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace) | GH-200 D3 | JavaScript actions; Docker container actions; Composite actions; Publishing to the Marketplace | [✅ written](../knowledge/07-delivery/custom-actions.md) |
| Runners: GitHub-hosted, self-hosted, runner groups | images and preinstalled tools, networking, scale | [GitHub-hosted runners](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners) · [Self-hosted runners](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners) · [Runner groups](https://docs.github.com/en/actions/concepts/runners/runner-groups) | GH-200 D4 | Runners; Self-hosted runners and runner groups | [✅ written](../knowledge/07-delivery/runners.md) |
| Governing Actions in an organisation | allowed actions, policies, required reviewers | [Actions policies for an enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-github-actions-in-your-enterprise) | GH-200 D4 | Organization policies for actions | [✅ written](../knowledge/07-delivery/governing-actions-org.md) |

### D · Securing pipelines

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Secrets and variables: scopes and use | org, repo, environment; programmatic management | [Secrets](https://docs.github.com/en/actions/concepts/security/secrets) | GH-200 D4 | Secrets; Secrets and variables | [✅ written](../knowledge/07-delivery/secrets-variables.md) |
| GITHUB_TOKEN and least privilege | ephemeral token, permissions block, PAT contrast | [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token) | GH-200 D5 | Least-privilege tokens; GITHUB_TOKEN permissions; Give tokens least-privilege permissions (in 10-security) | [✅ written](../knowledge/07-delivery/github-token-least-privilege.md) |
| OIDC to cloud providers | no long-lived cloud keys in CI | [OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) | GH-200 D5 | OIDC to cloud providers | [✅ written](../knowledge/07-delivery/oidc-cloud.md) |
| Script injection and pinning actions | untrusted input in run:, SHA pinning, trusted actions | [Script injections](https://docs.github.com/en/actions/concepts/security/script-injections) · [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) | GH-200 D5 | Pinning actions and avoiding script injection; Pin actions; Avoid script injection (in 10-security) | [✅ written](../knowledge/07-delivery/script-injection-pinning.md) |
| Artifact attestations and provenance | proving what was built, from where (SLSA) | [Artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations) | GH-200 D5 |  | [✅ written](../knowledge/07-delivery/artifact-attestations.md) |

### E · Terraform: infrastructure as code

| Planned note | Covers | Official source | Cert / course | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Infrastructure as code and why Terraform | IaC benefits, multi-cloud and hybrid workflows | [What is Terraform](https://developer.hashicorp.com/terraform/intro/v1.12.x) · [Multi-cloud](https://developer.hashicorp.com/terraform/intro/v1.12.x/use-cases#multi-cloud-deployment) | TF 1a–1c | 1a Explain what IaC is; 1b advantages; 1c multi-cloud | — |
| Providers and the dependency lock file | plugins, version constraints, multiple providers | [Providers](https://developer.hashicorp.com/terraform/language/v1.12.x/providers) · [Dependency lock file](https://developer.hashicorp.com/terraform/language/v1.12.x/files/dependency-lock) | TF 2a–2c | 2a Install and version providers; How Terraform uses providers; multiple providers | — |
| The core workflow: init, validate, plan, apply, destroy, fmt | what each step does; the resource graph | [Core workflow](https://developer.hashicorp.com/terraform/intro/v1.12.x/core-workflow) · [plan](https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/plan) · [Resource graph](https://developer.hashicorp.com/terraform/internals/v1.12.x/graph) | TF 3a–3g | The workflow steps; init; validate; plan; apply; destroy; fmt | — |
| Configuration: resources, data sources, references, dependencies | resource vs data blocks, implicit vs explicit dependencies | [Resources](https://developer.hashicorp.com/terraform/language/v1.12.x/resources) · [Data sources](https://developer.hashicorp.com/terraform/language/v1.12.x/data-sources) · [References](https://developer.hashicorp.com/terraform/language/v1.12.x/expressions/references) | TF 4a, 4b, 4f | HCL configuration | — |
| Variables, outputs, types, expressions and functions | inputs and outputs, complex types, dynamic config | [Variable block](https://developer.hashicorp.com/terraform/language/v1.12.x/block/variable) · [Output block](https://developer.hashicorp.com/terraform/language/v1.12.x/block/output) · [Type constraints](https://developer.hashicorp.com/terraform/language/v1.12.x/expressions/type-constraints#complex-types) · [Functions](https://developer.hashicorp.com/terraform/language/v1.12.x/functions) | TF 4c–4e |  | — |
| Validation and sensitive data | custom conditions and checks; secrets and Vault | [Validate](https://developer.hashicorp.com/terraform/language/v1.12.x/validate) · [Manage sensitive data](https://developer.hashicorp.com/terraform/language/v1.12.x/manage-sensitive-data) | TF 4g, 4h |  | — |
| Modules | sourcing, variable scope, composition, versions | [Modules tutorial](https://developer.hashicorp.com/terraform/tutorials/modules/module) · [Composition](https://developer.hashicorp.com/terraform/language/v1.12.x/modules/develop/composition) · [Use registry modules](https://developer.hashicorp.com/terraform/registry/modules/use) · [Version argument](https://developer.hashicorp.com/terraform/language/v1.12.x/block/module#version) | TF 5a–5d | How Terraform sources modules; Variable scope; Using modules; Module versions | — |
| State: purpose, backends and locking | local vs remote state, locking, why state exists | [Purpose of state](https://developer.hashicorp.com/terraform/language/v1.12.x/state/purpose) · [Backend block](https://developer.hashicorp.com/terraform/language/v1.12.x/backend) · [State storage and locking](https://developer.hashicorp.com/terraform/language/v1.12.x/state/backends) | TF 2d, 6a–6c | How Terraform uses and manages state; Local backend; State locking; Remote state | — |
| Drift, refactoring and import | refresh-only, moved/removed blocks, importing existing resources | [Refactor state](https://developer.hashicorp.com/terraform/language/v1.12.x/state/refactor) · [moved block](https://developer.hashicorp.com/terraform/language/v1.12.x/block/moved) · [import](https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/import) | TF 6d, 7a | Managing resource drift | — |
| Inspecting state and debugging | state commands, verbose logging | [state command](https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state) · [Debugging](https://developer.hashicorp.com/terraform/internals/v1.12.x/debugging) | TF 7b, 7c |  | — |
| HCP Terraform: workspaces, projects, governance | remote runs, variable sets, policies, dynamic credentials, drift detection | [HCP Terraform](https://developer.hashicorp.com/terraform/cloud-docs) · [Workspaces](https://developer.hashicorp.com/terraform/cloud-docs/workspaces) · [Policy enforcement](https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement) · [Projects](https://developer.hashicorp.com/terraform/cloud-docs/projects) | TF 8a–8c | Use HCP Terraform; Collaboration and governance; Workspaces and projects; HCP Terraform integration | — |

## Misses
_None logged._
