# To-do

Everything still open, in one place, so nothing said in a chat gets lost.
**Every Claude session reads this first** (CLAUDE.md rule 0). When you say "continue", the session lists **For you** in a few lines, then works through **For the next session** in order.
A session adds a line here whenever it asks you to do something, leaves something unfinished, or spots a problem it doesn't fix. It ticks the line in the same commit that does the work. Ticked lines are removed when the next edition is released (they live on in git history and `packs/changelog.md`).

## For you (the owner)

- [ ] **Turn on automatic releases** (once, ~10 min on a computer): rclone setup + GitHub secret `RCLONE_CONF`. Steps: [meta/release-setup.md](meta/release-setup.md). Until then a session uploads to Drive by hand when you ask. *(raised 2026-12-12)*
- [ ] **Test the release workflow:** GitHub → Releases → Draft a new release → tag `edition-2026-12-12.2` on commit `8aff8b5` → Publish. It should skip Drive (files already there) and create the GitHub Release. Cloud sessions can't create tags. *(2026-12-12)*
- [ ] **CCDV-F official exam guide:** allow the host `anthropic-partners.skilljar.com` for the Subjects environment, or paste the guide into a chat. This blocks the CCDV-F cert map and the v1.0 vs v1.1 question. *(2026-12-12)*
- [ ] **CCDV-F Udemy lecture list:** paste it (section titles are enough) so notes map to lectures. *(PLAN §7)*
- [ ] **Your courses:** list finished and planned courses, for `maps/courses/`. *(PLAN §7)*
- [ ] **Depth rating for Domain 5** once you finish it: per note, light / ok / deep, so light ones get gap notes. *(PLAN Phase 3)*
- [ ] **Decide:** should each PDF also list the topics *not written yet* (greyed, "coming") in its Contents, so a volume shows the whole subject? Changes the book layout, so it needs your yes. *(2026-12-12)*
- [ ] **Decide:** keep or delete `_samples/book/subjects-test-edition.pdf` (old layout sample). *(Phase 1)*
- [ ] Optional: try Obsidian on the iPad as well. *(PLAN §7)*

## For the next session (in this order)

1. [ ] **Tracker bookkeeping:** in `tracker/12-ai.md` fill "Covered by" for the planned rows the 10 D5 notes already cover (e.g. *Temperature and sampling* → Sampling note, *Context limits* → Tokens note); same check in `tracker/03-data.md`, `tracker/02-dsa.md`. *(found 2026-12-12)*
2. [ ] **Full topic outline per subject** (see PLAN Phase 3b): today `tracker/*` "Planned notes" lists only the top-level items of the old checklists (~318 rows). Check each subject against its official syllabus / exam guide / docs index, add missing topics and sub-topics, and draw the chapter README mind map from it. *(2026-12-12)*
3. [ ] **PLAN Phase 3 review fixes** (visual tools for D5, AI README mind map + Visual tour, Fable title, "Think it through" rewrites so no note has code, "Still needed" items). Then release an edition.
4. [ ] **Verify links not opened yet:** the ByteByteGo guide pages in Caching and Database types (taken from ByteByteGo's own GitHub README; `bytebytego.com` is not an allowed host) and The Secret Lives of Data Raft page (marked ⚠). Ask before adding hosts. *(2026-12-12)*
5. [x] **CLAUDE.md "Handy commands"** updated to volumes and `release.mjs`. *(2026-12-12)*
6. [ ] Then the next unticked item in [PLAN.md §6](PLAN.md): D6 Prompt and context engineering, back-fill D1–D4, Phase 2 skills.
