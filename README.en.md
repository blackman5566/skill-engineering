[![Skill Engineering · AI says it’s done. How do you know? Open the interactive course](docs/readme/cover-en.svg)](https://blackman5566.github.io/skill-engineering/#en/home)

**[Start with a draft commit message →](https://blackman5566.github.io/skill-engineering/#en/lightweight)** · [繁中課程](https://blackman5566.github.io/skill-engineering/#zh/home) · [中文說明](README.md)

A **skill** is a set of instructions AI can reuse the next time you need the same job done.

- **[Build a skill from scratch](https://blackman5566.github.io/skill-engineering/#en/coach)** — Describe a recurring task and let Skill Coach help you write a first draft.
- **[Review an existing skill in read-only mode](https://blackman5566.github.io/skill-engineering/#en/review)** — Find out where following your instructions could lead to a wrong result.

## How far should AI take this task?

Think about what could go wrong and who it would affect. **Pick one exercise. You can stop when it’s done.**

- **[Lightweight · Draft a message](https://blackman5566.github.io/skill-engineering/#en/lightweight)** — Try one example in chat. Check the draft against your notes and fix any wording you dislike. You can leave Git closed.
- **[Engineering · Commit only the changes you chose](https://blackman5566.github.io/skill-engineering/#en/engineering)** — It’s easy to miss an extra edit in the same file. Keep three cases you can rerun whenever you change the rules.
- **[High-risk · Rehearse a release](https://blackman5566.github.io/skill-engineering/#en/high-risk)** — A release affects real users. Use fictional data only to decide who approves, when to stop and what to record. Nothing goes live.

## Try it with your own task

### Build a skill from scratch

Adapt this request to a task you often give AI.

```text
$skill-coach-en Lightweight. Help me write a skill that drafts Git commit messages.
Write a one-line title, then a numbered list with one item per feature, even if
it spans three files. Return text only. Don’t edit files or commit anything.
```

[Use the coach](docs/en/coach.md) · [Read its instructions](skills/skill-coach-en/SKILL.md) · [See three trial conversations](evals/skill-coach/field-notes.en.md)

<details>
<summary>Why I now ask for one item per feature</summary>

One small change to the watchlist message touched three files, including a test and a snapshot. I wanted to see the change once in the summary. The [Git skill redesign](examples/allen-git-commit-message/README.en.md) keeps the earlier file-by-file example and the original experiment records for comparison.

A draft is enough for this exercise. [The day I expected a real commit](lessons/en/00-start-here.md), the same reply left the job unfinished.

</details>

### Review an existing skill in read-only mode

Attach your `SKILL.md` and paste this request. See the [three review levels and a worked example](docs/en/review.md).

```text
$skill-coach-en Engineering. Do a read-only review of the attached skill.
Don’t run its instructions, write files or make commits.
List up to 3 issues that could cause wrong results. Quote the original text
and give one example of what would go wrong for each issue.
If you find none, say so. Don’t pad the list.
```

## When you need to repeat a test

Use the seven lessons and two workshops as a reference. Go straight to the question you have. The labs run in your browser without an API key.

[Lesson 1](https://blackman5566.github.io/skill-engineering/#en/01) · [Course map](https://blackman5566.github.io/skill-engineering/#en/lessons) · [Interactive notebook](https://blackman5566.github.io/skill-engineering/labs/notebook/en/)

<details>
<summary><strong>Seven lessons</strong> · Check a result, compare versions or track down a mistake</summary>

| Reading | Online lab |
| --- | :---: |
| **[01 · Code graders](lessons/en/01-evals.md)**<br>How can you prove what got committed? | [![01 · Code graders](docs/readme/01.svg)<br>Replay a commit](https://blackman5566.github.io/skill-engineering/labs/01-evals/en/index.html) |
| **[02 · AI judges](lessons/en/02-llm-as-judge.md)**<br>Which claims can the diff support? | [![02 · AI judges](docs/readme/02.svg)<br>Review 12 titles](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/en/index.html) |
| **[03 · Calibration](lessons/en/03-calibration.md)**<br>Should the author rewrite or gather evidence? | [![03 · Calibration](docs/readme/03.svg)<br>Judge 6 cases](https://blackman5566.github.io/skill-engineering/labs/03-calibration/en/index.html) |
| **[04 · Baselines](lessons/en/04-baseline.md)**<br>Does the extra rule help on the same cases? | [![04 · Baselines](docs/readme/04.svg)<br>Predict the result](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#baseline) |
| **[05 · Reliability](lessons/en/05-reliability.md)**<br>What does the average hide? | [![05 · Reliability](docs/readme/05.svg)<br>Try 3 metrics](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#reliability) |
| **[06 · Error analysis](lessons/en/06-error-analysis.md)**<br>Where did the first mistake happen? | [![06 · Error analysis](docs/readme/06.svg)<br>Trace a failure](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#diagnosis) |
| **[07 · Continuous evaluation](lessons/en/07-continuous-evaluation.md)**<br>Would the next model repeat that mistake? | [![07 · Continuous evaluation](docs/readme/07.svg)<br>Test a release](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#release) |

</details>

<details>
<summary><strong>Two workshops</strong> · Spot a gap in your rules or decide which skill should act</summary>

| Reading | Workshop |
| --- | :---: |
| **[Extra 1 · Check the rules](lessons/en/08-skill-consistency.md)**<br>Which check would catch the wrong commit? | [![Extra 1 · Check the rules](docs/readme/08.svg)<br>Test a checklist](https://blackman5566.github.io/skill-engineering/#en/08) |
| **[Extra 2 · Choose a skill](lessons/en/09-skill-collaboration.md)**<br>One design, two skills. Which one should act? | [![Extra 2 · Choose a skill](docs/readme/09.svg)<br>Change the request](https://blackman5566.github.io/skill-engineering/#en/09) |

</details>

<details>
<summary><strong>Git example</strong> · Why does the file still show changes after a commit?</summary>

I asked the agent to commit the new watchlist message, tests and snapshot. I was still trying out a higher display limit in the same file. After the commit, `git status --short` showed this line.

```text
 M Watchlist.swift
```

Either edit could be the one left behind. To find out which, I compared the starting state with three things.

| Check | What I found in Case D |
| --- | --- |
| `git show HEAD` | Commit `80e9f16` includes the message, tests and snapshot. |
| `git diff` | The limit change from 10 to 20 is still in the working tree. |
| `git diff --cached` | Nothing else is staged. |

**This commit passed.** The change I wanted to keep working on was still there.

[Inspect the record for Case D](evals/git-commit/extra-run.json) · [Read the grader](evals/git-commit/lab.py)

</details>

## Run it locally

<details>
<summary><strong>Run the graders</strong> with Python and Git</summary>

Use Python 3.9+ and Git 2.29+ on macOS or Linux. Run these in the project root. None of them calls a model. The English interface keeps the original prompts, hashes and evidence intact.

```sh
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
python3 en.py evals/receipt/experiment.py report
```

- `demo` tests 14 scripted outcomes in temporary Git repositories. The grader should catch the deliberately bad commits.
- `replay` checks the first three saved cases. Case A has the right Git state, but the reply changed a pair of quotation marks.
- `report` scores 18 reports across six chats. Both versions scored 9/9. This sample showed no improvement from the extra rule.

To try your own agent, start with [the isolated Git exercise](lessons/en/01-evals.md) or [the reporting experiment](evals/receipt/README.en.md). Check the costs and data permissions of any external model you choose.

</details>

<details>
<summary><strong>Study offline</strong> with just a browser</summary>

Extract the whole project and open `index.en.html`. Keep the folder structure intact. Switch languages in the top right.

You can also read the exercises as Markdown. [Lightweight](docs/en/lightweight.md) · [Engineering](docs/en/engineering.md) · [High-risk](docs/en/high-risk.md)

[Maintain and publish the website](docs/en/website.md)

</details>

---

[Glossary](docs/en/glossary.md) · [Methods and sources](docs/en/sources.md) · [Git skill redesign](examples/allen-git-commit-message/README.en.md) · [Add a case](CONTRIBUTING.en.md) · [Changes](CHANGELOG.en.md)

Based on Allen’s development notes. The original Git skill is preserved as a teaching snapshot. The author has not selected a distribution license. External projects retain their own terms.
