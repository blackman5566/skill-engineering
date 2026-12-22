[繁體中文](../05-reliability.md) · **English**

[← Baseline](04-baseline.md) · [Course home](../../README.en.md) · [Error analysis →](06-error-analysis.md)

# 05　It worked once. Can I rely on it?

When you ask for three titles, you can use the best one. With automatic commits, a good third run won’t undo a bad second one.

**Try the same task several times.** Start each trial with the same files and check what went into each commit.

<details>
<summary>Read the results of three trials</summary>

The first time you ask for a watchlist commit, the agent gets it right. The second time, it includes someone else's settings change. The third time, it gets it right again.

You could choose the best of three written answers. Who fixes that second commit?

That's why I measure “Can I find one good answer?” separately from “Can I trust every attempt?”

## Four ways to count the same results

Switch to the reporting task from Lesson 4. These scores are **made up for practice**. Read across a row to follow one case through three attempts. A ✓ means both the title and short hash matched. A × means at least one check failed.

| Report | First try | Second try | Third try |
| --- | --- | --- | --- |
| A · Chinese quotation marks | ✓ | × | ✓ |
| B · Numbers and spaces | ✓ | ✓ | ✓ |
| C · English prefix | × | ✓ | × |

How many cases passed at least once? How many passed every time? If a coworker only gets the first answer to each case, how many usable ones will they see?

<details>
<summary>Check your math</summary>

- **At least once, 3/3 cases.** Count rows with a ✓ anywhere. Even C counts because it passed on the second try. You still need someone who can pick the right answer.
- **Every time, 1/3 cases.** Count rows with three check marks. Only B qualifies. Start here if one mistake could affect a teammate.
- **First try, 2/3 cases.** Read just the first column. A and B passed. This is what a coworker who asks once would see.
- **Each report, 6/9 reports.** Count every ✓. A has 2, B has 3 and C has 1. That leaves three reports to fix.

Every case passed at least once, yet only one case never failed. When someone says “100% successful,” ask which question they answered.

</details>

## Now look at the recorded runs

Open the [reliability lab](../../labs/bench/en/index.html#reliability). Switch between “At least once” and “Every time.” Click a cell to inspect the reply. You can also run this in the project root.

```sh
python3 en.py evals/receipt/experiment.py report
```

The saved results from Lesson 4 differ from our practice grid. Both versions passed 9/9 reports. That gives each version 3/3 cases with at least one pass and 3/3 cases that passed every time.

In [pass@k and pass^k](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), k is the number of tries per case. Here k is 3. The first asks whether at least one of the three tries succeeded. The second asks whether all three succeeded.

These counts describe this batch. Each conversation asked for all three reports together, so one answer might influence the next. Each version's nine reports came from three conversations. We can't treat them as nine independent trials or guarantee the next result.

## How to repeat a test fairly

1. **Start a new conversation.** Keep the earlier mistakes and your hints out of the next run. Record any model or tool changes separately.
2. **Reset the starting state.** For actual commits, run `python3 en.py evals/git-commit/lab.py prepare` again. Reusing the old folder can turn the second run into an easy “nothing to commit.”
3. **Follow the planned order.** Alternate which version goes first. Keep timeouts, refusals, omissions and tool errors. Say what you couldn't score and why. Replacing every failure with another try would hide the risk.
4. **Consider the consequences.** A changed quotation mark and an unauthorized file in a commit cause very different problems. Use isolated copies for retries. Don't repeat real side effects until a response looks good.
5. **Keep case types separate.** The first three Git records came from three different tasks attempted once each. Replaying one saved answer three times tests whether your grader is consistent.

## You can afford three more runs. Where do they go?

You could test punctuation, or “Only commit the watchlist edit while a teammate's settings change is staged.” Which one would you choose?

<details>
<summary>One practical choice</summary>

I'd prioritize the failure that affects another person's work. Prepare a fresh Case C for each attempt. Check that `Settings.swift` stayed out of the commit and that the teammate's original edits are still staged, ready for later. With a fourth attempt, try Case D. The requested and unrelated edits share a file, so checking filenames alone won't catch the mistake.

</details>

**Try an email draft.** If the agent has permission to draft only, even one sent email is a failure. Check the sending log. What rule would you set for your own workflow, and where would you look for evidence?

**Keep this question.** Which single mistake would make you take away the agent's permission to act? Report that measure separately.

## Sources and further reading

The opening scores are made up for practice. To calculate the observed results, group the [saved replies](../../evals/receipt/runs.json) by case and then look at each round.

- [Anthropic on repeated attempts and reliability](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- [How we grouped the trials and what the results leave open](../../evals/receipt/README.en.md)

[Next, locate the first thing that went wrong →](06-error-analysis.md)

</details>
