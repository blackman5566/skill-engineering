[繁體中文](../00-start-here.md) · **English**

[Course home](../../README.en.md) · Introduction · [Try Lightweight →](../../docs/en/lightweight.md)

# The commit message is ready. Is the job done?

I once asked AI to commit three files. It wrote a title and a description, then stopped. I opened Git and found no new entry in the project history.

If I’d asked for a draft, that would have been enough. That day I wanted the assistant to save the changes I’d chosen, along with the message, in Git’s history. That step creates a **commit**.

A **skill** is a set of instructions AI can reuse. Before I write one, I now ask myself, **“When should the assistant stop?”**

## Pick one exercise for the task at hand

- **[Lightweight · Draft a message](../../docs/en/lightweight.md)** — Try it once in chat. Check whether each claim in the draft comes from your notes. You can fix the wording yourself.
- **[Engineering · Commit only the changes I chose](../../docs/en/engineering.md)** — You repeat the task every day and an extra edit is easy to miss. Keep three cases you can run again when you change the rules.
- **[High-risk · Rehearse a release](../../docs/en/high-risk.md)** — A mistake could affect real users. Use fictional data to decide who can approve the release, when to stop and what to record. Nothing goes live.

You can stop after that one exercise. [Skill Coach](../../docs/en/coach.md) can help you apply it to a task of your own.

## When you need to repeat a test

Use the seven lessons and two workshops as a reference. If you’re worried about committing an extra edit, try [Lesson 1](01-evals.md). To see if adding a rule helps, try [the comparison in Lesson 4](../../labs/bench/en/index.html#baseline).

<details>
<summary>Optional · How do I replay a Git commit?</summary>

Open the [first lab](../../labs/01-evals/en/index.html) on the [course website](https://blackman5566.github.io/skill-engineering/#en/home) to see what went into the commit and what stayed behind. You can use the lab without installing anything or getting an API key.

To test the program that checks commits, run this command from the project root on macOS or Linux with Python 3.9+ and Git 2.29+.

```sh
python3 en.py evals/git-commit/lab.py demo
```

One case deliberately includes an unrelated Settings change. The program passes that test if it catches the mistake. The score tells you which mistakes the program caught. It can’t tell you how often AI succeeded.

</details>

<details>
<summary>Optional · What did the original experiments measure?</summary>

The [first three Git tasks](../../evals/git-commit/first-run.json) each got one attempt using [the original rules](../../examples/allen-git-commit-message/versions/allen-snapshot.md) ([English guide](../../examples/allen-git-commit-message/versions/allen-snapshot.en.md)). The earlier incident where I only got a draft wasn’t part of those runs.

The [reporting experiment](../../evals/receipt/README.en.md) in Lessons 4–7 checks whether AI copied the commit title exactly. Even nine perfect copies can’t tell you which edits went into a commit.

</details>
