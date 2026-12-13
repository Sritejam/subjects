# Release setup (once)

The workflow [.github/workflows/release.yml](../.github/workflows/release.yml) runs when a tag `edition-YYYY-MM-DD` is created. It builds that edition's volumes, puts them in the Google Drive folder **Subjects** as `<Volume>.pdf` (the file it replaces moves to `Subjects/Archive/<Volume>/<Volume> – <edition>.pdf`) and attaches them to a GitHub Release.

To reach your Drive, GitHub needs one secret, made with [rclone](https://rclone.org) on your own computer (it opens a Google sign-in in your browser, so it can't be done from a cloud session).

## 1. Make the rclone config (computer, ~5 min)
1. Install rclone: https://rclone.org/install/ (macOS: `brew install rclone`).
2. Run `rclone config` and answer:
   - `n` (new remote), name: **`gdrive`**
   - storage: **`drive`** (Google Drive)
   - client_id / client_secret: **create your own** (Google Cloud Console → APIs & Services → Credentials → OAuth client ID, Desktop app, with the Drive API enabled) and paste them. rclone's shared default client is rate-limited and fails on larger uploads. *(learned 2026-12-13)*
   - scope: **`1`** (full access; needed to move old editions into Archive)
   - service_account_file: leave empty
   - edit advanced config: **`y`**, then press Enter for everything except **`root_folder_id`**: paste the id of the Subjects folder, `1aM8JtEJ8VIfZ9CmgmSBCXLz5EIuS7Mdo` (the part after `/folders/` in its Drive URL)
   - use auto config / web browser: **`y`** → sign in with your Google account → allow
   - shared drive: **`n`**, then **`y`** to keep the remote, **`q`** to quit
3. Check: `rclone lsf gdrive:` lists the PDFs and `Archive/`.
4. Print the config: `cat "$(rclone config file | tail -1)"`

## 2. Add it to GitHub (browser or GitHub mobile)
Repo **Settings → Secrets and variables → Actions → New repository secret**: name **`RCLONE_CONF`**, value = the whole config text from step 1.4 (it contains your Drive token: never paste it anywhere else).

## 3. Release
After a session has run `release.mjs` and pushed (PLAN.md workflow 4c), create the tag on that commit:
- **github.com → Releases → Draft a new release → Choose a tag → type `edition-YYYY-MM-DD` → Create new tag on `main` → Publish.** If you target a specific commit, give its **full 40-character SHA**; the short one is not accepted. *(learned 2026-12-13)* The workflow builds, uploads to Drive and attaches the PDFs to that release.
- Or from a computer: `git tag edition-YYYY-MM-DD <commit> && git push origin edition-YYYY-MM-DD`.
- To re-run: **Actions → Release edition → Run workflow** with the tag.

If the secret is missing, the workflow still builds and attaches the PDFs to the GitHub Release, and skips Drive with a warning.
