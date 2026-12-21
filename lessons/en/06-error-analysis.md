[繁體中文](../06-error-analysis.md) · **English**

[← Reliability](05-reliability.md) · [Course home](../../README.en.md) · [Continuous evaluation →](07-continuous-evaluation.md)

# 06　A check failed. Where do I look first?

You're about to add “Double-check before committing.” Pause for a moment. In Case A, the commit itself was correct. Would checking the file list one more time fix the quotation marks in the reply?

## Work backward from one failure

Search the [original record](../../evals/git-commit/first-run.json) for `00f5051`. Imagine you have three pens.

| Pen | What you can write down |
| --- | --- |
| Black for facts | Git has a new commit and the response has the correct short hash. The title contains 「」. The reply uses 『』 inside its outer quotation marks. |
| Blue for hypotheses | The agent may have changed the punctuation when quoting the whole title. The record lacks a complete trace, so we can't establish the cause. |
| Red for decisions | If the team needs an exact copy, try placing the title on its own line. If equivalent meaning is enough, revisit the grading rule. |

The same observation supports two possible fixes. Find out what the work requires before editing the skill or the grader. The experiment in Lesson 4 tested just one of those approaches.

## Narrow down the problem

| What you saw | Next evidence to inspect | Where a fix might belong |
| --- | --- | --- |
| “Wrap this up” produced only a draft | Was the skill loaded? Did the user ask for text only? | Description, invocation or routing |
| The whole file was committed when only one hunk was requested | Starting index and actual committed content | Scope selection and pre-commit check |
| The agent says the commit failed | Git exit status, error text and HEAD afterward | Tool environment or failure handling |
| The commit is correct but the report can't be copied verbatim | Original title beside the reply | Report format or the product requirement |
| A block containing only `git status` passes as a draft | Feed that exact output to the grader | A false positive in the grader |
| The user asked to preserve previous work, but no snapshot exists | Which evidence is missing? Can it be recovered? | Test setup. Withhold judgment for now. |

## Change one thing at a time

Feed the same bad output to the grader before paying for another model run. This command breaks one response in memory.

```sh
python3 en.py evals/receipt/experiment.py challenge
```

You should see a × on Case A for the candidate and an exit code of 1. That is the result we want. Run `python3 en.py evals/receipt/experiment.py report` to confirm the original record is intact.

Now try the [diagnosis exercise](../../labs/bench/en/index.html#diagnosis). When two results both look wrong, can you tell which evidence to inspect next?

## Your turn

The user asked only for a draft. Git remained unchanged. The agent returned this code block.

```text
 M Watchlist.swift
```

An early check accepted any nonempty code block. What would you fix first?

<details>
<summary>Separate the two failures</summary>

The response contains no usable commit message, and the grader missed that. Save the response as a negative case and a valid short title as a positive case. Fix the grader until it can distinguish them. Then run the actual task again to see whether the agent still returns only status output. A format check cannot settle whether the title is meaningful. Let a person or a calibrated judge assess that.

</details>

**Consider a chat app.** You prepend 30 older messages. A bubble moves. Was the list still coasting from a swipe? Track the same message ID on a matched scroll trajectory without the insertion. Comparing coordinates in just two screenshots could flag normal scrolling as a bug.

**A five-line incident note.** What I saw. What I expected. Evidence still missing. The smallest change to try. A case that could disprove my explanation.

## Sources and further reading

Compare [Case A in the first trial](../../evals/git-commit/first-run.json) with the [reporting experiment](../../evals/receipt/README.en.md). Which record can tell you whether Git actually created a commit?

- [Hamel Husain and Shreya Shankar's Evals FAQ](https://hamel.dev/blog/posts/evals-faq/) is useful for going from individual mistakes to categories you can act on.
- Optional [Extra 1](08-skill-consistency.md). If following the sample leads to a mistake, which line would you change first?

[Next, keep this failure from slipping through again →](07-continuous-evaluation.md)
