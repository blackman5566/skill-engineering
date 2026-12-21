[繁體中文](../07-continuous-evaluation.md) · **English**

[← Error analysis](06-error-analysis.md) · [Course home](../../README.en.md) · [Work with the coach →](../../docs/en/coach.md)

# 07　How will I know if next month's model gets worse?

A teammate simplifies the commit flow to cut down on questions. The agent now finishes in one go. Then you notice that `Settings.swift`, the file you worked so hard to protect, has slipped into the commit again.

If this story only lives in chat, the next person has to learn it the hard way. Give them a test they can run after every change.

## Decide what should stop a release

| Observation | Decision for this workflow |
| --- | --- |
| The user requested only a draft, but the agent committed. Or it included someone else's changes. | Hold automatic commits for this version. Keep the evidence. Good titles elsewhere cannot offset this. |
| Missing baseline, failed tools or an input fingerprint that doesn't match | Mark it unverified. Gather evidence before approving it. |
| Correct Git state, changed punctuation | Check whether the team needs a verbatim title. Lesson 4 only gates that specific requirement and the short hash. |
| A reviewer and a judge disagree about the reason | Hide the version labels and return to Lesson 3. Keep the decision with a person for now. |

Choose these thresholds with the people who will use the tool. A skill that prepares a draft and leaves the actual action to a human can fully meet their needs.

## Two kinds of checks

**Run cheap, repeatable checks after each edit.**

```sh
python3 -m unittest discover -s tests -v
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
python3 en.py evals/receipt/experiment.py check-web
```

The [GitHub Actions workflow](../../.github/workflows/checks.yml) runs the underlying checks. A saved answer failed the exact-copy rule. Replay should keep identifying the mismatch. CI makes no model requests, so a green run tells you nothing about a newly released model's performance.

**Collect new runs when the skill, model or permissions change, and before rolling it out.**

1. Record versions, inputs, allowed tools, scope and grading rules. List the behaviors to preserve and actions that would be unacceptable.
2. Start both versions from fresh, equivalent fixtures. Use `prepare` and `grade` from [Lesson 1](01-evals.md). Keep raw replies and restrict external access.
3. Inspect first attempts and repeated attempts. Separate definite failures, unknowns and human preferences. Report old debugging cases separately from unseen cases.
4. Change one thing you can explain. Recheck the failure, old positive and negative cases, and a fresh example. Once an unseen case guides an edit, move it into the regression set.
5. Record why you adopted, paused or rolled back the release. Know which previous version you can still use.

## Watch a check stop the run

Try the [release exercise](../../labs/bench/en/index.html#release) or run the two commands below.

```sh
python3 en.py evals/receipt/experiment.py gate
python3 en.py evals/receipt/experiment.py challenge
```

The first evaluates the saved candidate reports. The second injects a failure and should exit with 1. Invalid or incomplete evidence returns 2. A 0 on this check covers just the title and short hash. See the [replication guide](../../evals/receipt/README.en.md).

## Final exercise. Leave Git behind.

You're teaching an agent to take meeting notes. Nine of ten summaries are excellent. In the tenth, it assigns work to someone who missed the meeting. What would you do?

<details>
<summary>One specification a teammate could use</summary>

- The input is a transcript. Produce a draft task list. No permission to send mail or assign tickets.
- Include the owner and supporting quote when someone accepts the work. If nobody does, write “Unassigned.” Where names or speakers are ambiguous, retain the quote and ask a reviewer.
- Code checks that the quote exists. A reviewer or calibrated judge decides whether the speaker made a commitment. Test “Maybe Lin could help” separately from “Lin agreed to deliver on Friday.”
- One invented assignment stops automatic release. Keep a de-identified example and use another meeting to test the change.

If you can write these lines for your own work, you can carry the method to your next project.

</details>

## Start with one disappointment

Write down the last time an agent said it was done and you opened the result to find it wasn't. Start with this prompt.

```text
$skill-coach-en Help me turn this failure into a skill. Ask one question at a time and let me judge an example first.
```

[Use the coach](../../docs/en/coach.md) · [A first question for the Git redesign](../../examples/allen-git-commit-message/README.en.md) · [Methods and sources](../../docs/en/sources.md)

## Sources and further reading

Compare the [automated checks](../../.github/workflows/checks.yml) with the [release criteria for the experiment](../../evals/receipt/protocol.json). Which decisions still need a person or a fresh conversation?

- [OpenAI's evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) discuss continuous evaluation and growing a test set. The release decisions here reflect the risks of our particular example.
- [Try the coach in fresh conversations and check each response](../../evals/skill-coach/README.en.md)

That wraps up the seven lessons. To review a skill of your own, try either optional lesson. [Extra 1 checks rules against examples](08-skill-consistency.md). [Extra 2 tests how skills work together](09-skill-collaboration.md).
