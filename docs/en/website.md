[繁體中文](../website.md) · **English**

[Repository home](../../README.en.md) · [English website](https://blackman5566.github.io/skill-engineering/#en/home) · [Traditional Chinese website](https://blackman5566.github.io/skill-engineering/#zh/home)

# Put the bilingual course on GitHub

Uploading a repository and publishing a website are separate decisions. You can use a private repository, review both languages locally and decide later whether to make the website public.

## Read locally

Extract the whole folder. Open `index.html` and select **EN** in the upper right. Lessons and labs work offline. Switch language during Lesson 5 and you stay on Lesson 5. If you are typing a lab answer, copy anything you want to keep before switching pages. Temporary inputs may reset.

Start with [a draft](../../index.html#en/lightweight), [a commit check](../../index.html#en/engineering) or [a simulated release](../../index.html#en/high-risk). Follow the coach link at the end to carry that choice into your own task.

Choose [Build a skill](../../index.html#en/coach) or [Review an existing skill](../../index.html#en/review) on the home page. Pick a level and copy the prompt. Switching modes or languages keeps your level until you refresh. The site provides text only. It never reads your skill or runs Git commands.

Find the optional workshops below the seven core lessons. Try different checks in [Check the rules](../../index.html#en/08) and change the request in [Choose a skill](../../index.html#en/09). Both activities run in the article, offline, without a model key. They do not count toward the seven core lessons.

## Upload a local copy for the first time

1. [Create an empty repository](https://github.com/new?name=skill-engineering&visibility=private). Confirm its owner and visibility. Leave the README, .gitignore and license options empty. [GitHub import instructions](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
2. Copy the HTTPS URL or your configured SSH URL from Quick setup. These commands assume a local folder without Git history and an empty remote. In your terminal, open the directory containing `index.html`, `lessons` and `labs`. Replace the quoted placeholder with your new repository URL.

```sh
git init -b main
git remote add origin "PASTE_YOUR_REPOSITORY_URL"
git remote -v
git status --short
```

3. In Sourcetree, use **Add Working Copy** for this directory. Check what you intend to share. Include `.github`, `.gitattributes`, `.gitignore`, `.nojekyll` and `web/pages.js`. Keep credentials and personal practice records out. Commit, then select **Push**, `origin` and `main`. [Add a working copy](https://support.atlassian.com/sourcetree/kb/add-an-existing-repository-into-sourcetree/) · [Commit and push](https://support.atlassian.com/sourcetree/kb/commit-push-and-pull-a-repository-on-sourcetree/)
4. If you prefer the terminal, the following replaces step 3. Confirm the directory contains only the files you want to upload. Review the staged summary before committing and pushing. Sign in if required. If the remote already has content, inspect it before proceeding and avoid a force push.

```sh
git add -- .
git diff --cached --stat
git commit -m "Add seven bilingual lessons on AI skills and the interactive labs"
git push -u origin main
```

Refresh the repository. Its root should show `README.md`, `README.en.md` and `index.html`. If all you see is a ZIP or another nested folder, check where you initialized Git.

## Optional website publishing

As [GitHub Pages documents](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), a site can be public even when the repository is private. GitHub Free requires public repositories for Pages. Review all files before publishing from the root, including example records.

When ready, go to **Settings → Pages → Deploy from a branch**. Choose `main` and `/(root)` and save. The static content is already built. Append `#en/home` or `#zh/home` to the Pages URL to share a particular language. Use `#en/05` for the fifth English lesson.

## Maintain the website

Only maintainers rebuilding the content after a Markdown edit need Node.js 22 and Marked 17.0.5. The initial install requires an internet connection. Review outside contributions before compiling. The renderer expects trusted Markdown and HTML.

```sh
npm install --no-save --package-lock=false --ignore-scripts marked@17.0.5
node scripts/build-site.cjs
node scripts/build-site.cjs --check
python3 -m unittest discover -s tests -v
```

Commit both Markdown and `web/pages.js`. When a lab changes, check each language separately. The [reporting experiment](../../evals/receipt/README.en.md) generates `labs/bench/record.js` separately.

### Does an update preserve progress?

When editing any of the nine lessons, follow the title with two short paragraphs. Introduce the situation, then explain the main idea. Put the walkthrough in the first `<details>` element. The site inserts the challenge just above it.

The optional [interaction test](../../tests/workshops.cjs) simulates a reader who finished Lesson 3. It checks the three paths, the handoff to the coach, the nine expandable lessons, all four switch combinations and all four login requests, switches languages and resets each workshop. The counter must still read 1 / 7. It uses in-memory storage and leaves your browser data alone.

```sh
npm install --no-save --package-lock=false --ignore-scripts marked@17.0.5 jsdom@26.1.0
node tests/workshops.cjs
```

This test checks content and behavior. Check the layout separately at desktop and mobile widths.
