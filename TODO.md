# To-do

Everything still open, in one place, so nothing said in a chat gets lost.
**Every Claude session reads this first** (CLAUDE.md rule 0). When you say "continue", the session lists **For you** in a few lines, then works through **For the next session** in order.
A session adds a line here whenever it asks you to do something, leaves something unfinished, or spots a problem it doesn't fix. It ticks the line in the same commit that does the work. Ticked lines are removed when the next edition is released (they live on in git history and `packs/changelog.md`).

## For you (the owner)

- [ ] **Turn on automatic releases** (once, ~10 min on a computer): rclone setup + GitHub secret `RCLONE_CONF`. Steps: [meta/release-setup.md](meta/release-setup.md). Until then a session uploads to Drive by hand when you ask. *(raised 2026-12-12)*
- [ ] **Test the release workflow:** GitHub → Releases → Draft a new release → tag `edition-2026-12-12.2` on commit `8aff8b5` → Publish. It should skip Drive (files already there) and create the GitHub Release. Cloud sessions can't create tags. *(2026-12-12)*
- [x] **CCDV-F official exam guide:** host allowed 2026-12-13; cert map written from guide v1.0.
- [ ] **CCDV-F Udemy lecture list:** paste it (section titles are enough) so notes map to lectures. *(PLAN §7)*
- [ ] **Your courses:** list finished and planned courses, for `maps/courses/`. *(PLAN §7)*
- [ ] **Depth rating for Domain 5** once you finish it: per note, light / ok / deep, so light ones get gap notes. *(PLAN Phase 3)*
- [ ] **Decide:** should each PDF also list the topics *not written yet* (greyed, "coming") in its Contents, so a volume shows the whole subject? Changes the book layout, so it needs your yes. *(2026-12-12)*
- [ ] **Decide:** keep or delete `_samples/book/subjects-test-edition.pdf` (old layout sample). *(Phase 1)*
- [ ] **Approve a STYLE.md edit:** §6 still says the green box is "Try it"; the notes now use "Think it through" (the builder shows it in that green box). OK to rename it in STYLE.md? *(2026-12-13)*
- [ ] **Open the three demo pages** (poloclub.github.io/transformer-explainer, tiktokenizer.vercel.app, bbycroft.net/llm) and tell me they work, or allow those hosts so a session can; the See it lines are marked ⚠ until then. *(2026-12-13)*
- [ ] Optional: try Obsidian on the iPad as well. *(PLAN §7)*

## For the next session (in this order)

**Main track:** write every topic of every subject (PLAN.md §6, "Main track"). The items below are side tasks fitted in between.

0. [ ] **Allow `cc.sj-cdn.net`?** The certifications page also links a CCDV-F guide "Updated Dec 7" there; ask the owner, then compare it with v1.0 in [maps/certs/ccdv-f.md](maps/certs/ccdv-f.md). *(2026-12-13)*
1. [x] **Tracker bookkeeping:** done inside the outlines ("Written" column). in `tracker/12-ai.md` fill "Covered by" for the planned rows the 10 D5 notes already cover (e.g. *Temperature and sampling* → Sampling note, *Context limits* → Tokens note); same check in `tracker/03-data.md`, `tracker/02-dsa.md`. *(found 2026-12-12)*
2. [x] **Full topic outline per subject** — done 2026-12-13: every `tracker/NN-*.md` has an "Outline (planned notes)" (286 notes, official source per row). Remaining ⚠ sources: helm.sh, semver.org, conventionalcommits.org, grpc.io, graphql.org, doc.rust-lang.org, top10.owasp.org, cc.sj-cdn.net; event-sourcing and estimation pages; securing AI workloads (PCSE 3.3); compute-choice page (GCP). Ask the owner before adding hosts. (see PLAN Phase 3b): today `tracker/*` "Planned notes" lists only the top-level items of the old checklists (~318 rows). Check each subject against its official syllabus / exam guide / docs index, add missing topics and sub-topics, and draw the chapter README mind map from it. *(2026-12-12)*
3. [ ] **PLAN Phase 3 review fixes** (done 2026-12-13: visual tools, README mind map and tour, no code; left: the "Still needed" re-read, then rebuild and release an edition) (visual tools for D5, AI README mind map + Visual tour, Fable title, "Think it through" rewrites so no note has code, "Still needed" items). Then release an edition.
4. [ ] **Verify links not opened yet:** the ByteByteGo guide pages in Caching and Database types (taken from ByteByteGo's own GitHub README; `bytebytego.com` is not an allowed host) and The Secret Lives of Data Raft page (marked ⚠). Ask before adding hosts. *(2026-12-12)*
5. [x] **CLAUDE.md "Handy commands"** updated to volumes and `release.mjs`. *(2026-12-12)*
6. [ ] Then the next unticked item in [PLAN.md §6](PLAN.md): D6 Prompt and context engineering, back-fill D1–D4, Phase 2 skills.
