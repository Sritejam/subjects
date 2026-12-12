# Course: CCDV-F exam prep (Udemy)

*Complete CCDV-F certification prep: all 8 domains. The owner's current course: on **Domain 5** as of 2026-12-12.*

- **Link:** [Udemy (TCS business account)](https://tcsglobal.udemy.com/course/ccdv-f-exam-prep/) · platform: Udemy Business
- **Exam:** Anthropic Claude Certified Developer — Foundations (CCDV-F). Cert map: `maps/certs/ccdv-f.md` (Phase 4)
- **Topics below:** copied as topic names from the course description (2026-12-12), not from the official blueprint. Lecture-level sections are still to be pasted by the owner.

⚠ **Blueprint version:** the course's weights (D2 33%, D5 16%, D1 14%, D6 11%, D8 10%, D7 8%, D3 3%, D4 2%) match the **v1.0** exam guide as reported by third-party sites. Those sites say a **v1.1** guide took effect on 2026-12-07 with different weights (D2 20%, D1 17%, D6 15%, D5 12%, D4 10%, D8 10%, D3 8%, D7 8%). Check the official Anthropic exam guide before relying on either; see `archive/08-claude-developer-foundations/README.md` (currently `08-claude-developer-foundations/README.md`) for the third-party sources.

| Domain | Course weight | Topics (course description) | Status | Depth | Notes |
|---|---|---|---|---|---|
| D1 Agents and Workflows | 14% | workflow vs agent: decision criteria and trade-offs · manager/supervisor hierarchies, subagents · Claude Agent SDK: `query()`, agent loop, input modes · custom agent loops and harnesses · managed agent deployment: self-hosted vs Anthropic-hosted · hooks for deterministic actions · patterns: tool-use loops, subagents, memory, context-window management · frameworks: LangGraph vs Strands vs PydanticAI | watched | ? | — |
| D2 Applications and Integration | 33% | functional requirements from business needs · infrastructure requirements, solution fit · systems life cycle · Messages API structure, data access · tools, streaming, vision · extended/adaptive thinking, prompt caching · Message Batches API: realtime vs batch · Claude via Bedrock / Vertex · REST and JSON · async patterns · version control and SDLC · code review and refactoring · instruction interpretation across interfaces (Claude Code / Desktop / claude.ai / API / SDKs) · content boundaries and schema design · session hygiene · plugin management and dependencies · CLAUDE.md hierarchy · settings.json · model version pinning, prompt versioning | watched | ? | — |
| D3 Claude Code | 3% | rules, skills, commands, agents, agent memory · session management, slash commands (built-in + custom) · headless / streaming / auto modes · CLAUDE.md hierarchy, repo init · settings.json | watched | ? | — |
| D4 Eval, Testing, Debugging | 2% | error types and recovery strategy · trace analysis: integration layer vs model output | watched | ? | — |
| D5 Model Selection and Optimization | 16% | LLM basics: tokens, context windows, sampling, non-determinism, next-token generation · fast mode, extended/adaptive thinking, effort levels · zero-, one-, few-shot prompting · SDKs over REST · WebSockets and connections · Opus vs Sonnet vs Haiku: quality/latency/cost · breaking changes across model releases · token usage tracking, cost modelling · prompt caching and cache breakpoints | **in progress** | ? | — |
| D6 Prompt and Context Engineering | 11% | context management, drift/bloat (tool-output pruning, compaction) · context isolation via subagents · instruction clarity, system vs user placement, output constraints · few-shot and iterative refinement · input sanitization · structured output, response validation · defensive parsing | next | — | — |
| D7 Security and Safety | 8% | prompt injection and jailbreak defence · untrusted input, data leakage, PII · content policy, layered guardrails · secure by design: privacy, IAM, least privilege · hooks as guardrails · secrets and API keys (dev + prod) · identity validation, access approval, access monitoring | — | — | — |
| D8 Tools and MCP | 10% | tool use: descriptions and schemas · tool errors and patterns (agentic dispatch, client vs server tools, approval) · building a tool set · MCP servers: resources, tools, prompts · MCP transports: stdio, sockets, client vs server · choosing built-in tools vs custom tools vs skills vs MCP | — | — | — |
| Practice exams | — | full-length practice exams | — | — | — |

**Depth** (ask the owner after each domain): deep / ok / light / skipped. Light and skipped topics become gap notes.
