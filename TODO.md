# To-do

Everything still open, in one place, so nothing said in a chat gets lost.
**Every Claude session reads this first** (CLAUDE.md rule 0). When you say "continue", the session lists **For you** in a few lines, then works through **For the next session** in order.
A session adds a line here whenever it asks you to do something, leaves something unfinished, or spots a problem it doesn't fix. It ticks the line in the same commit that does the work. Ticked lines are removed when the next edition is released (they live on in git history and `packs/changelog.md`).

## For you (the owner)

- [x] **Turn on automatic releases:** done 2026-12-13 (rclone remote `gdrive` + secret `RCLONE_CONF`).
- [x] **Test the release workflow:** done 2026-12-13; run for `edition-2026-12-12.2` passed (build and Drive upload, 57 s).
- [x] **CCDV-F official exam guide:** host allowed 2026-12-13; cert map written from guide v1.0.
- [x] Depth ratings: not needed (owner, 2026-12-13); record them only if the owner volunteers.
- [x] **STYLE.md edit approved 2026-12-13:** §6 still says the green box is "Try it"; the notes now use "Think it through" (the builder shows it in that green box). OK to rename it in STYLE.md? *(2026-12-13)*
- [x] Hosts allowed 2026-12-13 (**Open the three demo pages** (poloclub.github.io/transformer-explainer, tiktokenizer.vercel.app, bbycroft.net/llm) and tell me they work, or allow those hosts so a session can; the See it lines are marked ⚠ until then. *(2026-12-13)*)
- [x] **Turn on GitHub Pages (done 2026-12-13, repo made public):** repo Settings → Pages → Source: **GitHub Actions**. A private repo needs a paid GitHub plan for Pages (PLAN-restructure.md); check yours. Then run Actions → Pages → Run workflow; the site is the AI chapter only (trial).
- [ ] **Delete merged branches (2026-12-13):** this session can't (the proxy refuses branch deletes). Merged and safe to delete on github.com → Branches: `claude/blissful-gauss-8lnvf4`, `claude/wonderful-wright-pfayep`, `claude/messages-api`, `claude/product-rewrite`. **Not merged, keep:** `claude/stoic-brown-wqn1mo` (note: open-source licenses, no PR yet). Tip: Settings → General → "Automatically delete head branches".
- [ ] Optional: try Obsidian on the iPad as well. *(PLAN §7)*

## For the next session (in this order)

**Owner's order (2026-12-13): complete the knowledge build for ALL subjects, rewrite to the preferred style, then build the PDFs.** Per subject: write every outline note, build the volume, merge via PR.

**Main track:** write every topic of every subject (PLAN.md §6, "Main track"). The items below are side tasks fitted in between.

0. [ ] **`cc.sj-cdn.net` allowed 2026-12-13 but returns 403 to the proxy fetch:** The certifications page also links a CCDV-F guide "Updated Dec 7" there; ask the owner, then compare it with v1.0 in [maps/certs/ccdv-f.md](maps/certs/ccdv-f.md). *(2026-12-13)*
1. [x] **Tracker bookkeeping:** done inside the outlines ("Written" column). in `tracker/12-ai.md` fill "Covered by" for the planned rows the 10 D5 notes already cover (e.g. *Temperature and sampling* → Sampling note, *Context limits* → Tokens note); same check in `tracker/03-data.md`, `tracker/02-dsa.md`. *(found 2026-12-12)*
2. [x] **Full topic outline per subject** — done 2026-12-13: every `tracker/NN-*.md` has an "Outline (planned notes)" (286 notes, official source per row). Remaining ⚠ sources: helm.sh, semver.org, conventionalcommits.org, grpc.io, graphql.org, doc.rust-lang.org, top10.owasp.org, cc.sj-cdn.net; event-sourcing and estimation pages; securing AI workloads (PCSE 3.3); compute-choice page (GCP). Ask the owner before adding hosts. (see PLAN Phase 3b): today `tracker/*` "Planned notes" lists only the top-level items of the old checklists (~318 rows). Check each subject against its official syllabus / exam guide / docs index, add missing topics and sub-topics, and draw the chapter README mind map from it. *(2026-12-12)*
3. [ ] **PLAN Phase 3 review fixes** (done 2026-12-13: visual tools, README mind map and tour, no code; left: the "Still needed" re-read, then rebuild and release an edition) (visual tools for D5, AI README mind map + Visual tour, Fable title, "Think it through" rewrites so no note has code, "Still needed" items). Then release an edition.
4. [ ] **Verify links not opened yet:** the ByteByteGo guide pages in Caching and Database types (taken from ByteByteGo's own GitHub README; `bytebytego.com` is not an allowed host) and The Secret Lives of Data Raft page (marked ⚠). Ask before adding hosts. *(2026-12-12)*
5. [x] **CLAUDE.md "Handy commands"** updated to volumes and `release.mjs`. *(2026-12-12)*
6. [x] **System vs user placement (done 2026-12-13: the docs state no general rule; recorded in the Messages API note)** was ⚠ in [prompting-best-practices](knowledge/12-ai/prompting-best-practices.md); resolve it in the Messages API note. *(2026-12-13)*
7. [ ] Then the next unticked item in [PLAN.md §6](PLAN.md): D6 branch D is done (2026-12-13); next, branch C of `tracker/12-ai.md` (Messages API, structured outputs, grounding), then back-fill D1–D4, Phase 2 skills.
8. [ ] **Unread detail pages:** compaction on-demand/threshold pages and the other per-model prompting guides; see "Still needed" in `sources/12-ai/long-sessions-compaction.md` and `revising-prompts-models.md`. *(2026-12-13)*
- [ ] 2026-12-13 (Claude) 08 Google Cloud: "GKE on the exam" row left for 09; ⚠ gaps listed in each `sources/08-cloud-gcp/` "Still needed" (compute comparison page, Config Connector, log types, LB selection, Persistent Disk vs Hyperdisk).
- [x] 2026-12-13 (Claude) 05 Languages: Go basics, data, methods/interfaces, generics and concurrency rewritten from the tour source text (golang/website repo); remaining gaps are in each `sources/05-languages/go-*.md` "Still needed".
- [ ] 2026-12-13 (Claude) 05 Languages: **Python has no notes yet** (only gc/GIL concepts); write them from docs.python.org (allowed host).
- [x] 2026-12-13 (Claude) 10 Security: OWASP Top 10 2025 categories and LLM Top 10 entries added to the two notes (read from the OWASP GitHub repos). Left: prevention sections in full, the 2021-to-2025 mapping (see the source records).
- [ ] 2026-12-13 (Claude) 12 AI: still ⚠ in new notes: transformers/attention explainer, Strands and PydanticAI, LangSmith experiments/deploy mechanics, fine-tuning (no official source read), responsible-AI policy, semantic validation of output. See each source record's "Still needed".
- [x] **For you (2026-12-13), done: tag edition-2026-12-13 exists:** merge this PR; `auto-tag.yml` then creates tag `edition-2026-12-13` and starts the release by itself (run it once by hand from the Actions tab: Auto-tag edition → Run workflow). Needs RCLONE_CONF for the Drive upload (meta/release-setup.md).
- [ ] 2026-12-13 (Claude) Rewrite pass: older notes written before the house style (and the ⚠ thin ones: shell-essentials, two-pointers-sliding-window, searching-binary-search, Go tour notes) to be re-read against sources when hosts/pages allow; every note's "Still needed" list in `sources/` is the work list.
- [ ] **For you (2026-12-13):** this repo has **no LICENSE file** (checked with `ls`). Until it has one, nobody may legally reuse the notes. Which license do you want (e.g. MIT / Apache-2.0 / CC BY 4.0 for the text)? Say which and the next session adds it; also decide who is named as copyright holder.
- [ ] 2026-12-13 (Claude) Licenses note: ⚠ licence compatibility, OSI/SPDX definitions (opensource.org, spdx.org blocked), dual licensing and AI-model licences not yet sourced; see `sources/01-foundations/open-source-licenses.md` "Still needed". Ask the owner before adding hosts.
- [x] 2026-12-13 (Claude) Pages site: decided by the owner on 2026-12-13: **Pages is the primary reader, PDFs stay as the secondary format** (PLAN D5b). If it feels better, (done 2026-12-13: all subjects are in the site). Not checked here: Mermaid diagrams (the sandbox blocks the unpkg CDN the theme loads them from) and the live deploy.
- [ ] 2026-12-13 (Claude) Site look not yet checked live: Lato font, Mermaid diagrams (CDNs blocked in the sandbox). PDF side-notes (right column) and page numbers have no web equivalent yet.
- [ ] **For you (2026-12-13):** LICENSE is Apache-2.0 (same as google/skills), copyright line "Copyright 2026 Sritejam" in the README. Change the holder name if you prefer your real name or an organisation, and say if you want the notes' text under a content license such as CC BY 4.0 instead.
- [x] 2026-12-13 Site design: owner approved direction A; shipped.
- [ ] 2026-12-13 (Claude) Mobile: checked on iPhone SE/13 emulation (no horizontal overflow on 298 pages, tables scroll). Not checkable here: Mermaid diagrams on a real phone (CDN blocked in the sandbox), iOS Safari quirks; owner to confirm the back-to-top fix on the real device.
- [ ] 2026-12-13 (Claude) Site speed: if it is still slow, pre-render the Mermaid diagrams to static SVG at build time (needs mermaid-cli in `pages.yml`); today every page still fetches the Mermaid library from jsDelivr when a diagram is near the screen. Not measurable from the sandbox (github.io blocked).
