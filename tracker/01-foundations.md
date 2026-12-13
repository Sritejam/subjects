# Tracker: Foundations

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from [Pro Git](https://git-scm.com/book/en/v2), the [Bash manual](https://www.gnu.org/software/bash/manual/), MDN and the [Docker docs](https://docs.docker.com/), merged with the old checklists. Every source opened 2026-12-13.

### A · Shell

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Shell essentials: navigation, pipes, exit codes | how commands compose; reading scripts AI writes | [Bash manual: pipelines](https://www.gnu.org/software/bash/manual/html_node/Pipelines.html) · [Exit status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) | — | Navigation; Pipes; Simple scripts | [✅ written](../knowledge/01-foundations/shell-essentials.md) |

### B · Git

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| How Git stores history: snapshots, commits, objects | why Git is fast and safe; what a commit is | [What is Git](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · [Git objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) | — | Commits | [✅ written](../knowledge/01-foundations/git-storage.md) |
| Branches, merges and conflicts | branches as pointers; fast-forward vs merge commits | [Branches in a nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) · [Branching and merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | — | Branches; Merge; Merge conflicts | [✅ written](../knowledge/01-foundations/git-branches-merges.md) |
| Rebase vs merge | rewriting history; the golden rule | [Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) | — | Rebase | [✅ written](../knowledge/01-foundations/git-rebase-vs-merge.md) |
| Undoing things: reset, reflog, stash, cherry-pick | recovering work; which command for which mistake | [Reset demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified) · [Stashing](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning) · [Revision selection (reflog)](https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection) · [cherry-pick](https://git-scm.com/docs/git-cherry-pick) | — | Reset; Reflog; Stash; Cherry-pick | [✅ written](../knowledge/01-foundations/git-undo.md) |
| Pull requests and code review | the team workflow on GitHub | [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) | — | Pull request workflow on GitHub | [✅ written](../knowledge/01-foundations/github-pull-requests.md) |
| Open-source licenses: what they allow and how to get one | permissive vs copyleft; applying a LICENSE on GitHub; using unlicensed code | [Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) · [Adding a license](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository) · [choosealicense.com](https://choosealicense.com/about/) | — | _added at the owner's request 2026-12-13_ | [✅ written](../knowledge/01-foundations/open-source-licenses.md) |

### C · Networks and the web

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| How the internet works: IP, TCP, TLS | packets, connections, encryption in transit | [How the Internet works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) · [TCP](https://developer.mozilla.org/en-US/docs/Glossary/TCP) · [TLS](https://developer.mozilla.org/en-US/docs/Glossary/TLS) | — |  | [✅ written](../knowledge/01-foundations/how-the-internet-works.md) |
| DNS | names to addresses, caching and TTLs, why DNS breaks things | [DNS](https://developer.mozilla.org/en-US/docs/Glossary/DNS) · [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034) | — | DNS | [✅ written](../knowledge/01-foundations/dns.md) |
| HTTP: requests, responses, versions | request/response, HTTP/1.1 vs 2 vs 3 (API design in [06](06-apis.md)) | [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP) | — | Requests; Servers; APIs | [✅ written](../knowledge/01-foundations/http-basics.md) |

### D · Containers

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Containers and images | what a container isolates; images and layers | [What is a container](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) · [Docker Build overview](https://docs.docker.com/build/concepts/overview/) | — |  | [✅ written](../knowledge/01-foundations/containers-and-images.md) |
| Building good images | Dockerfile, layer caching, small and secure images | [Building best practices](https://docs.docker.com/build/building/best-practices/) · [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) | — | Building an image in CI | [✅ written](../knowledge/01-foundations/building-good-images.md) |
| Container networking and storage | ports, networks, volumes | [Networking](https://docs.docker.com/engine/network/) · [Volumes](https://docs.docker.com/engine/storage/volumes/) | — |  | [✅ written](../knowledge/01-foundations/container-networking-storage.md) |
| Building images in CI | build in GitHub Actions, caching, pushing | [Docker Build with GitHub Actions](https://docs.docker.com/build/ci/github-actions/) | — | Building an image in CI | [✅ written](../knowledge/01-foundations/building-images-in-ci.md) |

## Misses
_None logged._
