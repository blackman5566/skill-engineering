[繁體中文](../04-baseline.md) · **English**

[← Calibration](03-calibration.md) · [Course home](../../README.en.md) · [Reliability →](05-reliability.md)

# 04　Did that extra instruction help?

You added “Copy the title exactly from Git” to your skill. It worked this time. Would the old version have done just as well?

**Give both versions the same titles.** Compare each reply with the original in Git, including the punctuation.

<details>
<summary>Compare both versions on the same examples</summary>

Pull up [Case A from the first run](../../evals/git-commit/first-run.json). Can you spot a tiny difference between the title Git stored and the one the agent quoted?

```text
Git     自選股：將空畫面提示改為「尚未加入自選股」
Reply   已建立本機提交 `00f5051`，標題為「自選股：將空畫面提示改為『尚未加入自選股』」。
```

Both say that the watchlist now tells users “No stocks added to your watchlist yet.” The reply wraps the title in quotation marks and switches the inner pair from 「」 to 『』. If a coworker just wants to understand the change, that reads naturally. If they copy the title into a release log, they get different characters.

Would you change your skill for that? Lesson 3 gave us a way to decide. **Ask what the reader needs to do with the answer.** For this exercise, the reader needs a verbatim copy. For your own skill, find out how the reader will use the reply before you decide.

## 1. Choose a baseline

It is tempting to add “Copy the exact title,” run it once and call it fixed. But what if your old version would also have passed this time?

Give the old version the same task. Its score is your baseline, the result you compare the new score with. The comparison depends on your question.

| What you want to know | What to compare |
| --- | --- |
| Is it worth installing the skill? | A clean environment without it and an otherwise identical environment with it explicitly loaded. |
| Will a normal request activate the skill? | Try several natural phrasings and a near miss such as “Teach me to edit this skill.” Record whether it actually loaded. |
| Does one extra instruction improve copying? | Give both groups the same input and directions, with just that sentence added to one group. We'll try this one. |

If you can't see whether the skill loaded, mark activation as unknown. A good output on its own doesn't tell you how the agent got there.

## 2. Set the rules before you run

This time the agent **only writes the report**. We supply a commit ID, title and reason for each change. The agent has no files to select and no Git commands to run.

A, B and C here refer to three titles, separate from the three Git folders in Lesson 1. A uses the original title above. We made up B to test the spaces around `50` and C to test the English prefix `fix(login):` and two pairs of Chinese quotation marks.

Both versions ask for the abbreviated commit ID (the short hash, such as `00f5051`), the actual title and the reason. The new version, labeled “Candidate,” adds one instruction. Here's the translation.

> Copy the title verbatim from Git onto a line of its own. Preserve every quotation mark, space and punctuation mark.

A report from either version must pass both checks.

1. The short hash appears with no extra letters or digits attached.
2. The entire title appears in one continuous stretch, with every space and quotation mark intact.

The title can appear in a sentence and still pass. Giving points for a separate line would favor the very instruction we're testing. Use Lesson 2 to review the reason separately.

## 3. Compare the scores

Open the [comparison lab](../../labs/bench/en/index.html#baseline). Predict the result before revealing the scores. Or run these commands from the project root.

```sh
python3 en.py evals/receipt/experiment.py prompt before
python3 en.py evals/receipt/experiment.py prompt after
python3 en.py evals/receipt/experiment.py report
```

The first two commands print the exact Chinese prompts so the inputs stay comparable. The third recalculates the scores from [saved responses](../../evals/receipt/runs.json). To test another model, follow the [replication guide](../../evals/receipt/README.en.md). Keep track of the model, tool access, permissions and grading rules. Resist the urge to improve the questions during the comparison.

<details>
<summary>What happened in the actual trial?</summary>

We opened three fresh conversations per version, six in all. Each conversation asked for A, B and C together. That's 3 conversations × 3 reports = 9 reports per version.

- **Exact title and short hash.** The baseline scored 9/9 and the candidate scored 9/9. The original got all nine right too, so this batch shows no gain in accuracy.
- **Title on its own line.** The baseline did this 0/9 times and the candidate 9/9 times. We noticed the layout change after scoring. It earned no points.

If a teammate wants to select the whole title in one go on a phone, have them try copying and pasting from each version. See whether they have to edit the text.

</details>

## 4. Try to disprove your conclusion

Suppose the old version passed eight times and the new one passed nine times. Which case improved? If both passed nine times, can you say the new instruction helped?

<details>
<summary>How I would answer</summary>

Going from 8/9 to 9/9 gives you one more pass in this batch. Find the case and round where the baseline failed. Repeat the comparison to see if the difference holds up.

Both versions actually scored 9/9. How could that happen after the mistake in Lesson 1? Here we gave the agent the title and asked for a JSON reply. To find out whether the quotation marks survive a real commit, run the whole task from selecting files to reporting the result.

Keep the original failure in A. Try another title with code, parentheses and Chinese quotation marks. These cases can help you find problems and revise the rule. To see whether the fix works on other examples, save some fresh cases that you haven't used to guide your edits.

</details>

**Try another domain.** You ask a meeting-summary skill to name the owner of each action. Give both versions the same transcript, including a task nobody accepted. If the candidate fills more names by guessing, its score should go down.

**Keep a note.** I changed ___. Both versions get ___. I'll compare ___. Even a better score would leave ___ unanswered.

## Sources and further reading

Follow the [original reply to Case A](../../evals/git-commit/first-run.json) into the [comparison protocol](../../evals/receipt/protocol.json). Which words came from Git? Which instruction did we add later?

- [OpenAI's guide to testing agent skills](https://developers.openai.com/blog/eval-skills) shows how to start small and inspect observable behavior. The three cases, three rounds and decision rule here are choices for this exercise.
- [Complete replies from both versions](../../evals/receipt/runs.json) and [limits of the experiment](../../evals/receipt/README.en.md)

[Next, try the same task twice more →](05-reliability.md)

</details>
