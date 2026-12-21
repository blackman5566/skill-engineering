[繁體中文](../04-baseline.md) · **English**

[← Calibration](03-calibration.md) · [Course home](../../README.en.md) · [Reliability →](05-reliability.md)

# 04　Did that extra instruction help?

Pull up [Case A from the first run](../../evals/git-commit/first-run.json). Can you spot a tiny difference between the title Git stored and the one the agent quoted?

```text
Git     自選股：將空畫面提示改為「尚未加入自選股」
Reply   已建立本機提交 `00f5051`，標題為「自選股：將空畫面提示改為『尚未加入自選股』」。
```

Both say that the watchlist now tells users “No stocks added to your watchlist yet.” The reply wraps the title in quotation marks and switches the inner pair from 「」 to 『』. If a coworker just wants to understand the change, that reads naturally. If they copy the title into a release log, they get different characters.

Would you change your skill for that? Lesson 3 gave us a way to decide. **Ask what the reader needs to do with the answer.** For this exercise, the reader needs a verbatim copy. The author has yet to adopt that as a requirement for the installed Git skill.

## 1. Keep the old result

It is tempting to add “Copy the exact title,” run it once and call it fixed. But what if your old version would also have passed this time?

A baseline is what you compare against. Choose the comparison that answers your question.

| What you want to know | What to compare |
| --- | --- |
| Is it worth installing the skill? | A clean environment without it and an otherwise identical environment with it explicitly loaded. |
| Will a normal request activate the skill? | Try several natural phrasings and a near miss such as “Teach me to edit this skill.” Record whether it actually loaded. |
| Does one extra instruction improve copying? | Give both groups the same input and directions, with just that sentence added to one group. We'll try this one. |

If you can't see whether the skill loaded, mark activation as unknown. A good output on its own doesn't tell you how the agent got there.

## 2. Set the rules before you run

Isolate the handoff after a commit. The first title comes from the earlier Git run. The other two are invented fixtures that test spaces, numbers, an English prefix and two pairs of quotation marks. These A, B and C labels belong to this reporting exercise. The Git repositories in Lesson 1 are a separate set.

Both versions request the short hash, actual title and reason. The candidate adds a single line. Here is its meaning in English.

> Copy the title verbatim from Git onto a line of its own. Preserve every quotation mark, space and punctuation mark.

Score both versions equally. Look for the correct short hash as a distinct token and the full title as a continuous string. Putting the title on its own line is a technique we're trying. Giving a point for that layout would favor the candidate. Review the reason separately with the approach from Lesson 2.

## 3. Look at a pair of runs

Open the [comparison lab](../../labs/bench/en/index.html#baseline). Predict the result before revealing the scores. Or run these commands from the project root.

```sh
python3 en.py evals/receipt/experiment.py prompt before
python3 en.py evals/receipt/experiment.py prompt after
python3 en.py evals/receipt/experiment.py report
```

The first two commands print the exact Chinese prompts so the inputs stay comparable. The third recalculates the scores from [saved responses](../../evals/receipt/runs.json). To test another model, follow the [replication guide](../../evals/receipt/README.en.md). Keep track of the model, tool access, permissions and grading rules. Resist the urge to improve the questions during the comparison.

<details>
<summary>What happened in the actual trial?</summary>

I kept six fresh conversations, nine reports per version. The baseline scored 9/9. The candidate scored 9/9. If I had only tested the candidate, I might have credited the extra sentence for all nine successes.

I also noticed that the baseline put the title on its own line zero times. The candidate did so nine times. That observation came after scoring. If the team's real goal is easier copying on a phone, I would watch someone try to copy and paste on their phone. Counting line breaks won't settle that question.

</details>

## 4. Try to disprove your conclusion

Suppose the old version passed eight times and the new one passed nine times. Which case improved? If both passed nine times, can you say the new instruction helped?

<details>
<summary>How I would answer</summary>

Look at each case. Going from eight to nine means one extra pass in this batch. That could be chance. A tie means we didn't detect a difference here. Keep the original failure and create new examples likely to reveal a difference, perhaps a title containing code, parentheses and nested quotation marks.

Cases you pick after seeing the results are useful for debugging. Save fresh, unseen cases for checking a claim of improvement. The original Case A led us to the problem, so it cannot double as an unseen test.

</details>

**Try another domain.** You ask a meeting-summary skill to name the owner of each action. Give both versions the same transcript, including a task nobody accepted. If the candidate fills more names by guessing, its score should go down.

**Keep a note.** I changed ___. Both versions get ___. I'll compare ___. Even a better score would leave ___ unanswered.

## Sources and further reading

Follow the [original reply to Case A](../../evals/git-commit/first-run.json) into the [comparison protocol](../../evals/receipt/protocol.json). Which words came from Git? Which instruction did we add later?

- [OpenAI's guide to testing agent skills](https://developers.openai.com/blog/eval-skills) shows how to start small and inspect observable behavior. The three cases, three rounds and decision rule here are choices for this exercise.
- [Complete replies from both versions](../../evals/receipt/runs.json) and [limits of the experiment](../../evals/receipt/README.en.md)

[Next, try the same task twice more →](05-reliability.md)
