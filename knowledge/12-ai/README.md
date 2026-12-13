# AI

*How LLMs work and how to build with them: prompting, context, tools, agents, evals, safety and the main platforms.*

```mermaid
mindmap
  root((AI))
    How LLMs work
      Tokens and context
      Next-token prediction
      Embeddings
      Models, thinking, caching
    Building
      Messages API
      Structured outputs
      Files, citations, RAG
      Prompting
      Platforms and keys
    Tools and MCP
      Tool use
      Built-in tools
      MCP and Skills
      Memory
    Agents
      Workflow vs agent
      Agent loop, hooks
      Subagents
      Managed Agents
      Claude Code
    Quality and safety
      Evals, debugging
      LangSmith
      Injection, leaks
      Guardrails
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🧪 LLM Visualization — a 3D walk through a small GPT → [Tokens and context windows](tokens-context-windows.md)
- 🧪 Tiktokenizer — see where token boundaries fall → [Tokens and context windows](tokens-context-windows.md)
- 🧪 Transformer Explainer — move temperature and top-k/top-p, watch the probabilities → [Sampling and non-determinism](sampling-determinism.md)
- 🖼 [Tool use](how-tool-use-works.md): app, Claude, tool_use, tool_result
- 🖼 [RAG](rag.md): question, retrieve, answer with citations
- 🖼 [Workflow or agent](workflow-or-agent.md): code paths vs model-directed

**Notes in this chapter**
1. [Tokens and context windows](tokens-context-windows.md)
2. [Next-token prediction, transformers and attention](next-token-prediction.md)
3. [Embeddings and vector search](embeddings-vector-search.md)
4. [Sampling and non-determinism](sampling-determinism.md)
5. [Models compared: Haiku, Sonnet, Opus, Fable](models-compared.md)
6. [Thinking and effort levels](thinking-effort.md)
7. [Fast mode](fast-mode.md)
8. [Model versions, pinning and breaking changes](model-versions-pinning.md)
9. [Token counting and cost modelling](token-counting-cost.md)
10. [Prompt caching and cache breakpoints](prompt-caching.md)
11. [Batch processing](batch-processing.md)
12. [Claude on cloud platforms](claude-on-cloud-platforms.md)
13. [The Messages API: roles, turns and stop reasons](messages-api.md)
14. [SDKs over REST, streaming and connections](sdks-streaming.md)
15. [Structured outputs](structured-outputs.md)
16. [Validating and parsing model output](validating-model-output.md)
17. [Files, PDFs and images](files-pdfs-images.md)
18. [Grounding with citations and search results](citations-search-results.md)
19. [RAG: retrieval-augmented generation](rag.md)
20. [Refusals, errors and fallback](refusals-fallback.md)
21. [API keys, authentication and workload identity](api-keys-workload-identity.md)
22. [From business need to a Claude application](business-need-to-claude-app.md)
23. [Designing across Claude surfaces](designing-across-surfaces.md)
24. [Software engineering foundations for Claude apps](engineering-foundations-for-claude-apps.md)
25. [Configuration management: CLAUDE.md, settings, prompt and model versions](config-management-claude.md)
26. [Prompting best practices](prompting-best-practices.md)
27. [Zero-, one- and few-shot prompting](few-shot-prompting.md)
28. [Revising prompts and per-model differences](revising-prompts-models.md)
29. [Long sessions: compaction and context editing](long-sessions-compaction.md)
30. [Reducing hallucinations and keeping output consistent](reducing-hallucinations.md)
31. [Context isolation with subagents](context-isolation-subagents.md)
32. [How tool use works: client and server tools](how-tool-use-works.md)
33. [Designing tools: names, descriptions, schemas, results](designing-tools.md)
34. [Handling tool calls, errors and parallel tools](handling-tool-calls.md)
35. [Built-in tools: web search, web fetch, code execution](builtin-tools.md)
36. [Computer, browser, bash and text-editor tools](computer-bash-editor-tools.md)
37. [Large tool sets: tool search and programmatic tool calling](large-tool-sets.md)
38. [Async tools](async-tools.md)
39. [MCP: servers, tools, resources and prompts](mcp.md)
40. [Agent Skills](agent-skills.md)
41. [Choosing the mechanism: built-in tool, custom tool, Skill or MCP](choosing-mechanism.md)
42. [Memory for agents](memory-for-agents.md)
43. [Workflow or agent? Choosing the pattern](workflow-or-agent.md)
44. [The agent loop and the Agent SDK](agent-loop-sdk.md)
45. [Hooks: deterministic actions and guardrails](hooks.md)
46. [Multi-agent systems: orchestrators and subagents](multi-agent.md)
47. [Planning and reasoning in agents](planning-reasoning-agents.md)
48. [Claude Managed Agents](managed-agents.md)
49. [Agent frameworks: LangChain/LangGraph, Strands, PydanticAI](agent-frameworks.md)
50. [Claude Code: sessions, modes and settings](claude-code-sessions.md)
51. [Extending Claude Code: skills, commands, subagents, hooks, plugins](extending-claude-code.md)
52. [Success criteria and evals](success-criteria-evals.md)
53. [Debugging: model output or integration?](debugging-llm-apps.md)
54. [LangSmith: tracing, experiments and online evals](langsmith-tracing-evals.md)
55. [Deploying agents with LangSmith](deploying-agents-langsmith.md)
56. [Prompt injection and jailbreaks](prompt-injection-jailbreaks.md)
57. [Data leakage, PII and prompt leaks](data-leakage-prompt-leaks.md)
58. [Guardrails and responsible AI](guardrails-responsible-ai.md)
59. [Fine-tuning: when (not) to](fine-tuning.md)
