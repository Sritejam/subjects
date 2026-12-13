# The Messages API: roles, turns and stop reasons

*You send the whole conversation each time; the response says why Claude stopped, and what you do next depends on that reason.*

```mermaid
flowchart LR
  S["system (top-level field)"] --> API
  U["messages: user and assistant turns"] --> API["Messages API (stateless)"]
  API --> R["response: content blocks + stop_reason"]
  R -- "stop_reason decides" --> N{"next step"}
  N -- "end_turn" --> D["use it"]
  N -- "tool_use" --> T["run tool, send tool_result"]
  N -- "max_tokens / window" --> X["truncated: raise limit or continue"]
  N -- "refusal" --> F["retry on a fallback model"]
  T --> U
```

- **The API is stateless.** Every request carries the full conversation history; to continue, append the response's content unchanged as an assistant message, then your next user message.<sup>1</sup>
- **Keep assistant content as it came.** It can hold thinking and tool_use blocks, and during tool use those blocks must go back unchanged. Earlier assistant turns need not have come from Claude; you can write them yourself.<sup>1</sup>
- **Content is a string or an array of blocks in a request; a response is always an array.** Find the text block by its type, not its position, because thinking blocks can come before it.<sup>1</sup>
- **Where instructions go: the `system` field is the top-level request field.** Use it for instructions that apply from the first turn (role, output format, "answer directly").<sup>1,3</sup>
- **Mid-conversation system message:** a message with role `system` placed right after a user turn (never first) carries the same authority as the system field. Use it for instructions that only become relevant later; because it is appended at the end, it does not break a cached prefix before it.<sup>1</sup> Only some models support it; check the list on the page.<sup>1</sup>
- **Sampling parameters are gone on newer models.** `temperature`, `top_p` and `top_k` are not supported on Claude 4.7 and later (and Mythos Preview); a non-default value returns a 400. Steer with prompting instead.<sup>1</sup>
- **Prefill is mostly gone.** A partial assistant message as the last turn works only on Claude 4.5 and earlier; every other model returns a 400. Instead end with a user message and use structured outputs, or say "no preamble" in the system prompt (that does not guarantee how the reply starts, so check it in code).<sup>1</sup>
- **Images go in as blocks** from base64, a URL, or a Files API reference (jpeg, png, gif, webp).<sup>1</sup>

**The seven stop reasons and what to do**<sup>2</sup>

| stop_reason | Meaning | Your move |
|---|---|---|
| end_turn | Claude finished | use the reply (with async tools a call may still be running) |
| max_tokens | hit your `max_tokens` | raise it, or continue the reply |
| stop_sequence | hit one of your stop sequences | read which one fired |
| tool_use | Claude wants a tool run | run it, return a tool_result |
| pause_turn | server-tool loop hit its iteration limit (default 10) | send the assistant content back unchanged, no new user message |
| refusal | a safety classifier declined (HTTP 200, not an error) | read `stop_details`; usually retry on another model |
| model_context_window_exceeded | filled the context window | treat as truncated |

**Traps and failure modes**
- **Ignoring stop_reason** and treating every reply as complete. Make checking it a habit in your response handler.<sup>2</sup>
- **Text after tool results.** Adding text blocks after tool_result blocks can make Claude return an empty end_turn reply (about 2-3 tokens); don't retry it unchanged, and add any new instruction as a fresh user message. Putting text before or after the tool_result blocks in the follow-up is a 400 error.<sup>2</sup>
- **A tool_use cut off by max_tokens** is incomplete: retry with a higher limit rather than running it.<sup>2</sup>
- **Wrong loop for pause_turn.** It is returned only for server tools; for a tool *you* run the reason is always tool_use. Don't add a user message after a paused turn.<sup>2</sup>
- **Retrying a refusal blindly.** Retry on another model, except for a `reasoning_extraction` refusal, where you change the prompt. Haiku 5.5 has no server-side fallback, so build the fallback in the client.<sup>2</sup>
- **Resending nothing.** Because the API is stateless, a request without the history has no memory of earlier turns.<sup>1</sup>

<details><summary>⊕ Edge case: message threads (beta)</summary>

- The API can store the conversation so later requests send only new messages, but a thread is best-effort and short-lived: plan for it to expire 5 minutes after the last stored response; the API deletes every thread within 1 hour of last use. Keep the whole conversation in your app.<sup>1</sup>
</details>

<details><summary>⊕ Edge case: what the docs do not say about system vs user</summary>

- The pages give specific placements only: role, output format and "answer directly" in the system prompt; proactive-action and similar behaviour blocks in the system prompt; long documents above the query within the prompt; context reminders in the user turn for very long conversations.<sup>1,3</sup>
- No page states a general rule for which kinds of content belong in system versus user, or where per-request data belongs. Treat any such rule as your own convention and test it on your evaluations.<sup>1,3</sup>
</details>

**See it, go deeper**
- 📘 [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) — official · free · ~10 min
- 📘 [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) — official · free · ~15 min

**Think it through** — your app gets stop_reason `tool_use` in a reply that also contains a sentence of text. After running the tool, what exactly do you send back, and what must you not add next to the result?

**Quiz**

<details><summary>Q1 — What does stop_reason tool_use mean?</summary>

Claude wants you to run a tool; run it and return a tool_result in the next user message.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Append Claude's reply unchanged as an assistant message, then a user message containing only the tool_result block(s); no text before or after them, or the API returns a 400.<sup>2</sup>
</details>

<details><summary>Q3 — Which stop_reason means a server-tool loop ran out of iterations, and what do you send?</summary>

pause_turn: send the assistant content back unchanged with the same tools and no new user message.<sup>2</sup>
</details>

<details><summary>Q4 — Why must you resend the history every request?</summary>

The Messages API is stateless; Claude only sees what is in the request.<sup>1</sup>
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) · official (read 2026-12-13)
2. Anthropic — [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) · official (about the first 60% read verbatim, the rest from a summary; read 2026-12-13)
3. Anthropic — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) · official (read 2026-12-13)

---
← [Claude on cloud platforms](claude-on-cloud-platforms.md) · → [SDKs over REST, streaming and connections](sdks-streaming.md)
