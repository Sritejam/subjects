# What changed
- **Website:** clicking "Subjects" in the top bar now goes to the home page from any note (`tools/site/`).

- **Website design:** calmer look (paper page, serif titles, quiet cards), diagrams redrawn with thin per-branch colours and a dark-mode theme, homepage cards in each subject's own colour, reading-time chips on notes, and the back-to-top button moved to the corner (`tools/site/`).
- **New:** [Open-source licenses: what they allow and how to get one](knowledge/01-foundations/open-source-licenses.md)
- **Website (GitHub Pages):** all 12 subjects as a searchable site with a homepage of subject cards, dark mode and the PDF's look (coloured boxes, per-subject accent); the notes are unchanged (`tools/site/`, `.github/workflows/pages.yml`).
- **Site:** every note now ends with its last-updated date and a "report a mistake" link; the homepage has a "How to use these notes" section. README, PLAN and CLAUDE.md are rewritten for a public, revision-first audience (key points, not a course).
- **Changed:** [The Messages API](knowledge/12-ai/messages-api.md): rewritten from a 4-line stub to the full key points (stateless history, system field vs mid-conversation system message, removed sampling parameters and prefill, all seven stop reasons with what to do, traps); [Prompting best practices](knowledge/12-ai/prompting-best-practices.md): system-vs-user line resolved.
- **Changed:** [The OWASP Top 10 as a map](knowledge/10-security/owasp-top-10.md): all ten 2025 categories, each with where this book covers it; [LLM application risks](knowledge/10-security/llm-application-risks.md): all ten OWASP LLM risks with their main defence.
- **Changed:** Go notes rewritten with the full key points from the Go Tour source text: [basics](knowledge/05-languages/go-basics.md), [data](knowledge/05-languages/go-data.md), [methods and interfaces](knowledge/05-languages/go-methods-interfaces.md), [generics](knowledge/05-languages/go-generics.md), [concurrency](knowledge/05-languages/go-concurrency.md).
- **New:** the repository is now licensed under Apache-2.0 ([LICENSE](LICENSE)); [README](README.md) has a License section.
