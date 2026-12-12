# Sampling and non-determinism

*Temperature, `top_p` and `top_k` steer how random the next token is, but newer Claude models no longer let you set them, and even temperature 0 never promised identical outputs (CCDV-F Domain 5).*

**Before this:** [Tokens and context windows](tokens-context-windows.md)

```mermaid
flowchart LR
    P[Prompt + history] --> M[Model]
    M --> D["Probabilities for the next token"]
    D --> S{"Sampling<br/>temperature, top_p, top_k"}
    S --> T[Chosen token]
    T -. appended, repeat .-> P
    X["Newer models: you cannot change S.<br/>Steer with the prompt instead."]
```

⚠ The "probabilities for the next token" step in the diagram is the usual textbook picture, not yet sourced from the docs; the docs only say temperature controls the randomness of predictions.

- **Temperature controls randomness.** High values give more varied and creative output; low values stick to the most probable wording and answers.<sup>1</sup>
- **Temperature 0 is not deterministic.** Identical inputs can give different outputs across API calls, on Anthropic's own service and through third-party clouds.<sup>1</sup> It never guaranteed identical outputs on earlier models either.<sup>4</sup>
- **On newer models you cannot tune sampling.** Fable, Mythos, Opus 4.7 and later, Sonnet 5 and later and Haiku 5.5 return a 400 error for non-default `temperature`, `top_p` or `top_k`, with or without thinking.<sup>2</sup>
- **The rules are strict.** On those models `top_p` defaults to 0.99, so `top_p: 1` is a 400, and so is sending both `temperature` and `top_p`, even at their defaults.<sup>2</sup>
- **API version 2026-10-21 removes the three parameters everywhere.** Any of them at any value returns a 400 on every model.<sup>2,3</sup>
- **Steer with prompting.** Opus 5.5 and Haiku 5.5 guidance is to omit the three parameters and use prompting to guide behaviour.<sup>4,5</sup>

**Traps and failure modes**
- **Old code breaks on a model upgrade.** A request that sends `temperature=0` for "repeatable tests" starts returning 400 on the new models; delete the parameter and fix the tests that assumed exact repeats.<sup>2,4</sup>
- **Exact-match tests.** Do not assert byte-identical model output; the API gives no such guarantee even at temperature 0.<sup>1</sup>
- **SDK wrappers.** Some SDK adapters now ignore sampling options (e.g. .NET `IChatClient` ignores temperature, top-k and top-p), so a setting can silently do nothing.<sup>3</sup>

<details><summary>⊕ Edge case: older models and thinking</summary>

- On older models before API version 2026-10-21 the restriction applies only while thinking is on: `temperature` and `top_k` are incompatible with thinking, and `top_p` is allowed between 0.95 and 1.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Glossary](https://platform.claude.com/docs/en/about-claude/glossary) — the temperature entry · free · ~2 min

**Try it** — predict, then run: which of these requests return a 400 under the rules above?

```python
LISTED = {"claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"}   # models that reject non-default sampling values

def is_400(model, api_version, params):
    if api_version >= "2026-10-21" and params:          # any of the three, any value
        return True
    if model in LISTED:
        if "temperature" in params and "top_p" in params: return True
        if params.get("top_p") == 1: return True
    return False

cases = [
    ("claude-opus-5-5", "2026-10-21", {"temperature": 1.0}),
    ("claude-opus-5-5", "2026-01-01", {}),
    ("claude-haiku-5-5", "2026-01-01", {"top_p": 1}),
    ("claude-sonnet-5-5", "2026-01-01", {"temperature": 1.0, "top_p": 0.99}),
]
for c in cases: print(c[0], c[1], c[2], "->", 400 if is_400(*c) else "ok")
```

**Quiz**

<details><summary>Q1 — A test asserts exact equality of two replies at temperature 0. Why is it flaky?</summary>

Temperature 0 does not make outputs fully deterministic; identical inputs can differ across calls.<sup>1</sup>
</details>

<details><summary>Q2 — You send `temperature` and `top_p` together to Claude Opus 5.5, both at defaults. Result?</summary>

400 error: sending both is rejected even at default values on these models.<sup>2</sup>
</details>

<details><summary>Q3 — How do you make Claude Opus 5.5 less verbose or more cautious, given no sampling knobs?</summary>

Change the prompt (instructions); prompting is the recommended way to guide behaviour.<sup>4</sup>
</details>

<details><summary>Q4 — What do the four "Try it" cases print?</summary>

400; ok; 400; 400 (first: API version 2026-10-21 rejects any value; second: no params; third: `top_p: 1`; fourth: temperature and top_p together).
</details>

**Sources** · checked 2026-12-12
1. Anthropic — [Glossary](https://platform.claude.com/docs/en/about-claude/glossary) · official
2. Anthropic — [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) (Sampling parameters) · official
3. Anthropic — [API migration 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21) · official
4. Anthropic — [Claude Opus 5.5 migration guide](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) · official
5. Anthropic — [Claude Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide) · official

---
← [Tokens and context windows](tokens-context-windows.md) · → [Models compared](models-compared.md)
