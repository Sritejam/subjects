# Claude on cloud platforms

*The same models, reached through Google Cloud, AWS or Azure accounts.*

```mermaid
flowchart LR
  A["your app"] --> C["cloud provider"] --> M["Claude"]
```

- **Claude is available through Google Cloud in two ways:** Anthropic managed and Google managed.<sup>1</sup>
- **Claude in Amazon Bedrock runs on AWS-managed infrastructure with no Anthropic operator access.**<sup>2</sup>
- **It uses the same Messages API shape.**<sup>2</sup>
- **On Microsoft Foundry you pay through the Azure Marketplace,** and features like the 1M-token context are available.<sup>3</sup>

**Traps and failure modes**
- **Assuming feature parity across clouds:** some features differ (e.g. base64-only sources). Check each page.<sup>4</sup>

**See it, go deeper**
- 📘 [Claude on Google Cloud](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview) — official · free · ~10 min
- 📘 [Claude in Amazon Bedrock](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) — official · free · ~10 min
- 📘 [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry) — official · free · ~10 min
- 📘 [PDF support (availability notes)](https://platform.claude.com/docs/en/build-with-claude/pdf-support) — official · free · ~10 min

**Think it through** — a bank must keep data inside AWS. Which option?

**Quiz**

<details><summary>Q1 — Who has access to Bedrock inference infrastructure?</summary>

No Anthropic personnel.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Claude in Amazon Bedrock.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Claude on Google Cloud](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview) · official (read 2026-12-13)
2. Anthropic — [Claude in Amazon Bedrock](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) · official (read 2026-12-13)
3. Anthropic — [Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry) · official (read 2026-12-13)
4. Anthropic — [PDF support (availability notes)](https://platform.claude.com/docs/en/build-with-claude/pdf-support) · official (read 2026-12-13)

---
← [Batch processing](batch-processing.md) · → [The Messages API: roles, turns and stop reasons](messages-api.md)
