# SDKs over REST, streaming and connections

*Claude is a plain HTTPS/REST API; the official SDKs add headers, retries, timeouts and streaming on top, and long answers should stream so a connection is never idle (CCDV-F Domain 5, "SDKs over REST, WebSockets and connections").*

**Before this:** [Token counting and cost](token-counting-cost.md)

```mermaid
sequenceDiagram
    participant App
    participant SDK
    participant API as Claude API
    App->>SDK: messages.stream(...)
    SDK->>API: POST /v1/messages (stream: true)
    API-->>SDK: message_start
    API-->>SDK: content_block_delta x N (text_delta)
    API-->>SDK: message_delta (cumulative usage)
    API-->>SDK: message_stop
    SDK-->>App: text as it arrives
```

- **REST needs three headers.** Send your key (`Authorization: Bearer …` or the legacy `x-api-key`), `anthropic-version` (e.g. `2026-10-21`) and `content-type: application/json`.<sup>1</sup>
- **SDKs add the plumbing.** Official SDKs exist for Python, TypeScript, C#, Go, Java, PHP and Ruby, with type safety and built-in streaming, retries and error handling; they set the auth, version and content-type headers for you.<sup>1,2</sup>
- **Each major SDK version pins one API version.** To move to a new API version, upgrade the SDK's major version.<sup>2</sup>
- **Retries are built in.** The Python SDK retries connection errors, timeouts, 408, 409, 429 and 5xx up to 2 times, obeying `retry-after` or `x-should-retry`, else a short exponential backoff. `max_retries` changes it.<sup>3</sup>
- **Timeouts:** non-streaming requests time out after 10 minutes by default; a stream that has started fails after 5 minutes with no data. Both are configurable.<sup>3</sup>
- **Stream with `"stream": true`.** The response arrives as server-sent events (SSE).<sup>4</sup> Order: `message_start`, then per content block `content_block_start` → `content_block_delta`s → `content_block_stop`, then `message_delta`(s) and `message_stop`; `ping` events may appear.<sup>4</sup>
- **Token counts in `message_delta` are cumulative,** not per event.<sup>4</sup>
- **Stream for long outputs.** Use streaming for long-running requests and large `max_tokens`; idle connections can be dropped by networks. The SDK raises `ValueError` for a non-streaming request expected to take over about 10 minutes.<sup>3</sup>
- **No UI needed? Still stream.** The SDK can stream internally and return the complete `Message`, the same object as `create()`.<sup>4</sup>
- **Log the `request-id`** (SDK `_request_id`) for support.<sup>1,3</sup>

**Traps and failure modes**
- **Big `max_tokens`, no streaming.** A request that runs for minutes may fail on an idle connection or hit the 10-minute timeout.<sup>3</sup>
- **Errors inside a stream.** The API can send an `error` event mid-stream (e.g. `overloaded_error`, the streaming form of an HTTP 529); with the SDK you get an exception, not the event.<sup>4</sup>
- **Unknown events.** New event types can be added, so ignore ones you do not know.<sup>4,5</sup>
- **Cut-off tool or thinking blocks can't be resumed.** On recovery you can continue from the latest text block only; on Claude 4.6+ resume by sending a user message with the partial text and "continue".<sup>4</sup>
- **Oversized body.** Messages requests over 128 MB return 413 `request_too_large`.<sup>1</sup>
- **WebSockets:** ⚠ the docs read for this note describe only HTTP and SSE streaming; no WebSocket interface was found. Check the exam wording before assuming one exists.

<details><summary>⊕ Edge case: recovering an interrupted stream</summary>

- Save what you received, then start a new request that carries the partial answer. Claude 4.5 and earlier: as the start of an assistant message. 4.6 and later: in a user message asking the model to continue.<sup>4</sup>
</details>

<details><summary>⊕ Edge case: what the SDK raises</summary>

- `APIConnectionError` (cannot reach the API or timeout; subclass `APITimeoutError`) and `APIStatusError` (error response; has `status_code` and the raw response).<sup>3</sup>
</details>

**See it, go deeper**
- 📘 [Streaming Messages](https://platform.claude.com/docs/en/build-with-claude/streaming) — the full event list and examples · free · ~15 min
- 📘 [SDKs, CLI and libraries](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) — which SDKs exist · free · ~3 min

**Try it** — predict, then run: assemble text from an SSE stream and read the final cumulative output count. (The sample is hand-written from the documented event names, not captured from the API.)

```python
import json
raw = """event: message_start
data: {"type": "message_start", "message": {"content": []}}

event: content_block_delta
data: {"type": "content_block_delta", "index": 0, "delta": {"type": "text_delta", "text": "Hel"}}

event: ping
data: {"type": "ping"}

event: content_block_delta
data: {"type": "content_block_delta", "index": 0, "delta": {"type": "text_delta", "text": "lo"}}

event: message_delta
data: {"type": "message_delta", "usage": {"output_tokens": 7}}

event: message_delta
data: {"type": "message_delta", "usage": {"output_tokens": 12}}

event: message_stop
data: {"type": "message_stop"}
"""
text, out = "", 0
for block in raw.strip().split("\n\n"):
    ev = json.loads(block.split("data: ", 1)[1])
    if ev["type"] == "content_block_delta" and ev["delta"]["type"] == "text_delta": text += ev["delta"]["text"]
    elif ev["type"] == "message_delta": out = ev["usage"]["output_tokens"]   # cumulative: keep the latest, never add
print(text, out)
```

**Quiz**

<details><summary>Q1 — Which three headers does a raw REST call to the Messages API need?</summary>

An API key (`Authorization: Bearer` or `x-api-key`), `anthropic-version` and `content-type: application/json`.<sup>1</sup>
</details>

<details><summary>Q2 — You request a very large `max_tokens` without streaming and it fails. Why, and what do you change?</summary>

Idle connections can be dropped or the 10-minute timeout hit; stream the response (or use the SDK's stream-then-return-final-message helper).<sup>3,4</sup>
</details>

<details><summary>Q3 — Two `message_delta` events show output_tokens 7 and 12. How many output tokens so far?</summary>

12. The counts are cumulative.<sup>4</sup>
</details>

<details><summary>Q4 — What does "Try it" print?</summary>

`Hello 12`.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [API overview](https://platform.claude.com/docs/en/api/overview) · official
2. Anthropic — [SDKs, CLI and libraries](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) · official
3. Anthropic — [Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python) · official
4. Anthropic — [Streaming Messages](https://platform.claude.com/docs/en/build-with-claude/streaming) · official
5. Anthropic — [API versions](https://platform.claude.com/docs/en/api/versioning) · official

---
← [Model versions and pinning](model-versions-pinning.md) · → [Few-shot prompting](few-shot-prompting.md)
