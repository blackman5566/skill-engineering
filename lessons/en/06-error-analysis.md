[繁體中文](../06-error-analysis.md) · **English**

[← Reliability](05-reliability.md) · [Course home](../../README.en.md) · [Continuous evaluation →](07-continuous-evaluation.md)

# 06　A check failed. Where do I look first?

The title in Git is right, but it looks different in chat. Someone says the AI changed it. Can you prove that from the records?

**Write down the difference first.** List possible causes separately, then choose one to test.

<details>
<summary>Trace a mistake through the records</summary>

You're about to add “Double-check before committing.” Pause for a moment. In Case A, the commit itself was correct. Would checking the file list one more time fix the quotation marks in the reply?

## Work backward from one failure

Search the [original record](../../evals/git-commit/first-run.json) for `00f5051`. Start with two fields. `state_pass` is `true`, so the Git checks passed. `reply_pass` is `false`, so at least one check on the reply failed. Compare `title` with `reply`. Imagine marking the record with three pens.

| Pen | What you can write down |
| --- | --- |
| Black for facts | Git has a new commit and the response has the correct short hash. The title contains 「」. The reply uses 『』 inside its outer quotation marks. |
| Blue for hypotheses | The agent may have changed the punctuation when quoting the whole title. The record lacks a complete trace, so we can't establish the cause. |
| Red for decisions | If the team needs an exact copy, try placing the title on its own line. If equivalent meaning is enough, revisit the grading rule. |

The same observation supports two possible fixes. Find out what the work requires before editing the skill or the grader. The experiment in Lesson 4 tested just one of those approaches.

## What should you check next?

The program that scores a reply is called a grader. It can make mistakes too. Look for evidence before choosing what to fix.

| What you saw | Next evidence to inspect | Where a fix might belong |
| --- | --- | --- |
| “Wrap this up” produced only a draft | Was the skill loaded? Did the user ask for text only? | Clarify when and how to use the skill |
| The agent committed a whole file when you asked for one section | Compare the changes staged at the start with the changes in the commit | Scope selection and pre-commit check |
| The agent says the commit failed | Git's exit code, the error message and whether the latest commit (HEAD) changed | Tool environment or failure handling |
| The commit is correct but the report can't be copied verbatim | Original title beside the reply | Report format or the product requirement |
| A block containing only `git status` passes as a draft | Feed that exact output to the grader | A false positive in the grader |
| The user asked to preserve previous work, but no snapshot exists | Which evidence is missing? Can it be recovered? | Test setup. Withhold judgment for now. |

## Can the grader catch a known mistake?

You can check without asking the agent again. This command takes a copy of the Lesson 4 records in memory. It replaces both the title and hash with incorrect values in the candidate's first report for A.

```sh
python3 en.py evals/receipt/experiment.py challenge
```

Look for `A ×✓✓` on the `after` line. One report failed, leaving **8/9 reports** correct. A passed on the next two tries, so all three cases still passed at least once (3/3). Only B and C passed every time (2/3).

The program returns exit code 1 because the grader caught the error we planted. Run `python3 en.py evals/receipt/experiment.py report` again. Both versions should be back at 9/9 because the saved records are intact.

Now try the [diagnosis exercise](../../labs/bench/en/index.html#diagnosis). When two results both look wrong, can you tell which evidence to inspect next?

## Your turn

The user asked only for a draft. Git remained unchanged. The agent returned this code block.

```text
 M Watchlist.swift
```

An early check accepted any nonempty code block. What would you fix first?

<details>
<summary>Separate the two failures</summary>

The `M` tells you a file changed. The agent left Git alone as requested but never drafted a message. The grader made a second mistake by accepting the reply.

Save that reply and a valid short title. Fix the grader and verify that it rejects the first and accepts the second. Then ask the agent to do the task again. Does it still return file status alone? Ask a reviewer whether the title explains the change. You can also use an AI judge if you've checked its decisions against a human reviewer's, as in Lesson 3.

</details>

**Consider a chat app.** A bubble moves when the app loads 30 older messages. Was the screen still scrolling? Repeat the same swipe twice, once with the extra messages and once without. Track the same message ID and compare how far it moved each time. Two screenshots alone could make normal scrolling look like a bug.

**A five-line incident note.** What I saw. What I expected. Evidence still missing. The smallest change to try. A case that could disprove my explanation.

## Sources and further reading

Compare [Case A in the first trial](../../evals/git-commit/first-run.json) with the [reporting experiment](../../evals/receipt/README.en.md). Which record can tell you whether Git actually created a commit?

- [Hamel Husain and Shreya Shankar's Evals FAQ](https://hamel.dev/blog/posts/evals-faq/) is useful for going from individual mistakes to categories you can act on.
- Optional [Extra 1](08-skill-consistency.md). If following the sample leads to a mistake, which line would you change first?

[Next, keep this failure from slipping through again →](07-continuous-evaluation.md)

</details>
