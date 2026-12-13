# Sources: The Messages API: roles, turns and stop reasons

Record for [knowledge/12-ai/messages-api.md](../../knowledge/12-ai/messages-api.md). Not printed in the book.

**Read on 2026-12-13**

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) | official (read 2026-12-13) | page text, complete |
| 2 | [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) | official (read 2026-12-13) | first ~80k of 125k characters verbatim, the rest (streaming, errors, async tools) from a summary |
| 3 | [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | official (read 2026-12-13) | page text; the old `.../system-prompts` URL now serves this page |

**Coverage**
- ✔ stateless history, assistant-content round trip, blocks, system field vs mid-conversation system message, removed sampling parameters, prefill rules by model, images, the seven stop reasons with the handling for each, tool_result rules, pause_turn, refusal fallback
- ⊕ message threads (beta) · ✗ streaming `stop_reason` placement, full `stop_details` schema, refusal categories (Refusals and fallback page, not read)

**Resolved 2026-12-13 (TODO item 6, system vs user placement):** no page states a general rule. Specific placements only; the note says so in an edge-case expandable.

**Still needed**
- ⚠ Mid-conversation system messages: placement rules are on `mid-conversation-system-messages#limitations`, not read.
- ⚠ Remainder of the stop-reasons page (streaming, errors, async tools) was summarised, not read verbatim.
- ⚠ Alternation of roles, merging of consecutive same-role turns and the maximum message count are not stated on the pages read.
