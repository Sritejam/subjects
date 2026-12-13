# Files, PDFs and images

*Send documents and pictures by upload or inline.*

```mermaid
flowchart LR
  F["file / image / PDF"] --> API["Messages API"] --> C["Claude reads it"]
```

- **The Files API uploads once and refers by file_id,** avoiding re-uploading content on each request.<sup>1</sup>
- **Uploaded files are retained until you delete them or they expire.**<sup>1</sup>
- **Claude can analyse text, pictures, charts and tables in PDFs.**<sup>2</sup>
- **For large PDFs, upload with the Files API to keep request payloads small.**<sup>2</sup>
- **Images have size limits and costs;** some clouds accept base64 sources only.<sup>3</sup>

**Traps and failure modes**
- **Sending the same big file repeatedly.**<sup>1</sup>

**See it, go deeper**
- 📘 [Files API](https://platform.claude.com/docs/en/build-with-claude/files) — official · free · ~10 min
- 📘 [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support) — official · free · ~10 min
- 📘 [Vision](https://platform.claude.com/docs/en/build-with-claude/vision) — official · free · ~10 min

**Think it through** — a 100-page PDF is asked about ten times. How to cut cost?

**Quiz**

<details><summary>Q1 — How are files referenced?</summary>

By file_id.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Upload once with the Files API and reference the file_id.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Files API](https://platform.claude.com/docs/en/build-with-claude/files) · official (read 2026-12-13)
2. Anthropic — [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support) · official (read 2026-12-13)
3. Anthropic — [Vision](https://platform.claude.com/docs/en/build-with-claude/vision) · official (read 2026-12-13)

---
← [Validating and parsing model output](validating-model-output.md) · → [Grounding with citations and search results](citations-search-results.md)
