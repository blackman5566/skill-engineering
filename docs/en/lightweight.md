[繁體中文](../lightweight.md) · **English**

[Course home](../../README.en.md)

# Draft a commit message

You’ve updated the watchlist screen and want a teammate to see at a glance what changed. Try this in chat. You won’t need to install anything or open Git.

## Paste this into a new chat

The first three lines tell the AI what to do, how to format the result and where to stop. Next time, replace only the notes under “Changes.”

```text
Draft a Git commit message using only the changes I list below.
Write a one-line title, then group the edits into a numbered list with one item per feature.
Reply with the draft only, without reading or writing files or running commands.

Changes
The empty watchlist now says “No stocks added to your watchlist yet” in place of “No stocks yet”.
I updated the text in the sample screen and the test to match.
```

## Check for extra claims

Here’s one draft you could use.

```text
Change the empty watchlist message to “No stocks added to your watchlist yet”

1. Replace “No stocks yet” and update the sample screen and test to match.
```

**Can you trace every claim in the draft back to your notes?** You said you updated the test. If the draft says “All tests passed,” delete that claim.

**You now have a first set of rules.** For meeting notes, you could try “List the action items from my notes, one per line. Leave the owner blank if the notes don’t name one.”
