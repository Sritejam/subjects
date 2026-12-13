# Sources: Open-source licenses: what they are and how to get one

Record for [knowledge/01-foundations/open-source-licenses.md](../../knowledge/01-foundations/open-source-licenses.md). Not printed in the book.

**Read on 2026-12-13**

| # | Source | Tier | Read from | Commit |
|---|---|---|---|---|
| 1 | [Apache License 2.0 full text](https://github.com/holtskinner/teach-me-gemini/blob/main/LICENSE) (the file the owner linked; text is the standard Apache-2.0) | official (the licence itself) | `LICENSE` in a shallow clone, 201 lines, read in full | page, no commit recorded |
| 2 | [choosealicense.com: licence pages and rules](https://choosealicense.com/licenses/) (GitHub's licence chooser) | vendor (GitHub) | source repo `github/choosealicense.com`: `_licenses/*.txt` (apache-2.0, mit, gpl-3.0, lgpl-3.0, agpl-3.0, mpl-2.0, bsd-3-clause, unlicense, cc0-1.0, cc-by-4.0), `_data/rules.yml`. The website itself is blocked in this environment. | `123b52f` (2026-12-04) |
| 3 | [choosealicense.com: No License](https://choosealicense.com/no-permission/) | vendor (GitHub) | `no-permission.md` in the same repo | `123b52f` |
| 4 | [choosealicense.com: About](https://choosealicense.com/about/) | vendor (GitHub) | `about.md` in the same repo | `123b52f` |
| 5 | [GitHub Docs: Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) | official (GitHub) | page fetched 2026-12-13 | page, no commit |
| 6 | [GitHub Docs: Adding a license to a repository](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository) | official (GitHub) | page fetched 2026-12-13 | page, no commit |

**Coverage**

- [1] ✔ grants (copyright, patent, patent termination on suing), redistribution conditions, NOTICE file, contributions, trademarks, warranty and liability, boilerplate appendix · ⊕ definitions of Derivative Works (linking excluded) · ✗ section 9 (paid warranty offers): too narrow for this note
- [2] ✔ permissions / conditions / limitations per licence, how-to-apply text, copyleft strengths · ⊕ the Apache 2.0 recommended header · ✗ the other ~40 licences (not needed; one concept, the table in the appendix page covers them)
- [3] ✔ default copyright, GitHub terms only allow view and fork, three options for users · ✗ contributor agreements (lawyer territory)
- [4] ✔ three recommended choices, "not comprehensive", disclaimer · ✗ the list of other chooser tools beyond a mention
- [5] ✔ no obligation to license, default = all rights reserved, file name and location, search qualifier, detection (Licensee), disclaimer · ✗ the full SPDX-style keyword table (only `apache-2.0` and `mit` examples kept)
- [6] ✔ steps to add a license in the browser, new branch + pull request when on the default branch · ✗ commit-email details

**Still needed**
- ⚠ **OSI / SPDX definitions** ("what counts as open source", licence identifiers): opensource.org and spdx.org are blocked here (403). Ask the owner before adding hosts.
- ⚠ **Licence compatibility** (can Apache-2.0 code be combined with GPL-3.0 code?) not read from an official page; the note does not state it.
- ⚠ **Dual licensing, CLAs, and non-open "source-available" licences** (BSL, SSPL, etc.): not read.
- ⚠ **Data, model and content licences** (CC family is touched; model weights and AI-model licences such as OpenRAIL or Llama's are not): matter for the AI chapter; read the choosealicense non-software page and model-licence pages later.
- The choosealicense **website** was not opened (blocked); everything was read from its GitHub source at the commit above.
