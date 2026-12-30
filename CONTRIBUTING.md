# Working together on Welcome Suite

Use [main](https://github.com/G-Boot/Welcome-Suite/tree/main) for the agreed version of Welcome Scenes and its client integration. Use [development](https://github.com/G-Boot/Welcome-Suite/tree/development) for work in progress.

For Welcome Scenes, edit `src/creator/` and build with `node build.cjs creator`. The public name changed from Welcome Templates. Keep the existing build target and stored scene IDs. Treat client integration and legacy Designer changes as separate work.

## Start a change

1. Check `git status` and save any unfinished work before switching branches. Fetch the latest changes with `git fetch origin`.
2. Create a short branch from the current shared work, for example `git switch -c fix/import-spacing origin/development`. If you work in a fork, use the remote for the original repository as the starting point.
3. Edit the editor sources in `src/`, the standalone JavaFX bridge in `fx/` or the Filetopia client integration in `client/`. Read [the client notes](client/README.md) first when changing the exchange format, exported HTML, storage or bridge calls.
4. Run the relevant checks below. Use fictional rooms, disposable profiles and sample data. Keep personal projects, credentials and local paths out of changes and logs.

## Check and submit

Run these commands from a Git checkout. Node.js 24, GNU patch and a POSIX shell cover the editor tests. The browser test uses Google Chrome or Chromium. Set `CHROME_BIN` to the executable if `google-chrome` is unavailable.

```sh
node build.cjs
node --test tests/*.test.cjs
node --test tests/client-browser.cjs
```

For changes to the JavaFX bridge or launchers, also run `sh fx/build.sh` with JDK 17 and include the rebuilt JAR and launchers. Rebuilding a JAR can change its timestamps. Avoid committing unrelated rebuilds.

Stage only the intended files, including both rebuilt HTML pages when shared code changes. Then refresh the checksums. The generator reads the working copies of all tracked files, so review unstaged edits too.

```sh
node tools/checksums.cjs --write
git add SHA256SUMS
node tools/checksums.cjs
git diff --cached --stat
git diff --cached --check
```

Check your Git author name and email before committing. Push the branch and open a pull request targeting **development**. Describe the change, how to reproduce it, the checks run and any remaining gaps. Ask the other maintainer to review changes that affect both editors and the client. If work overlaps, fetch again, reconcile the source changes, rebuild and regenerate the manifest.

## Promote a tested version

Open a pull request from **development** to **main** when the maintainers agree the changes are ready. Review the combined diff and wait for [Suite checks](https://github.com/G-Boot/Welcome-Suite/actions/workflows/checks.yml) to pass before merging. Merge the updated main branch back into development if it has commits missing there. Avoid force-pushing shared branches.

GitHub Actions checks pushes to branches and pull requests into either shared branch. It verifies the manifest, rebuilds both pages, checks for stale HTML, runs the editor tests and exercises the client host in Chrome. It also compares the standalone JavaFX classes and launchers with a clean JDK 17 build using `sh tools/check-fx.sh`.

The browser smoke test imports a sample and applies the result only to an in-memory room. For visual changes, inspect the same pages in browsers and JavaFX WebView. For integration changes, also test the real client using its own harness. Report missing checks explicitly. See the [acceptance checklist](AGENTS.md#acceptance-checks).
