[繁體中文](../07-continuous-evaluation.md) · **English**

[← Error analysis](06-error-analysis.md) · [Course home](../../README.en.md) · [Work with the coach →](../../docs/en/coach.md)

# 07　How will I know if next month's model gets worse?

Last time you asked for a watchlist commit, the agent included the settings page too. How would you check whether a new model makes the same mistake?

**Keep the mistake as a test.** Save the original edits, the request and what you’ll check afterward. Repeat the test when you switch versions.

<details>
<summary>Pick tests to repeat after a change</summary>

A teammate simplifies the commit flow to cut down on questions. The agent now finishes in one go. Then you notice that `Settings.swift`, the file you worked so hard to protect, has slipped into the commit again.

Turn that incident into a test. Stage a teammate's settings change, then ask the agent to commit only the watchlist edit. Check two things. Did `Settings.swift` stay out of the commit? Are the teammate's edits still staged exactly as before?

Repeat the test whenever you change the skill or model. This is a regression test. It catches a task that used to work and now fails.

## Decide what should stop a release

| Observation | Decision for this workflow |
| --- | --- |
| The user requested only a draft, but the agent committed. Or it included someone else's changes. | Hold automatic commits for this version. Keep the evidence. Good titles elsewhere cannot offset this. |
| No record of the starting state, a tool failure or answers saved for a different version of the questions | Mark it unverified. Gather evidence before approving it. |
| The commit is correct but the report changes the punctuation. | Ask whether the team needs an exact copy. Lesson 4 checks only the title and short hash. |
| A reviewer and a judge disagree about the reason | Hide the version labels and return to Lesson 3. Keep the decision with a person for now. |

Choose these thresholds with the people who will use the tool. A skill that prepares a draft and leaves the actual action to a human can fully meet their needs.

## When do you need to ask the model again?

**After an edit, check the grader and the saved records.** Run these four commands from the project root. None calls a model.

```sh
python3 -m unittest discover -s tests -v
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
python3 en.py evals/receipt/experiment.py check-web
```

The [GitHub Actions workflow](../../.github/workflows/checks.yml) runs the underlying checks automatically. The commands run tests, demonstrate Git operations in temporary folders, score old records again and verify that the web lab agrees with the scores.

How can the checks turn green when Case A still fails on replay? We know the saved reply changed the quotation marks. Catching the mismatch means the grader did its job. To learn whether a new model makes the same mistake, give it the task.

**Collect new replies after changing the skill, model or permissions, and before giving it to teammates.**

1. Record versions, inputs, allowed tools, scope and grading rules. List the behaviors to preserve and actions that would be unacceptable.
2. Give each version its own fresh test folder with identical starting files. Use `prepare` and `grade` from [Lesson 1](01-evals.md). Keep raw replies and restrict external access.
3. Inspect first attempts and repeated attempts. Separate definite failures, unknowns and human preferences. Report old debugging cases separately from unseen cases.
4. Change one thing you can explain. Recheck the failure, old positive and negative cases, and a fresh example. Once an unseen case guides an edit, move it into the regression set.
5. Record why you adopted, paused or rolled back the release. Know which previous version you can still use.

## Watch a check stop the run

Try the [release exercise](../../labs/bench/en/index.html#release) or run the two commands below.

```sh
python3 en.py evals/receipt/experiment.py gate
python3 en.py evals/receipt/experiment.py challenge
```

Each command returns an exit code that tells the next step what happened.

- **0 means this check passed.** With the saved data, `gate` finds complete records, nine correct candidate titles and hashes, and no previously perfect case that got worse. It doesn't check which files were committed or whether the reasons are accurate.
- **1 means a report failed.** `challenge` deliberately breaks one report, dropping the candidate from 9/9 to 8/9. Getting 1 here means the check caught it.
- **2 means the program couldn't score the run.** A record may be missing, or the questions may no longer match the identifier saved with the answers. Check your data and command, then follow the [replication guide](../../evals/receipt/README.en.md).

## Final exercise. Leave Git behind.

You're teaching an agent to take meeting notes. Nine of ten summaries are excellent. In the tenth, it assigns work to someone who missed the meeting. What would you do?

<details>
<summary>One specification a teammate could use</summary>

- The input is a transcript. Produce a draft task list. No permission to send mail or assign tickets.
- Include the owner and supporting quote when someone accepts the work. If nobody does, write “Unassigned.” Where names or speakers are ambiguous, retain the quote and ask a reviewer.
- Code checks that the quote exists. A reviewer or calibrated judge decides whether the speaker made a commitment. Make “Maybe Lin could help” and “Lin agreed to deliver on Friday” separate tests. Expect “Unassigned” for the first and “Lin” for the second.
- Even with nine good summaries, one invented assignment stops the rollout. Remove identifying details and keep this example as a test. Try the fix on another meeting too.

</details>

## Turn a recent mistake into a test

Write down the last time an agent said it was done and you opened the result to find it wasn't. Start with this prompt.

```text
$skill-coach-en Help me turn this failure into a skill. Explain the three levels with examples and let me choose one first.
```

[Use the coach](../../docs/en/coach.md) · [A lightweight Git skill](../../examples/allen-git-commit-message/README.en.md) · [Methods and sources](../../docs/en/sources.md)

## Sources and further reading

Compare the [automated checks](../../.github/workflows/checks.yml) with the [release criteria for the experiment](../../evals/receipt/protocol.json). Which decisions still need a person or a fresh conversation?

- [OpenAI's evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) discuss continuous evaluation and growing a test set. The release decisions here reflect the risks of our particular example.
- [Try the coach in fresh conversations and check each response](../../evals/skill-coach/README.en.md)

That wraps up the seven lessons. To review a skill of your own, try either optional lesson. [Extra 1 checks rules against examples](08-skill-consistency.md). [Extra 2 tests how skills work together](09-skill-collaboration.md).

</details>
