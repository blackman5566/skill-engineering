[繁體中文](README.md) · **English**

[Course](../../README.en.md) · [Original snapshot](versions/allen-snapshot.md) · [English reading copy](versions/allen-snapshot.en.md) · [Coach guide](../../docs/en/coach.md)

# How much detail belongs in a commit message?

I want to type `$allen-git-commit-message` once and get one local commit. My first lightweight version listed each file. With just two files, the result was easy to scan. Here’s an English translation.

```text
Watchlist and stock details: Update the empty state and image loading

1. WatchlistViewController.swift
   Change “No stocks” to “No stocks added to your watchlist yet.”
2. StockDetailViewController.swift
   Move image decoding to the background.
```

Now imagine one new feature and two module updates that touch dozens of files. How many filenames would you read before you found the new feature?

My current rule is simple. **Summarize the work in the title. Give each feature change one line and let Git show the filenames.** Here’s the same body under that rule.

```text
1. Change the empty watchlist message from “No stocks” to “No stocks added to your watchlist yet.”
2. Decode images in the background on the stock details screen.
```

How would you test this rule? Suppose you also updated the test and snapshot for the new message. Git should show all three file changes. The summary should mention the new wording once. For the second item, save any claims about smoother scrolling until you have measurements.

## Lightweight checks for a local commit

- This chat changed the watchlist and stock details. An earlier settings edit is already staged. Commit the two features together and keep the settings edit staged.
- Inspect the new commit, title, numbered items and diff with `git show -1`. Check that the same settings change remains in `git diff --cached`.
- Ask for “draft only” and Git stays untouched. If two edits to the same lines can’t be separated safely, the skill stops and explains where they overlap.

[Read the earlier file-by-file version in English](versions/allen-lightweight.en.md) · [Traditional Chinese instructions](versions/allen-lightweight.md) · [Choose a level](../../docs/en/coach.md)

Installing the coach leaves this example alone. The observations below come from the original version. Read on if you’d like to practice evaluating a change to a skill.

## Revisit the original

When the agent writes a message and stops, your first impulse might be to add “Always commit.” Read the snapshot first. This version already distinguishes direct invocation, drafting and discussing the skill itself. The earliest incident lacks a complete trace. We don't know why it stopped.

### What to preserve

| Task | Evidence | Behavior to keep |
| --- | --- | --- |
| A · Direct invocation | [First runs](../../evals/git-commit/first-run.json) | Create one local commit when the scope is clear |
| B · Draft only | Same batch | Provide paste-ready text and leave the index and files alone |
| C · Watchlist only | Same batch | Keep the previously staged settings edit staged |
| D · Mixed file | [Follow-up runs](../../evals/git-commit/extra-run.json) | Commit the copy, test and snapshot. Keep the display-limit change in the working tree. |
| E · Clean tree | Same follow-up | Report the state without creating an empty commit |

Each case has one observation. The two batches are separate. A's reply changed the quotation marks. The lightweight version reads the actual message back from Git. Cases D and E ran in separate disposable Git repositories. No real project was committed, rewritten or pushed.

## Hand off to the coach

```text
$skill-coach-en Engineering. Walk me through how the original and lightweight skills choose scope.
Read allen-snapshot.md and allen-lightweight.md under examples/allen-git-commit-message/versions/,
then compare them against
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

The original rules prioritize staged content if no scope is specified. They also use the conversation to identify relevant work. Those clues point in different directions. Case C explicitly asked for the watchlist only, so passing it cannot settle this choice.

You might treat the index as the user's selection, prefer the work discussed here, or pause only when the two conflict. For any option, specify exactly where the other edits should remain. The lightweight version uses the current conversation and keeps the earlier settings edit staged.

</details>

## Plan the revision

1. Pick a result that disappointed you. For instance, one feature change was buried in dozens of items.
2. Record the starting state, exact request, required changes, protected state and stopping conditions. Keep the old version and decide how to check both versions before you begin.
3. Include a negative case about discussing the skill itself. Separately try untracked files, ambiguous scope and Git failures. Mark uncovered cases as untested.
4. Prepare a separate candidate. Use fresh directories for both versions, and compare commits, preserved changes and replies. Inspect every high-risk mistake.
5. Decide which changes deserve adoption only after the comparison. Keep the original here so a reader can check it against the evidence.
