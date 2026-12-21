[繁體中文](../05-reliability.md) · **English**

[← Baseline](04-baseline.md) · [Course home](../../README.en.md) · [Error analysis →](06-error-analysis.md)

# 05　It worked once. Can I rely on it?

The first time you ask for a watchlist commit, the agent gets it right. The second time, it includes someone else's settings change. The third time, it gets it right again.

You could choose the best of three written answers. Who fixes that second commit?

That's why I measure “Can I find one good answer?” separately from “Can I trust every attempt?”

## Try the arithmetic first

These numbers are invented for practice. Cover the answer for a moment.

| Report | First try | Second try | Third try |
| --- | --- | --- | --- |
| A · Chinese quotation marks | ✓ | × | ✓ |
| B · Numbers and spaces | ✓ | ✓ | ✓ |
| C · English prefix | × | ✓ | × |

How many cases passed at least once? How many passed every time? If a coworker only gets the first answer to each case, how many usable ones will they see?

<details>
<summary>Check your math</summary>

- **3/3 cases** passed at least once. You still need a way to identify the good answer.
- **1/3 cases** passed every time. Only B succeeded on all three attempts.
- **2/3 cases** passed on the first try. Across every attempt, **6/9 reports** passed.

Sometimes you count cases. Sometimes you count reports. A chart that says “100% successful” without saying what you counted hides the part a teammate needs.

</details>

## Now look at the recorded runs

Open the [reliability lab](../../labs/bench/en/index.html#reliability). Switch between “At least once” and “Every time.” Click a cell to inspect the reply. You can also run this in the project root.

```sh
python3 en.py evals/receipt/experiment.py report
```

[Anthropic's explanation of pass@k and pass^k](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) distinguishes success on at least one of k attempts from success on all k attempts. Our grid shows the proportions observed in this batch. Each round asks all three questions in one conversation. One answer may influence another, so nine reports do not amount to nine independent experiments. We cannot predict the next run from this tiny sample.

## Make a repeat worth doing

1. **Start a new conversation.** Keep the earlier mistakes and your hints out of the next run. Record any model or tool changes separately.
2. **Reset the starting state.** For actual commits, run `python3 en.py evals/git-commit/lab.py prepare` again. Reusing the old folder can turn the second run into an easy “nothing to commit.”
3. **Follow the planned order.** Alternate which version goes first. Keep timeouts, refusals, omissions and tool errors. Say what you couldn't score and why. Replacing every failure with another try would hide the risk.
4. **Consider the consequences.** A changed quotation mark and an unauthorized file in a commit cause very different problems. Use isolated copies for retries. Don't repeat real side effects until a response looks good.
5. **Keep case types separate.** The first three Git records came from three different tasks attempted once each. Replaying one saved answer three times tests whether your grader is consistent.

## You can afford three more runs. Where do they go?

You could test punctuation, or “Only commit the watchlist edit while a teammate's settings change is staged.” Which one would you choose?

<details>
<summary>One practical choice</summary>

I'd prioritize the failure that affects another person's work. Prepare a fresh Case C for each attempt. Check that the staged settings content remains identical after the commit. With a fourth attempt, try Case D, where one file contains both requested and unrelated edits. Three clean runs give a little more confidence, never a guarantee.

</details>

**Try another domain.** A reviewer can pick a summary from a few candidates. You cannot send the same email three times. Give a drafting skill one condition a retry could never repair, then identify the evidence you would need.

**Keep this question.** Which single mistake would make you take away the agent's permission to act? Report that measure separately.

## Sources and further reading

The opening scores are made up for practice. To calculate the observed results, group the [saved replies](../../evals/receipt/runs.json) by case and then look at each round.

- [Anthropic on repeated attempts and reliability](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- [How we grouped the trials and what the results leave open](../../evals/receipt/README.en.md)

[Next, locate the first thing that went wrong →](06-error-analysis.md)
