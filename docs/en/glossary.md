[繁體中文](../glossary.md) · **English**

[Course home](../../README.en.md)

# A guide to the course terms, using one Git commit

You ask an agent to “commit only the new watchlist message.” In the same file, you also raised the display limit from 10 to 20. You’re still trying that out. You want it to stay on your computer, unstaged.

## Why does Git still show changes after a commit?

**A commit can include just part of a file.** Start with both edits unstaged. If the agent gets this right, your editor still shows the new message and a limit of 20. Check Git to see which change made it into the commit.

| Where to look | What it tells you | What you should see here |
| --- | --- | --- |
| Current commit (HEAD) | What did Git save in this version? | The new message and a limit of 10. |
| Staging area (index) | What content is ready for the next ordinary commit? | The same as HEAD. No changes are queued. |
| Working tree | What do you see in your editor? | The new message and a limit of 20. |

- `git show -1` shows what the latest commit changed. Here you should see only the wording change.
- `git diff --cached` compares the index with HEAD. Expect no output here.
- `git diff` compares the working tree with the index. Only the change from 10 to 20 should remain.

Use `git status --short` to spot new, untracked files too. Try the [Git exercise in Lesson 1](../../lessons/en/01-evals.md).

## Did the agent do the job?

| Term | In plain English | In the watchlist example |
| --- | --- | --- |
| Skill | Instructions an agent can reuse | Check which edits the user requested and commit just those. |
| Test case | The task and its starting conditions | Two edits in one file. Only the message should be committed. |
| Expected outcome | What you expect to see afterward | Only the wording changed in Git. The new limit is still unstaged. |
| Invariant | Something that must stay the same | Keep the limit of 20 on disk and out of the commit. |
| Snapshot | A record of a particular moment | Save the commit, index and working files before the agent acts so you can tell what changed. |
| Grader | A person, script or model that checks the result | A script checks all three places to see if the agent committed the limit too. |
| Evaluation harness | The tools that set up, run and score the test | Prepare a temporary Git project, add both edits, record the starting point and check the result. A person starts live model runs in this course. |

## Who decides if the title is good?

| Term | In plain English | In the watchlist example |
| --- | --- | --- |
| LLM as judge | Ask a model to review writing against your criteria | Ask whether “Watchlist — Update message” is ready to use. |
| Rubric | Written criteria for each decision | If the title must include the new message, send this one back. |
| Calibration | Decide independently, then compare your reasoning with the model’s | You want the new wording in the title. The judge accepts it in the body. Discuss that difference using the same title. |

## Did the new version improve?

| Term | In plain English | In the watchlist example |
| --- | --- | --- |
| Baseline | The original performance you compare against | Check whether the old version commits just the wording, then give the new version the same task. |
| Trial | One fresh attempt | Restore both unstaged edits and run the task once. |
| Holdout | A fresh case kept out of sight while you revise | Save a second two-edit example for after you finish changing the rules. |
| Regression | Something that used to work now fails | The new version commits the limit too. The old version left it alone. |
| CI | Continuous integration can run checks automatically after each change | Feed the grader a commit that includes the limit and check that it still catches the mistake. |
