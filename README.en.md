[繁體中文](README.md) · **English**

# From personal experience to a reliable AI skill

**[Open the interactive course →](https://blackman5566.github.io/skill-engineering/#en/home)** · [Start lesson 1](https://blackman5566.github.io/skill-engineering/#en/01) · [繁中教學網站](https://blackman5566.github.io/skill-engineering/#zh/home)

**Seven lessons, one real Git workflow, and a coach that waits for your answer.**

I wrote a skill to take care of the end of my workday. With a single request, I wanted the agent to review my changes, explain them in Traditional Chinese and commit them locally.

One day it handed me a beautifully written commit message. I opened Git. All three files were still waiting.

That changed the question I ask when designing a skill. **If I handed this task to a new teammate, where would I look tomorrow morning to check their work?**

[Read the opening story](lessons/en/00-start-here.md) · [Try the English coach](docs/en/coach.md) · [Inspect the grader](evals/git-commit/lab.py)

Want to try a question first? Open the [interactive notebook](https://blackman5566.github.io/skill-engineering/labs/notebook/en/) and see where you and the AI disagree.

## Your first decision

I asked the agent to commit only a wording change on the watchlist. It reported success. Git still showed this line.

```text
 M Watchlist.swift
```

Would you reject the work?

<details>
<summary>Decide first, then check what actually happened</summary>

I'd accept it. There were two edits in the same file. The new wording went into the commit. A separate change to the display limit from 10 to 20 stayed in my working tree. That's exactly what I asked for.

A grader that insists on a clean working tree would reward the agent for including both edits.

[Inspect the real diff and reply for Case D](evals/git-commit/extra-run.json) · [Try the exercise](lessons/en/01-evals.md)

</details>

## Seven lessons

New to Git? Read each opening scenario and make a choice before revealing the answer. Each lesson ends with an exercise you can adapt to another job.

| Reading | What you'll make | Online lab |
| --- | --- | --- |
| [01 · Where do I look when the agent says it's done?](lessons/en/01-evals.md) | Positive, negative and edge cases plus a code grader | [Replay a commit](https://blackman5566.github.io/skill-engineering/labs/01-evals/en/index.html) |
| [02 · Will this title make sense in six months?](lessons/en/02-llm-as-judge.md) | An AI judge that identifies unsupported claims | [Review 12 candidates](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/en/index.html) |
| [03 · We both said “hold on.” Now what?](lessons/en/03-calibration.md) | A calibration table separating revision from missing evidence | [Make six blind calls](https://blackman5566.github.io/skill-engineering/labs/03-calibration/en/index.html) |
| [04 · Did my extra rule help?](lessons/en/04-baseline.md) | A comparison that changes one thing | [Predict the result](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#baseline) |
| [05 · It worked once. Can I rely on it?](lessons/en/05-reliability.md) | A report that exposes intermittent failures | [Try three metrics](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#reliability) |
| [06 · Where did the failure start?](lessons/en/06-error-analysis.md) | A reproducible failure and a hypothesis | [Find the next piece of evidence](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#diagnosis) |
| [07 · Will it still work after an update?](lessons/en/07-continuous-evaluation.md) | Repeatable checks and rules for stopping a release | [Stop a simulated release](https://blackman5566.github.io/skill-engineering/labs/bench/en/index.html#release) |

## Try the tools

To study offline, download and extract the whole repository, then open `index.en.html` in your browser. You can switch languages in the top right. All seven labs work without an API key. [Maintain and publish the site](docs/en/website.md)

Use Python 3.9+ and Git 2.29+ on macOS or Linux. Run these from the project root. The English interface leaves the original evidence, model prompts, hashes and JSON intact. The labs include English explanations of the Chinese examples.

```sh
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
python3 en.py evals/receipt/experiment.py report
```

| Command | What runs | What to expect |
| --- | --- | --- |
| `demo` | Deliberately correct and incorrect outcomes in disposable local repositories | 14 scripted outcomes. Catching a bad commit counts as success for the grader. |
| `replay` | Recheck the evidence still available for three saved cases | Case A has the right Git state, but one pair of quotation marks changed in the reply. |
| `report` | Calculate results from 18 reports across six chats | Both versions scored 9/9 on title and hash. This batch showed no improvement. |

These commands make no model calls and require no API key. To run your own agent, start with [the isolated Git exercise](lessons/en/01-evals.md) or the [reporting experiment](evals/receipt/README.en.md). Check the costs and data permissions of any model you choose.

## Bring a case from your work

```text
$skill-coach-en Help me turn my weekly meeting notes process into a skill.
Last time, the agent made the person who said “I can help” the owner.
Start with that example and ask one question at a time.
```

The coach asks for one detail that could change the decision, waits for your answer, then tests the boundary with a counterexample. You can pause. Once you've agreed on the behavior, the coach helps produce your own skill and acceptance cases.

[Installation and use](docs/en/coach.md) · [English skill](skills/skill-coach-en/SKILL.md) · [Three trial conversations](evals/skill-coach/field-notes.en.md) · [The next Git design decision](examples/allen-git-commit-message/README.en.md)

```mermaid
flowchart LR
  A[See a failure] --> B[Define success]
  B --> C[Create examples and counterexamples]
  C --> D[Check state with code]
  C --> E[Review quality with people and AI]
  D --> F[Compare on the same cases]
  E --> F
  F --> G[Keep the failures]
  G --> B
```

[Glossary](docs/en/glossary.md) · [Methods and sources](docs/en/sources.md) · [Add a case](CONTRIBUTING.en.md) · [Changes](CHANGELOG.en.md)

Based on Allen's development notes. The original Git skill is preserved as a teaching snapshot. The author has not selected a distribution license. External projects retain their own terms.
