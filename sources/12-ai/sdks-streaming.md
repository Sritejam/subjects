# Sources: SDKs, REST, streaming and connections

Record for [knowledge/12-ai/sdks-streaming.md](../../knowledge/12-ai/sdks-streaming.md). Not printed in the book.

**Read on 2026-12-12** (live docs pages as Markdown; no GitHub source, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [API overview](https://platform.claude.com/docs/en/api/overview) | official | `api/overview.md` (Authentication, Client SDKs, Request size limits, Response headers) |
| 2 | [SDKs, CLI and libraries overview](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) | official | `cli-sdks-libraries/overview.md` |
| 3 | [Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python) | official | `cli-sdks-libraries/sdks/python.md` (Handling errors, Request IDs, Retries, Timeouts, Long requests) |
| 4 | [Streaming Messages](https://platform.claude.com/docs/en/build-with-claude/streaming) | official | `build-with-claude/streaming.md` (intro, SDK streaming, Get the final message, Event types, Error recovery) |
| 5 | [API versions](https://platform.claude.com/docs/en/api/versioning) | official | `api/versioning.md` |

**Coverage**
- [1] ✔ REST headers: `Authorization` / `x-api-key`, `anthropic-version`, `content-type` · ✔ SDK sends these for you · ✔ request size limits (Messages 128 MB; 413 `request_too_large`) · ✔ `request-id` response header · ⊕ workspace header, cloud limits
- [2] ✔ official SDKs (Python, TypeScript, C#, Go, Java, PHP, Ruby) with streaming, retries, error handling · ✔ each major SDK version sends one default API version
- [3] ✔ retries (2 by default; which errors), `retry-after`, `x-should-retry` · ✔ non-streaming timeout 10 minutes; stream idle limit 5 minutes · ✔ `ValueError` for long non-streaming · ✔ `APIConnectionError` / `APIStatusError` · ✔ `_request_id`
- [4] ✔ `"stream": true` = server-sent events (SSE) · ✔ event flow · ✔ `usage` in `message_delta` is cumulative · ✔ `ping`, error events (`overloaded_error`), unknown events · ✔ final-message helper for large `max_tokens` · ✔ error recovery (4.6+: continue via user message; tool/thinking blocks can't be partially recovered)
- [5] ✔ `anthropic-version` preserves inputs/outputs; additive changes · ✗ rest (versions note)
- ✗ WebSockets: **no page I read mentions WebSockets** (a text search of the docs I downloaded found none); streaming is SSE over HTTP.

**Still needed**
- ⚠ The course lists "WebSockets and connections". Confirm what the exam means; the docs read describe only SSE streaming and HTTP requests.
- ⚠ TypeScript / other SDK defaults (only the Python page was read).
- ⚠ Connection reuse / keep-alive guidance for HTTP clients: not found in the pages read.
