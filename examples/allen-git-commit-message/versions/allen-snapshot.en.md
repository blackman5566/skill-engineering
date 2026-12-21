[Original Traditional Chinese snapshot](allen-snapshot.md) · [Back to the exercise](../README.en.md)

# Allen Git commit messages

This is an English reading copy of `allen-git-commit-message`. The original Chinese file is the one used for the recorded trials and its digest. This translation is not an installed skill.

Use the actual diff and project conventions to write a Traditional Chinese commit message. When invoked directly or asked to commit, check scope, make a local commit and report the hash, title and reason. Return text alone for a draft request.

## Decide whether to commit

- A standalone `$allen-git-commit-message` invocation, an instruction to use it on current changes or an explicit commit request calls for a local commit. If nothing is staged, review the scope and stage the relevant changes first. Proceed when scope is clear.
- “Just the message,” “give me a draft” or “don't commit yet” calls for a draft. A request to write or edit a message without directly invoking the skill also gets a draft. If the user cites a previous commit, inspect its message and diff.
- If the user mentions the skill while asking how to use it, editing its instructions or using it as an example, follow the actual request.

## Choose the scope

1. Check the current working tree with `git status --short`, `git diff --cached` and relevant `git diff` output. Read candidate untracked files before deciding if they belong.
2. Prioritize the requested paths, feature or scope. Otherwise use staged changes when available. If nothing is staged, include related changes confirmed by the current task and the diff. If there is nothing to commit, say so.
3. Check each path and diff before staging. Preserve unrelated changes, including hunks in the same file and out-of-scope staged changes. Use `git commit --only` with paths only when the entire working copy of every selected file belongs in this commit. Where only certain hunks belong, apply a focused patch with `git apply --cached`. Avoid interactive commands such as `git add -p`. If preserving unrelated staged work is impossible, stop, describe the conflict and ask the user to decide.
4. For mixed work, use the requested scope or conversation to identify the deliverable. If separate groups remain ambiguous, list them and ask the user to choose. In draft mode you may suggest messages by group.

## Follow project conventions

- First read explicit rules such as `AGENTS.md`, `CONTRIBUTING.md`, commitlint or a commit template. Otherwise inspect recent meaningful titles for consistent usage.
- With no clear convention, default to a one-line Traditional Chinese title in the form `功能範圍：具體改動`, meaning “area and concrete change.” Use a recognizable screen or module name. If the project follows Conventional Commits, follow its format, language and length constraints.
- Use concrete verbs such as add, fix, preserve or split. A clear title alone may be enough.
- When the rationale matters, add a blank line and explain the previous behavior, target problem and relevant constraints or compatibility choices. Mention test results, issue numbers and breaking changes only when supported.
- Check every claim against the diff or known requirements. Replace generic phrases like “update code” with distinguishing details.

## Execute and report

- Review the pending diff and paths once more. Use `git commit` and, for multiline messages, consider `git commit -F <temporary-message-file>`.
- Read back the short hash, message and file list from Git and inspect the working tree. Report the hash, actual title and reason. On failure, check Git status and explain the concrete cause and staged scope.
- Put a paste-ready draft in a fenced block. Keep explanations outside it. Leave the index and working files unchanged.
- This flow ends at a local commit. Pushing, amending or rewriting history each requires an explicit user request.

## Original examples with English explanations

```text
個股頁：加入五檔壓力流動畫
```

Add an animation showing pressure across five order-book levels on the stock detail page.

```text
個股頁：加入報價子母畫面

讓使用者切到其他 App 時，仍能查看股名、現價、漲跌幅與更新時間。
背景報價中斷時可能停在最後一筆，因此保留更新時間供辨識。
```

Add a picture-in-picture quote view. Users can see the name, current price, percentage change and update time while using another app. If the background feed stalls, the timestamp helps them recognize a stale quote.
