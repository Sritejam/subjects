# Cert: Claude Certified Developer – Foundations (CCDV-F)

*Anthropic's foundational developer exam: build, integrate and ship Claude applications, agents and workflows.*

| | |
|---|---|
| Exam | Claude Certified Developer – Foundations, code **CCDV-F** |
| Version | **1.0**, effective July 2026 |
| Questions | 53 multiple-choice and multiple-response items |
| Time | 120 minutes, proctored (online and/or test centre) |
| Pass | scaled score 720 on 100–1,000 |
| Price | $125 USD |
| Validity | 12 months |
| Verified against official | ✅ 2026-12-13, from the exam guide PDF linked on Anthropic's [partner certifications page](https://anthropic-partners.skilljar.com/page/partner-certifications) ([guide PDF](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6nizmqk8tpzpfjvt6qmmav7rh%2Fpublic%2F1783542875%2FClaude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf)) |

⚠ The same page also links a file named *"Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf"* on `cc.sj-cdn.net`, a host this environment does not allow; it may be a newer revision. Not read yet (TODO.md).

The Udemy course's weights (D2 33%, D5 16%, D1 14%, D6 11%, D8 10%, D7 8%, D3 3%, D4 2%) match this guide rounded, so the course follows v1.0. Course map: [ccdv-f-udemy.md](../courses/ccdv-f-udemy.md). Planned notes per objective: [tracker/12-ai.md](../../tracker/12-ai.md).

## Blueprint (domain and skill names and weights verbatim; descriptions shortened)

### Domain 1: Agents and Workflows (14.7%)
- **Agent Architecture (4.5%)**: workflow vs agent decision criteria, manager/supervisor hierarchies, subagents. → _no note yet_
- **Agent Construction with Claude (5.3%)**: Claude Agent SDK, custom agent loops and harnesses, managed deployment (self-hosted vs Anthropic-hosted), hooks for deterministic actions. → _no note yet_
- **Agent Patterns and Frameworks (4.9%)**: tool-use loops, sub-agents, memory, context-window management; frameworks such as Strands, LangGraph, PydanticAI. → _no note yet_

### Domain 2: Applications and Integration (33.1%)
- **Understanding Requirements (3.4%)**: functional and infrastructure requirements from business requirements and solution architecture. → _no note yet_
- **Systems Life Cycle (2.8%)**: develop, implement, operate, maintain IT systems. → _no note yet_
- **Claude API Mechanics (6.8%)**: messages, tools, streaming, vision, thinking, caching, third-party vendors, data access patterns, batch API, realtime vs batch. → [SDKs over REST, streaming and connections](../../knowledge/12-ai/sdks-streaming.md) · [Prompt caching](../../knowledge/12-ai/prompt-caching.md) · [Thinking and effort levels](../../knowledge/12-ai/thinking-effort.md)
- **Software Engineering Foundations (7.4%)**: REST APIs, JSON, async programming, version control, SDLC integration, code review, refactoring. → _no note yet_
- **Claude Application Design (8.6%)**: how Claude interprets instructions across interfaces (Claude Code, Desktop, claude.ai, API, SDKs), content boundaries, schema design, session hygiene, plugin management. → _no note yet_
- **Configuration Management (4.1%)**: CLAUDE.md, settings.json, model version pinning, prompt versioning, plugin dependencies. → [Model versions, pinning and breaking changes](../../knowledge/12-ai/model-versions-pinning.md)

### Domain 3: Claude Code (3.1%)
- **Claude Code Operation (3.1%)**: Rules, Skills, Commands, Agents, Agent Memory; sessions, slash commands, headless, streaming and auto modes; CLAUDE.md hierarchy; repo initialisation; settings.json. → _no note yet_

### Domain 4: Eval, Testing, and Debugging (2.6%)
- **Debugging and Error Handling (2.6%)**: error types, recovery strategy, trace analysis, integration layer vs model output. → _no note yet_

### Domain 5: Model Selection and Optimization (16.8%)
- **LLM Fundamentals (5.2%)**: tokens, context windows, sampling, non-determinism, next-token generation; fast mode, extended and adaptive thinking, effort; zero-, single-, multi-shot prompting. → [Tokens and context windows](../../knowledge/12-ai/tokens-context-windows.md) · [Sampling and non-determinism](../../knowledge/12-ai/sampling-determinism.md) · [Thinking and effort levels](../../knowledge/12-ai/thinking-effort.md) · [Fast mode](../../knowledge/12-ai/fast-mode.md) · [Zero-, one- and few-shot prompting](../../knowledge/12-ai/few-shot-prompting.md)
- **Technical Fundamentals (6.1%)**: SDKs that wrap REST APIs, websockets. → [SDKs over REST, streaming and connections](../../knowledge/12-ai/sdks-streaming.md)
- **Model Selection and Tradeoffs (2.7%)**: Opus vs Sonnet vs Haiku, adaptive thinking support, quality/latency/cost, breaking changes across releases. → [Models compared](../../knowledge/12-ai/models-compared.md) · [Model versions, pinning and breaking changes](../../knowledge/12-ai/model-versions-pinning.md)
- **Cost and Token Management (2.8%)**: token tracking, cost modelling, prompt caching, cache check-pointing. → [Token counting and cost modelling](../../knowledge/12-ai/token-counting-cost.md) · [Prompt caching](../../knowledge/12-ai/prompt-caching.md)

### Domain 6: Prompt and Context Engineering (11.0%)
- **Context Engineering (3.8%)**: context window management, drift and bloat (tool output pruning, compaction), isolation through subagents or multi-step workflows. → _no note yet_
- **Prompt Engineering (4.6%)**: instruction clarity, few-shot, system vs user placement, output constraints, placement across components, iterative refinement, input sanitisation. → [Zero-, one- and few-shot prompting](../../knowledge/12-ai/few-shot-prompting.md) (rest: _no note yet_)
- **Output Handling (2.6%)**: structured output, response validation, defensive parsing, skepticism toward confident output. → _no note yet_

### Domain 7: Security and Safety (8.1%)
- **AI Application Security (3.2%)**: prompt injection, jailbreaks, untrusted input, data leakage, PII; authN, authZ, confidentiality, privacy, integrity. → _no note yet_
- **Guardrails and Safe Deployment (2.3%)**: content policy, guardrail layering; privacy, IAM, least privilege. → _no note yet_
- **Claude Hooks (1.0%)**: hooks as guardrails against destructive actions. → _no note yet_
- **Identity, Secrets, and Key Management (1.6%)**: secrets, credentials and API keys across dev and prod; identity validation, access approval, access monitoring. → _no note yet_

### Domain 8: Tools and MCPs (10.6%)
- **Tool Implementation (4.4%)**: function calling, external systems, tool descriptions, error handling, harness dispatch, client vs server tools, approval patterns, tool-set construction. → _no note yet_
- **MCP Server Development (2.1%)**: authoring, deployment, integration, resources/tools/prompts, stdio and sockets, client vs server. → _no note yet_
- **Agentic Customization (4.1%)**: built-in tools vs custom tools vs Skills vs MCPs: which for which use case. → _no note yet_

## Exam log

| Target date | Practice scores (date, %, weak areas) | Booked | Result |
|---|---|---|---|
| — | — | — | — |
