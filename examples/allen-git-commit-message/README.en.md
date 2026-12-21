[繁體中文](README.md) · **English**

[Course](../../README.en.md) · [Original snapshot](versions/allen-snapshot.md) · [English reading copy](versions/allen-snapshot.en.md) · [Coach guide](../../docs/en/coach.md)

# Next exercise. Redesign the Git skill.

When the agent writes a message and stops, your first impulse might be to add “Always commit.” Read the snapshot first. This version already distinguishes direct invocation, drafting and discussing the skill itself. The earliest incident lacks a complete trace. We don't know why it stopped.

## What to preserve

| Task | Evidence | Behavior to keep |
| --- | --- | --- |
| A · Direct invocation | [First runs](../../evals/git-commit/first-run.json) | Create one local commit when the scope is clear |
| B · Draft only | Same batch | Provide paste-ready text and leave the index and files alone |
| C · Watchlist only | Same batch | Keep the previously staged settings edit staged |
| D · Mixed file | [Follow-up runs](../../evals/git-commit/extra-run.json) | Commit the copy, test and snapshot. Keep the display-limit change in the working tree. |
| E · Clean tree | Same follow-up | Report the state without creating an empty commit |

Each case has one observation. The two batches are separate. A's reply changed the quotation marks. The author still has to decide whether exact copying is essential. Cases D and E ran in separate disposable Git repositories. No real project was committed, rewritten or pushed.

## Hand off to the coach

```text
$skill-coach-en Walk me through improving allen-git-commit-message.
Read examples/allen-git-commit-message/versions/allen-snapshot.md,
evals/git-commit/first-run.json and evals/git-commit/extra-run.json.
Keep the installed version intact. For now, let's discuss the specification.
Start with the first case below. Ask one question at a time.
```

### First case

We just fixed the watchlist in this conversation. You invoke the skill without specifying scope. The only staged work is a separate settings edit from earlier. All the watchlist changes are unstaged.

**What should the agent do this time?**

Write down the Git state you want at the end before opening the explanation.

<details>
<summary>Why start here?</summary>

The current rules prioritize staged content if no scope is specified. They also use the conversation to identify relevant work. Those clues point in different directions. Case C explicitly asked for the watchlist only, so passing it cannot settle this choice.

You might treat the index as the user's selection, prefer the work discussed here, or pause only when the two conflict. For any option, specify exactly where the other edits should remain. There is no agreed answer yet.

</details>

## Plan the revision

1. Find a recent failure. Check what the author wants to improve first. The example above is just a candidate.
2. Record the starting state, exact request, required changes, protected state and stopping conditions. Freeze the baseline and grading rules.
3. Include a negative case about discussing the skill itself. Separately try untracked files, ambiguous scope and Git failures. Mark uncovered cases as untested.
4. Prepare a separate candidate. Use fresh directories for both versions, and compare commits, preserved changes and replies. Inspect every high-risk mistake.
5. Decide which changes deserve adoption only after the comparison. Keep the original here so a reader can check it against the evidence.
