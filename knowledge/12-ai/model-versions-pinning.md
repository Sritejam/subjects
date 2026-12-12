# Model versions, pinning and breaking changes

*A Claude model ID is a fixed snapshot that is later retired, and each new generation can reject requests that used to work: pin the ID, watch the retirement dates and test before you move (CCDV-F Domain 5, "breaking changes across model releases").*

**Before this:** [Models compared](models-compared.md) · [Sampling and non-determinism](sampling-determinism.md) · [Thinking and effort](thinking-effort.md)

```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> Legacy: no more updates
    Legacy --> Deprecated: replacement + retirement date announced
    Deprecated --> Retired: at least 60 days' notice
    Retired --> [*]: requests fail with 404 not_found_error
```

- **A model ID is pinned.** For the lifetime of an ID the underlying model stays constant. Anthropic does not change the weights or configuration of an existing ID; an update ships under a new ID.<sup>1</sup>
- **Dateless IDs are snapshots, not "latest" pointers.** From the 4.6 generation on, IDs look like `claude-sonnet-4-6` or `claude-opus-5-5` and map to one fixed snapshot. Every ID has its own retirement schedule.<sup>1,6</sup>
- **Older IDs have a date** (`claude-haiku-4-5-20251001`); on the Claude API the 4.5 models also have short aliases that point to the latest snapshot of that minor version, so an alias can move.<sup>1</sup>
- **Weights are fixed, serving is not.** Request routers, safety classifiers or sampling logic can change, which can cause small behaviour differences on a stable ID.<sup>1</sup>
- **Lifecycle:** Active → Legacy → Deprecated (replacement and retirement date given) → Retired. A retired model fails; the Messages API returns a 404 `not_found_error`.<sup>2</sup>
- **Notice:** public models get at least 60 days' notice, announced on the deprecations page and by email to API customers with active use.<sup>2</sup>
- **Cloud platforms differ.** Dates apply to Anthropic-operated platforms; Amazon Bedrock and Google-managed Google Cloud set their own schedules.<sup>2</sup>
- **API version is separate from model version.** The `anthropic-version` header keeps documented inputs and outputs stable, but may add optional inputs or new output values. Use the latest version.<sup>3</sup>
- **Breaking changes arrive with generations.** Opus 5.5 requires, among other things: no `thinking: disabled` or `budget_tokens`, no forced `tool_choice` (`any` or a named tool), no `temperature` / `top_p` / `top_k`, and no prefilled final assistant turn; each returns a 400.<sup>4</sup> Haiku 5.5 also rejects prefill.<sup>5</sup>

**Traps and failure modes**
- **Treating a dateless ID as evergreen.** It will not upgrade itself; it will be retired on its own date, so plan the move.<sup>1,2</sup>
- **Silent drift from an alias.** An alias that tracks the latest snapshot can change behaviour; pin to a dated ID or a dateless snapshot ID for reproducibility.<sup>1</sup>
- **Swapping the `model` string and shipping.** Old request settings (sampling, prefill, forced tools, disabled thinking) turn into 400s; read the migration guide and run your evals first.<sup>4,5</sup>
- **Missing the retirement.** Audit which keys and models you use from the Console usage export, then migrate before the date.<sup>2</sup>
- **Blaming the model for a change on the same ID.** If a pinned ID behaves differently, the likeliest cause is an infrastructure update.<sup>1</sup>

<details><summary>⊕ Edge case: per-cloud model IDs</summary>

- Bedrock IDs are `anthropic.claude-…` (plus an inference-profile prefix like `global.` on `bedrock-runtime`); Google-managed Google Cloud uses `claude-…@YYYYMMDD` for dated models.<sup>1</sup>
</details>

<details><summary>⊕ Optimisation: a safe upgrade routine</summary>

- Test the new model with your own prompts and benchmark tests well before the retirement date, then switch to the recommended replacement.<sup>2</sup>
- Prefer the migration guide's "what every request must satisfy" list as a checklist.<sup>4</sup>
</details>

**See it, go deeper**
- 📘 [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) — lifecycle terms and the live history · free · ~10 min
- 📘 [Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) — the checklist and before/after code · free · ~20 min

**Try it** — predict, then run: which of these Opus 5.5 request settings would be rejected?

```python
def opus55_errors(req):
    bad = []
    if req.get("thinking", {}).get("type") in ("disabled", "enabled"): bad.append("thinking")
    if req.get("tool_choice", {}).get("type") in ("any", "tool"):      bad.append("forced tool_choice")
    if any(k in req for k in ("temperature", "top_p", "top_k")):       bad.append("sampling params")
    if req["messages"][-1]["role"] == "assistant":                     bad.append("prefill")
    return bad

old = {"model": "claude-opus-4-6", "temperature": 0, "thinking": {"type": "enabled", "budget_tokens": 8000},
       "tool_choice": {"type": "tool", "name": "get_weather"}, "messages": [{"role": "user", "content": "hi"}, {"role": "assistant", "content": "{"}]}
print(opus55_errors(old))
new = {"model": "claude-opus-5-5", "output_config": {"effort": "medium"}, "messages": [{"role": "user", "content": "hi"}]}
print(opus55_errors(new))
```

**Quiz**

<details><summary>Q1 — Is `claude-sonnet-4-6` an alias that follows the newest Sonnet?</summary>

No. Dateless IDs from the 4.6 generation are fixed snapshots; updates ship under a new ID.<sup>1</sup>
</details>

<details><summary>Q2 — You call a retired model. What do you get?</summary>

A 404 `not_found_error` from the Messages API.<sup>2</sup>
</details>

<details><summary>Q3 — Name three request settings that Opus 5.5 rejects.</summary>

Any three of: `thinking: disabled` / manual `budget_tokens`, forced `tool_choice`, `temperature` / `top_p` / `top_k`, a prefilled final assistant turn.<sup>4</sup>
</details>

<details><summary>Q4 — What do the two "Try it" lines print?</summary>

`['thinking', 'forced tool_choice', 'sampling params', 'prefill']` then `[]`.
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Model IDs and versioning](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) · official
2. Anthropic — [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) · official
3. Anthropic — [API versions](https://platform.claude.com/docs/en/api/versioning) · official
4. Anthropic — [Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) · official
5. Anthropic — [Claude Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide) · official
6. Anthropic — [Models overview](https://platform.claude.com/docs/en/models/overview) · official

---
← [Token counting and cost](token-counting-cost.md) · → [SDKs and streaming](sdks-streaming.md)
