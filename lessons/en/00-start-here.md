[繁體中文](../00-start-here.md) · **English**

[Course home](../../README.en.md) · Introduction · [Lesson 1 →](01-evals.md)

# I wrote a Git skill. Why am I still clicking Commit?

I wrote down how I like to write commit messages and saved those instructions as a **skill**. Think of it as a set of directions you can give an AI assistant every time the same kind of job comes up.

One day I asked the assistant to handle three files I’d edited. It compared the old and new versions, came up with a title I liked, and explained exactly why I’d made the changes.

Then it stopped.

I opened Git and found no new entry in the project history. Git is a tool for keeping track of file versions. Saving a set of changes in that history along with a message creates a **commit**. I was waiting for that entry. All I got was text I could paste into a box.

Ever since then, whenever I’m tempted to add “Make sure you check” to a skill, I ask myself one question first. **If the assistant skipped that check, how would I know?**

## Take a minute to decide

Imagine you’re working on an app where people keep a watchlist of stocks they follow. You ask the assistant to “commit only the watchlist text” (只提交自選股文案). Only the change to the words on the screen should go into the project history. The assistant says it’s done. Git still lists a file as changed.

```text
 M Watchlist.swift
```

`Watchlist.swift` is the filename. An `M` in that position means the file still contains edits that haven’t been selected for the next commit. Would you accept the result, send it back, or check something else first?

<details>
<summary>Decide first, then see what that line could mean</summary>

**Check what went into the new commit.** One file can contain two unrelated edits. Suppose you’d already selected the new wording for the next commit. Git calls that *staging* an edit. Farther down the file you were still experimenting with the sort order. Consider two possible outcomes.

1. The assistant committed only the wording and left you free to keep working on the sort order. That’s exactly what you asked for.
2. The assistant unstaged the wording and made no commit. Both edits are still in the file. Git would show the same line.

Record both edits before the assistant starts. Then check which went into the commit and which stayed behind. That’s how you **verify the work** in this course. Check each part of the request against what actually happened.

</details>

## Choose a starting point

| What you have | What to try |
| --- | --- |
| Five minutes | Read [Lesson 1](01-evals.md) on your phone. Make a call on one case before opening the answer. |
| Twenty minutes | Try the [first lab](../../labs/01-evals/en/index.html). In the [Lesson 4 comparison](../../labs/bench/en/index.html#baseline), predict whether one extra rule helps. |
| A computer with Git | Run the command below from the project root. Find out why the grader caught a deliberately bad result. |
| A skill of your own | Try each lesson’s exercise on your own work. The [coach](../../docs/en/coach.md) can walk you through it one question at a time. |

```sh
python3 en.py evals/git-commit/lab.py demo
```

**On the course website, open any lab to start. No installation or API key is needed.** If GitHub shows you HTML source, visit the [live course](https://blackman5566.github.io/skill-engineering/#en/home) or download and unpack the project and open `index.en.html`.

The command above needs Python 3.9 or later and Git 2.29 or later. We recommend macOS or Linux. If you run a model in a fresh chat, check your tool’s permissions and costs first.

## How the seven lessons fit together

1. **Check the work.** What went into the commit? Which changes stayed where they were?
2. **Read the message.** Which claims can you back up? Which ones just sound good?
3. **Compare decisions.** You and the AI judge both say “hold on.” Do you agree on what should happen next?
4. **Keep a baseline.** Save the original version, make one small change, and compare the two.
5. **Repeat a case.** Keep the run that failed, too.
6. **Find the cause.** The assistant might have done the job correctly and the program checking its work might have made a mistake.
7. **Keep checking.** Save past failures as tests to run whenever you change the skill.

## What counts as evidence?

You’ll encounter three kinds of records in this course. Each answers a different question.

- **The original runs** cover [three independent Git tasks](../../evals/git-commit/first-run.json), one attempt each, using the [skill as it stood at the time](../../examples/allen-git-commit-message/versions/allen-snapshot.md) ([English guide](../../examples/allen-git-commit-message/versions/allen-snapshot.en.md)). The earlier incident when I got only a message was never part of that measurement.
- **The practice scenarios** use code to produce known successes and failures. In one scenario the commit deliberately includes an unrelated Settings change. The program checking the work passes this test if it catches that mistake. Counting those passes tells you how the checker did. It can’t tell you how often the assistant succeeded.
- **The experiment in Lessons 4–7** isolates how the assistant reports a commit title. You can inspect the inputs and replies. Whether the assistant would pick the right files to commit remains an open question.

Keep these records separate. By the end, you should be able to point to a number and explain both what it tells you and what you still need to test.

[Next, check a Git commit yourself →](01-evals.md)
