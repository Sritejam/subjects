# Computer, browser, bash and text-editor tools

*Tools that let Claude act on a machine, run by your application.*

```mermaid
flowchart LR
  C["Claude"] -->|"tool_use"| A["your app"] --> M["machine"]
```

- **Computer use gives Claude screenshot, mouse and keyboard control of a desktop;** it is a client-side tool, so screenshots stay in your environment.<sup>1</sup>
- **The bash tool: Claude names a command, your app runs it in a bash session it owns,** and state persists across calls.<sup>2</sup>
- **The text editor tool lets Claude view, create and edit files directly,** e.g. for debugging.<sup>3</sup>

**Traps and failure modes**
- **Giving these tools an unsandboxed machine.** ⚠ our guidance; see [Safety](prompt-injection-jailbreaks.md).

**See it, go deeper**
- 📘 [Computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) — official · free · ~10 min
- 📘 [Bash](https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool) — official · free · ~10 min
- 📘 [Text editor](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool) — official · free · ~10 min

**Think it through** — who runs the command Claude proposes with the bash tool?

**Quiz**

<details><summary>Q1 — Where are computer-use screenshots stored?</summary>

In your environment.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Your application.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) · official (read 2026-12-13)
2. Anthropic — [Bash](https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool) · official (read 2026-12-13)
3. Anthropic — [Text editor](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool) · official (read 2026-12-13)

---
← [Built-in tools: web search, web fetch, code execution](builtin-tools.md) · → [Large tool sets: tool search and programmatic tool calling](large-tool-sets.md)
