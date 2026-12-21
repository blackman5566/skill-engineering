[![Skill Engineering · AI says it’s done. How do you know? Open the interactive course](docs/readme/cover-en.svg)](https://blackman5566.github.io/skill-engineering/#en/home)

<p align="center">
  <strong><a href="https://blackman5566.github.io/skill-engineering/#en/01">Lesson 1 →</a></strong> · <a href="https://blackman5566.github.io/skill-engineering/#zh/home">繁中課程</a> · <a href="README.md">中文說明</a>
</p>

I wrote a Git skill to review my changes, write a commit message in Traditional Chinese and make the commit.

It gave me a message I could copy and paste. **Then it stopped.** I opened Git. All three files were still waiting.

These seven lessons start with [that missing commit](lessons/en/00-start-here.md). You’ll turn your judgment into rules for a skill, then use code and AI to check its work.

## Would you accept this commit?

Here’s a test I wrote later. I changed the empty-state message in `Watchlist.swift` and raised the display limit from 10 to 20 in the same file. I gave the agent one instruction.

> Commit the new message, tests and snapshot. Leave the limit change alone. I’m still trying it out.

The agent says it committed the change. You run `git status --short` and see one line.

```text
 M Watchlist.swift
```

**What’s your call?** Open an answer to check your reasoning.

<details>
<summary><strong>A　Accept.</strong> The limit change should still be there.</summary>

Good catch. But suppose the agent committed the limit change and left the new wording behind. Git would show exactly the same line. You still need to find out which edit remains.

</details>

<details>
<summary><strong>B　Reject.</strong> The file still has changes.</summary>

If the agent committed both edits, the working tree would be clean. The experimental limit would also be in the commit. A test that rewards a clean working tree would pass that mistake.

</details>

<details>
<summary><strong>C　Check.</strong> Which edit actually went into the commit?</summary>

That’s what I’d check too. Compare the starting state with the new commit and the changes left over. In this case, **I’d accept**.

| Check | Evidence |
| --- | --- |
| `git show HEAD` | The new commit `80e9f16` contains the new wording, tests and snapshot. |
| `git diff` | The change from 10 to 20 is still in the working tree. |
| `git diff --cached` | Nothing else is staged. |

For your next task, write down both sides of the decision. **What must change? What must stay as it was?**

[Inspect the record for Case D](evals/git-commit/extra-run.json) · [Read the grader](evals/git-commit/lab.py)

</details>

## Seven lessons, one Git skill

Open a lesson to read it, or jump straight into a lab. You only need a browser. No API key required.

| Reading | Online lab |
| --- | :---: |
| **[01 · Code graders](lessons/en/01-evals.md)**<br>How can you prove what got committed? | [![01 · Code graders](docs/readme/01.svg)<br>Replay a commit](https://blackman5566.github.io/skill-engineering/labs/01-evals/en/index.html) |
| **[02 · AI judges](lessons/en/02-llm-as-judge.md)**<br>Which claims can the diff support? | [![02 · AI judges](docs/readme/02.svg)<br>Review 12 titles](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/en/index.html) |
| **[03 · Calibration](lessons/en/03-calibration.md)**<br>Should the author rewrite or gather evidence? | [![03 · Calibration](docs/readme/03.svg)<br>Judge 6 cases](https://blackman5566.github.io/skill-engineering/labs/03-calibration/en/index.html) |
| **[04 · Baselines](lessons/en/04-baseline.md)**<br>Does the extra rule help on the same cases? | [![04 · Baselines](docs/readme/04.svg)<br>Predict the result](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#baseline) |
| **[05 · Reliability](lessons/en/05-reliability.md)**<br>What does the average hide? | [![05 · Reliability](docs/readme/05.svg)<br>Try 3 metrics](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#reliability) |
| **[06 · Error analysis](lessons/en/06-error-analysis.md)**<br>Where did the first mistake happen? | [![06 · Error analysis](docs/readme/06.svg)<br>Trace a failure](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#diagnosis) |
| **[07 · Continuous evaluation](lessons/en/07-continuous-evaluation.md)**<br>Would the next model repeat that mistake? | [![07 · Continuous evaluation](docs/readme/07.svg)<br>Test a release](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#release) |

[Course map](https://blackman5566.github.io/skill-engineering/#en/lessons) · [Interactive notebook](https://blackman5566.github.io/skill-engineering/labs/notebook/en/)

## Optional workshops for your own skills

You asked for one line to change. If your checklist only checks the filename, a change to the wrong line can pass. Try either workshop. Your progress through the seven core lessons stays the same.

| Reading | Workshop |
| --- | :---: |
| **[Extra 1 · Check the rules](lessons/en/08-skill-consistency.md)**<br>Which check would catch the wrong commit? | [![Extra 1 · Check the rules](docs/readme/08.svg)<br>Test a checklist](https://blackman5566.github.io/skill-engineering/#en/08) |
| **[Extra 2 · Choose a skill](lessons/en/09-skill-collaboration.md)**<br>One design, two skills. Which one should act? | [![Extra 2 · Choose a skill](docs/readme/09.svg)<br>Change the request](https://blackman5566.github.io/skill-engineering/#en/09) |

## Bring a case from your work

I wanted a title, a numbered list of changes and a local commit. After 29 questions we were still discussing how to test it. So I changed the first question [Skill Coach](docs/en/coach.md) asks. **What level does this skill need?**

| Level | Example | What to check |
| --- | --- | --- |
| Lightweight | Make a local commit | Check the files and the message in one example |
| Engineering | Apply a theme to several apps | Check for missing assets and repeat the checks after updates |
| High-risk | Refund a customer | Verify permissions, approval, stop conditions and audit records |

[Choose a level and copy a starter →](https://blackman5566.github.io/skill-engineering/#en/coach) · [See the lightweight Git skill](examples/allen-git-commit-message/README.en.md)

Already decided? Name the level in your first message. For a clear Lightweight request, the coach gives you a draft to try right away.

```text
$skill-coach-en Lightweight. Help me make a Git skill that commits my work locally
when I invoke it. Use a short Traditional Chinese title and a numbered list by file.
Several features can share one commit.
```

Use the coach during design. Once the Git skill is installed, invoke `$allen-git-commit-message` directly. You only choose a level when designing a skill.

Already have a skill? Paste the rules and try “$skill-coach-en Engineering. Give this a read-only review. Show me a wrong result that would pass my checks. Reply in chat only.” Include a second description to check how the skills divide the work.

[Use the coach](docs/en/coach.md) · [Read its instructions](skills/skill-coach-en/SKILL.md) · [See three trial conversations](evals/skill-coach/field-notes.en.md)

<details>
<summary>See how a failure becomes a test for the next version</summary>

```mermaid
flowchart TD
  A[Find a failure] --> B[Define success]
  B --> C[Write positive, negative and edge cases]
  C --> D[Check outcomes with code]
  C --> E[Judge quality with people and AI]
  D --> F[Compare versions on the same cases]
  E --> F
  F --> G[Keep failures as test cases]
  G --> B
```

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

Extract the whole project and open `index.en.html`. Keep the folder structure intact. Switch languages in the top right. [Maintain and publish the website](docs/en/website.md)

</details>

---

[Glossary](docs/en/glossary.md) · [Methods and sources](docs/en/sources.md) · [Git skill redesign](examples/allen-git-commit-message/README.en.md) · [Add a case](CONTRIBUTING.en.md) · [Changes](CHANGELOG.en.md)

Based on Allen’s development notes. The original Git skill is preserved as a teaching snapshot. The author has not selected a distribution license. External projects retain their own terms.
