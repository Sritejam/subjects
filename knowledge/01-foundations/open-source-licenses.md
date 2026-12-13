# Open-source licenses: what they allow and how to get one

*Code you publish is "all rights reserved" until you attach a license; the choice that matters is permissive (reuse freely) versus copyleft (share changes back).*

**Before this:** [Pull requests and code review](github-pull-requests.md)

<details><summary>⊕ Prereq: copyright is automatic</summary>

- **Making a work gives you exclusive copyright by default.** That includes code. Nobody else may copy, distribute or modify it without risking take-downs or lawsuits, unless a license says otherwise.<sup>3</sup>
- **A public GitHub repo is not a free-for-all.** By GitHub's terms others may view and fork it, but that is not enough for reuse, modification and sharing.<sup>3,5</sup>
</details>

```mermaid
flowchart TD
    Q1{Want others to<br/>reuse your code?} -->|No| N[No license<br/>all rights reserved]
    Q1 -->|Yes, no strings| P[Permissive<br/>MIT, BSD, Apache-2.0]
    Q1 -->|Yes, but changes<br/>must stay open| C[Copyleft<br/>GPL, AGPL, LGPL, MPL]
    Q1 -->|Give up all rights| D[Public domain<br/>Unlicense, CC0]
    P --> A[Apache-2.0 adds<br/>a patent grant]
    C --> S[Strength:<br/>file, library, whole work, network]
```

- **No license means no permission.** You are under no obligation to choose one, but then others may not legally use, change or share your code. If you want reuse, you must add a license.<sup>3,5</sup>
- **A license is three lists.** Each license states what you *may* do (commercial use, modify, distribute, private use, patent use), what you *must* do (conditions) and what is *not* promised (limitations). choosealicense shows these for every license.<sup>2</sup>
- **Permissive licenses ask almost nothing.** MIT is the short one: keep the copyright and license notice, and there is no warranty or liability. Apache-2.0 is the same idea plus two extras: you must state changes you made, and contributors grant a patent license. Reused code may be shipped under different terms and without source.<sup>2</sup>
- **Apache-2.0 in practice.** Anyone may reproduce, modify, sublicense and distribute the work, in source or compiled form, free of charge and forever. When you pass it on, you give recipients a copy of the license, mark files you changed, keep existing notices, and carry over the contents of a NOTICE file if the work has one. You may add your own terms to your modifications.<sup>1</sup>
- **Apache-2.0 patent grant has a kill switch.** Each contributor grants a patent license for the patents their contribution infringes. If you sue anyone claiming the work infringes a patent, your patent licenses end on the day you file.<sup>1</sup>
- **Copyleft requires sharing back.** GPL-3.0 (strong): when you distribute the work or changes, including larger works that use it, you must release the complete source under the same license. AGPL-3.0 (strongest) adds the same duty for people who use it over a network. LGPL-3.0 and MPL-2.0 are weaker: MPL applies per file, LGPL lets other programs use the library through its interfaces under other terms.<sup>2</sup>
- **Public-domain options give up everything.** The Unlicense and CC0 have no conditions at all. CC0 also says it grants no patent or trademark rights. Creative Commons Attribution (CC BY) is for media and teaching material, and is not recommended for software.<sup>2</sup>
- **Trademarks and warranty are never included.** Apache-2.0 says outright that it grants no right to the licensor's names or logos, that the work is provided "AS IS", and that contributors are not liable for damages.<sup>1</sup>

**How to get a license for your own repo**
- **Pick one, using the chooser.** The site's advice: most projects are well served by the license similar projects use, by MIT (most popular permissive), or by GPL-3.0 (most popular copyleft).<sup>4</sup>
- **Put the text in a file called LICENSE** in the root of the repo (LICENSE.txt or LICENSE.md also work; GPL tradition names it COPYING). For MIT and BSD, replace the year and owner name placeholders with yours.<sup>2,5</sup>
- **On GitHub:** Add file → Create new file → type `LICENSE` → "Choose a license template" → pick → Review and submit → commit. On a default branch, commit to a new branch and open a pull request.<sup>6</sup>
- **GitHub then shows the license** at the top of the repo page, and you can search by it, for example with the license qualifier and the keyword for Apache 2.0 or MIT.<sup>5,6</sup>
- **A README mention is not enough on its own.** Some projects state their license only in the README; GitHub's own advice is to include the license file.<sup>5</sup>

**How to use someone else's code**
- **Read its license before you copy.** Check which list the license puts your use on: do you need to keep notices, state changes, or release your source?<sup>2</sup>
- **Found code with no license?** You have no permission. Your options: ask the maintainers to add one (opening an issue is the normal route), use something else, or negotiate a private license.<sup>3</sup>

**Traps and failure modes**
- **Assuming "public on GitHub" means "free to use".** It only means others can view and fork it. No license file, no reuse rights.<sup>3,5</sup>
- **Mixing GPL code into a closed product.** Distributing the combined work triggers the copyleft duty to release source under the same license. Check before bundling.<sup>2</sup>
- **Forgetting AGPL on services.** Running modified AGPL code as a hosted service still obliges you to offer users the source.<sup>2</sup>
- **License not detected.** If GitHub does not show your license, the file may contain several licenses or other complexity. Simplify the LICENSE file and describe the extras in the README.<sup>5</sup>
- **Asking a chooser for legal advice.** Both GitHub and choosealicense say they are not lawyers and give a starting point only. Consult a professional for real decisions.<sup>4,5</sup>
- ⚠ **Compatibility between licenses** (for example whether Apache-2.0 code can sit inside a GPL project) is not yet sourced and is not stated here.

<details><summary>⊕ Edge case: what "derivative work" means in Apache-2.0</summary>

- **Linking is not deriving.** The license says derivative works do not include works that stay separable from, or merely link to the interfaces of, the licensed work.<sup>1</sup>
- **Contributions come in under the same license.** Unless you say otherwise, anything you deliberately send to the licensor for inclusion is licensed under Apache-2.0 with no extra terms, unless you have a separate agreement with them.<sup>1</sup>
- **The NOTICE file is informational.** Its contents do not change the license, and you may add your own attribution notices next to it.<sup>1</sup>
</details>

<details><summary>⊕ Optimisation: file headers</summary>

- **Add the short notice to each source file.** The Apache Software Foundation recommends this on top of the LICENSE file. The notice is in the appendix at the end of the license text: copyright year and owner, a statement that it is Apache-2.0, and where to read the full text.<sup>1,2</sup>
- **GPL, MPL and CC0 have the same advice.** Their foundations suggest a boilerplate notice in each file; the text sits in the license itself or on the foundation's site.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [choosealicense.com: Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) — see the permissions, conditions and limitations boxes, then open the MIT and GPL-3.0 pages next to it and compare · free · ~10 min · ⚠ site not opened (blocked here; read from its GitHub source)
- 📘 [choosealicense.com: Appendix](https://choosealicense.com/appendix/) — one table with every license and its rules; ticks across the row show how strict it is · free · ~5 min · ⚠ site not opened
- 📘 [GitHub Docs: Adding a license to a repository](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository) — the click-by-click steps · free · ~5 min

**Think it through** — you build an internal tool for your team's AI agents. A colleague wants to bundle it into a paid product, and a cloud vendor wants to run a modified copy as a hosted service without sharing their changes. Which license lets both happen, which one blocks the second, and what happens if you publish it with no license at all?

**Quiz**

<details><summary>Q1 — A public GitHub repo has no LICENSE file. May you reuse its code in your project?</summary>

No. By default the author keeps all rights; GitHub's terms only let others view and fork it. Ask the maintainer to add a license, use something else, or negotiate one.<sup>3,5</sup>
</details>

<details><summary>Q2 — What is the difference between a permissive and a copyleft license?</summary>

Permissive (MIT, Apache-2.0, BSD) only asks you to keep notices, and your reuse may be under other terms and closed. Copyleft (GPL, AGPL, LGPL, MPL) requires changes or larger works to be released under the same license, with different strengths.<sup>2</sup>
</details>

<details><summary>Q3 — What does Apache-2.0 give you that MIT does not?</summary>

An explicit patent license from each contributor (ended if you sue over patents) and a duty to mark files you changed. MIT has neither.<sup>1,2</sup>
</details>

<details><summary>Q4 — List the steps to add a license on GitHub.</summary>

Create a new file named LICENSE in the repo root, click "Choose a license template", select one, review and submit, then commit (to a new branch and pull request if committing to the default branch).<sup>6</sup>
</details>

<details><summary>Q5 — What does the "Think it through" scenario conclude?</summary>

A permissive license (MIT or Apache-2.0) allows both. AGPL blocks the hosted service without sharing changes; the vendor would have to offer source to users. With no license, neither may legally use it.<sup>2,3</sup>
</details>

**Sources** · checked 2026-12-13
1. Apache Software Foundation — [Apache License, Version 2.0](https://github.com/holtskinner/teach-me-gemini/blob/main/LICENSE) (full text, as used in the linked repo) · official
2. GitHub — [choosealicense.com licence pages and rules](https://choosealicense.com/licenses/) (read from its source repo) · vendor
3. GitHub — [choosealicense.com: No License](https://choosealicense.com/no-permission/) · vendor
4. GitHub — [choosealicense.com: About](https://choosealicense.com/about/) · vendor
5. GitHub Docs — [Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) · official
6. GitHub Docs — [Adding a license to a repository](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository) · official

---
← [Pull requests and code review](github-pull-requests.md)
