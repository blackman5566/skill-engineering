[繁體中文](../00-start-here.md) · **English**

[Course home](../../README.en.md) · Introduction · [Lesson 1 →](01-evals.md)

# I wrote a Git skill. Why am I still clicking Commit?

I wrote down how I like to write commit messages and gave those instructions to an AI assistant. It read the diff, came up with a title I liked, and explained exactly why I’d made the changes.

Then it stopped.

I opened Git. All three files were still sitting there. We had different ideas of what “done” meant. I expected to find a commit in the project history. The assistant gave me text I could paste into a box.

Ever since then, whenever I’m tempted to add “Make sure you check” to a skill, I ask myself one question first. **If the assistant skipped that check, how would I know?**

## Take a minute to decide

You ask the assistant to “commit only the watchlist text” (只提交自選股文案). It says it’s done. Git still shows one line.

```text
 M Watchlist.swift
```

Would you accept the result, send it back, or look at something else first?

<details>
<summary>Decide first, then see what that line could mean</summary>

One file can contain two unrelated edits. Suppose you’d already staged the new wording for the next commit. Farther down the file you were still experimenting with the sort order. If the assistant committed the wording and left your experiment alone, you’d expect to see that line.

You’d also see it if the assistant never made a commit. To tell the two stories apart, you need the starting state, the changes that went into the commit, and the changes left behind.

You’ve just turned a hunch that something might be wrong into questions you can check.

</details>

## Choose a starting point

| What you have | What to try |
| --- | --- |
| Five minutes | Read [Lesson 1](01-evals.md) on your phone. Make a call on one case before opening the answer. |
| Twenty minutes | Download the project and open the [first lab](../../labs/01-evals/en/index.html) in your browser. Then look for problems in the [Lesson 4 comparison](../../labs/bench/en/index.html#baseline). |
| A computer with Git | Run the command below from the project root. Find out why the grader caught a deliberately bad result. |
| A skill of your own | Try each lesson’s exercise on your own work. The [coach](../../docs/en/coach.md) can walk you through it one question at a time. |

```sh
python3 en.py evals/git-commit/lab.py demo
```

The command-line exercises need Python 3.9 or later and Git 2.29 or later. We recommend macOS or Linux. GitHub displays the HTML source, so download and unpack the project to open the labs in a browser. You can do the offline exercises without an API key. If you run a model in a fresh chat, check your tool’s permissions and costs first.

## How the seven lessons fit together

1. **Check the work.** What went into the commit? Which changes stayed where they were?
2. **Read the message.** Which claims can you back up? Which ones just sound good?
3. **Compare decisions.** You and the AI judge both say “hold on.” Do you agree on what should happen next?
4. **Keep a baseline.** Save the original version, make one small change, and compare the two.
5. **Repeat a case.** Keep the run that failed, too.
6. **Find the cause.** The grader itself might need fixing.
7. **Keep checking.** Save past failures as tests to run whenever you change the skill.

## What counts as evidence?

You’ll encounter three kinds of records in this course. Each answers a different question.

- **The original runs** cover [three independent Git tasks](../../evals/git-commit/first-run.json), one attempt each, using the [skill as it stood at the time](../../examples/allen-git-commit-message/versions/allen-snapshot.md) ([English guide](../../examples/allen-git-commit-message/versions/allen-snapshot.en.md)). The earlier incident when I got only a message was never part of that measurement.
- **The practice scenarios** use code to produce known successes and failures. If the grader gets every one right, you’ve shown it can recognize those examples.
- **The experiment in Lessons 4–7** isolates how the assistant reports a commit title. You can inspect the inputs and replies. Whether the assistant would pick the right files to commit remains an open question.

Keep these records separate. By the end, you should be able to point to a number and explain both what it tells you and what you still need to test.

[Next, check a Git commit yourself →](01-evals.md)
