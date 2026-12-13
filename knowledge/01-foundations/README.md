# Foundations

*The everyday tools and protocols everything else sits on: shell, git, HTTP and DNS, containers.*

```mermaid
mindmap
  root((Foundations))
    Shell
      Pipes, exit codes
    Git
      Storage
      Branches, rebase
      Undo
      Pull requests
    Licenses
      Permissive vs copyleft
    Network
      IP, TCP, TLS
      DNS
      HTTP
    Containers
      Images
      Networking, storage
      CI builds
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 📘 How does the Internet work? — follow the switch → router steps → [How the internet works](how-the-internet-works.md)
- 📘 Evolution of HTTP — the 0.9 → 3 timeline → [HTTP basics](http-basics.md)
- 📘 What is a container? — guide with simulated terminals → [Containers and images](containers-and-images.md)

**Notes in this chapter**
1. [Shell essentials: navigation, pipes, exit codes](shell-essentials.md)
2. [How the internet works: IP, TCP, TLS](how-the-internet-works.md)
3. [DNS](dns.md)
4. [HTTP: requests, responses, versions](http-basics.md)
5. [How Git stores history: snapshots, commits, objects](git-storage.md)
6. [Branches, merges and conflicts](git-branches-merges.md)
7. [Rebase vs merge](git-rebase-vs-merge.md)
8. [Undoing things: reset, stash and the reflog](git-undo.md)
9. [Pull requests and code review](github-pull-requests.md)
10. [Open-source licenses: what they allow and how to get one](open-source-licenses.md)
11. [Containers and images](containers-and-images.md)
12. [Building good images](building-good-images.md)
13. [Container networking and storage](container-networking-storage.md)
14. [Building images in CI](building-images-in-ci.md)
