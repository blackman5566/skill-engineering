[繁體中文](../glossary.md) · **English**

[Course home](../../README.en.md)

# One task, fifteen useful terms

Imagine you’ve asked an assistant to “commit only the new watchlist text.”

| Term | In plain English | In this task |
| --- | --- | --- |
| Skill | Instructions that tell an AI what to do and where to stop | Select the right changes, then either commit them or draft a message, depending on the request. |
| Test case | A task together with its starting conditions | The working tree contains new watchlist text. A separate settings change is already staged. |
| Expected outcome | What you should see afterward | The new commit contains the text change. The settings change stays staged. |
| Invariant | Something that must stay the same | Both the content of the settings change and its staged status. |
| Snapshot | A record of the state at a particular moment | The current commit, staged content, and working files before the task begins. |
| Grader | A person, program, or model that checks the answer | A script asks Git what actually went into the commit. |
| Evaluation harness | The tools that prepare the environment, run the task, collect evidence, and score the result | Set up a temporary repository, record the starting state, assign the task, and read back the result. In this course a person starts the live model run. |
| LLM as judge | A large language model that reviews an answer against stated criteria | Does the title identify a specific change? |
| Rubric | Written criteria for making each judgment | The message has supporting evidence, covers the main change, and distinguishes this commit from others. |
| Calibration | Comparing a human’s decisions with the judge’s | Both say to hold off. One wants a rewrite and the other needs more evidence. |
| Baseline | The original approach you compare a change against | The version without the extra instruction to copy the title verbatim. |
| Trial | One fresh attempt | Run case C once in a clean environment. |
| Holdout | A case set aside and kept unseen while you revise | Reserve a new example with conflicting instructions about which changes to include. |
| Regression | A task that used to pass starts failing | The assistant now commits the settings change too. |
| CI | Continuous integration, which can run checks automatically after each change | Check that the grader still catches an accidental whole-file commit. |

## Three places to look in Git

- **HEAD** points to the current commit. To see what just went into the history, inspect the new commit.
- **The index** is the staging area. It holds the content prepared for the next ordinary commit.
- **The working tree** contains the files you see when you open the project. Their contents can differ from both HEAD and the index.

By default, `git diff` shows differences between tracked working files and the index. Use `git diff --cached` to compare the index with HEAD, and check for untracked files separately. Go back to [Lesson 1](../../lessons/en/01-evals.md) and try describing what each of those three places contains in case D.
