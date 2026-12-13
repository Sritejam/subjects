# AI

*How LLMs work and how to build with them: prompting, context, tools, agents, evals, safety and the main platforms.*

```mermaid
mindmap
  root((AI))
    Fundamentals
      LLM basics
      Models
    Building
      API
      Prompts
    Agents and tools
      Tools, MCP
      Agents
      Claude Code
    Quality and safety
      Evals
      Safety
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🧪 LLM Visualization — a 3D walk through a small GPT → [Tokens and context windows](tokens-context-windows.md)
- 🧪 Tiktokenizer — see where token boundaries fall → [Tokens and context windows](tokens-context-windows.md)
- 🧪 Transformer Explainer — move temperature and top-k/top-p, watch the probabilities → [Sampling and non-determinism](sampling-determinism.md)

**Notes in this chapter**
1. [Tokens and context windows](tokens-context-windows.md)
2. [Sampling and non-determinism](sampling-determinism.md)
3. [Models compared: Haiku, Sonnet, Opus, Fable](models-compared.md)
4. [Thinking and effort levels](thinking-effort.md)
5. [Fast mode](fast-mode.md)
6. [Prompt caching and cache breakpoints](prompt-caching.md)
7. [Token counting and cost modelling](token-counting-cost.md)
8. [Model versions, pinning and breaking changes](model-versions-pinning.md)
9. [SDKs over REST, streaming and connections](sdks-streaming.md)
10. [Zero-, one- and few-shot prompting](few-shot-prompting.md)
11. [Prompting best practices](prompting-best-practices.md)
12. [Long sessions: compaction and context editing](long-sessions-compaction.md)
13. [Reducing hallucinations and keeping output consistent](reducing-hallucinations.md)
14. [Revising prompts and per-model differences](revising-prompts-models.md)
15. [Context isolation with subagents](context-isolation-subagents.md)
