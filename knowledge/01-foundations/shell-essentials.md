# Shell essentials: navigation, pipes, exit codes

*A shell runs commands, joins them into pipelines and tells you success or failure through an exit code; you need to read what AI writes, not memorise syntax.*

```mermaid
flowchart LR
  A["command 1"] -->|"stdout"| B["command 2"] -->|"stdout"| C["command 3"]
  C --> X{"exit code 0?"}
  X -->|"yes"| OK["success"]
  X -->|"no"| ERR["failure"]
```

- **A pipeline joins commands so one's output feeds the next.** ⚠ not yet sourced: the GNU Bash manual host could not be reached from this environment.
- **Every command ends with an exit status.** By convention 0 means success and anything else means failure. ⚠ not yet sourced.
- **A script keeps going after a failed command unless told to stop.** ⚠ not yet sourced (shell options).
- **Read scripts top to bottom for three things:** what it deletes or overwrites, what it sends over the network, and whether a failure is noticed. ⚠ our guidance, not a source claim.

**Traps and failure modes**
- **Ignoring exit codes in CI.** A step that fails silently looks green. ⚠ not yet sourced.
- **Pasting a command that pipes a download into a shell** runs unread code.  ⚠ not yet sourced.

**See it, go deeper**
- 📘 [Bash manual: pipelines](https://www.gnu.org/software/bash/manual/html_node/Pipelines.html) — ⚠ unverified: host unreachable from the proxy · free · ~5 min
- 📘 [Bash manual: exit status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) — ⚠ unverified · free · ~5 min

**Think it through** — an AI-written deploy script has four commands joined by newlines and no checks. The second fails. What happens, and what do you ask for?

**Quiz**

<details><summary>Q1 — What does exit code 0 mean?</summary>

Success (⚠ convention, not sourced here).
</details>

<details><summary>Q2 — What does a pipe do?</summary>

Feeds one command's output into the next (⚠ not sourced).
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

⚠ By default the shell continues to the next command. Ask that failures stop the script and that exit codes are checked.
</details>

**Sources** · checked 2026-12-13
1. GNU — [Bash reference manual: pipelines and exit status](https://www.gnu.org/software/bash/manual/) · official, not readable here

---
→ [How the internet works: IP, TCP, TLS](how-the-internet-works.md)
