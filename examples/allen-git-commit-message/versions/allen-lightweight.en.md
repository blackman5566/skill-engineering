[Traditional Chinese instructions](allen-lightweight.md) · [Back to the exercise](../README.en.md)

# Allen Git commit messages · Lightweight

This reading copy describes the Traditional Chinese skill. Invoking `$allen-git-commit-message` directly creates one **local** commit for the current work. Combine multiple features unless the user asks to split them. With clear scope, proceed without asking about format, level or confirmation.

## Check the scope

- Inspect `git status --short`, `git diff --cached`, `git diff` and any new files that might belong. Follow the user’s explicit scope. Otherwise use the changes you can link to this conversation. A staged edit from another task stays staged. An explicit “everything” includes the changes at that moment, including new non-ignored files. Use the latest working copy for overlapping edits in that case.
- Draft requests get copyable text without changing Git. Discussing, reviewing or editing the skill never triggers a commit. Report a clean tree and skip empty commits.
- Protect unrelated staged and unstaged changes, including other edits to the same file. If scope is unclear, overlapping edits can’t be isolated, the intended change has shifted or a real secret might be present, stop the entire commit and identify the affected files. Never echo a suspected secret. Confirmed placeholders are fine.

## Write the message

```text
自選股與個股頁：調整空畫面提示與圖片載入方式

1. WatchlistViewController.swift
   將空畫面提示從「尚無股票」改為「尚未加入自選股」。
2. StockDetailViewController.swift
   將圖片解碼移到背景執行。
```

Write one summary line in Traditional Chinese, including any required project prefix. Leave a blank line. Number files from 1, even for a single file. Use paths to distinguish files with the same name. Group related edits to each file. Describe the specific change without repeating the title or listing every line. Omit unmeasured effects and proceed with the commit.

## Report the actual result

Check the intended diff and isolate unrelated staged work before running `git commit`. Leave source code and hooks alone. Never push or rewrite history on your own. On failure, stop, explain what happened and undo only your own staging if safe.

Read back the short hash and exact message with `git show -1 --format='%h%n%B' --name-status`. Verify the file list and check `git status --short` for anything left. Preserve and report extra edits made by hooks. Report a mismatch instead of attempting another commit.
