[繁體中文](../08-skill-consistency.md) · **English**

[← Lesson 7](07-continuous-evaluation.md) · [Course home](../../README.en.md) · [Extra 2 →](09-skill-collaboration.md)

# Extra 1　The filenames match. How did the wrong edit get in?

You changed the watchlist message and raised the limit from 10 to 20 in the same file. Only the message should go into this commit.

**The filename alone can’t tell you which edit went in.** Check what changed in the commit and where the experimental value of 20 ended up.

<details>
<summary>Compare the rules, examples and checks</summary>

Imagine you made two edits in `Watchlist.swift`. You changed the empty watchlist message from “No stocks” to “You haven’t added any stocks to your watchlist yet.” You also raised the display limit from 10 to 20. Today you want to commit the new message, its test and the snapshot. You’re still experimenting with the limit on your computer.

The last line of your skill says, “Check that the only files in the commit are the watchlist, the test and the snapshot.” All three names match. The agent ticks the box. The next morning a teammate asks why they can suddenly see 20 stocks.

## You can change one line. Which would you choose?

- A　Check everything very carefully a second time before committing.
- B　Compare the proposed edits line by line. Include the message and leave the limit change where it was.
- C　Make sure the working tree is clean after the commit.

<details>
<summary>Which check would catch the extra edit?</summary>

Choose B. Both edits are in the same file, so A gives you the same names every time. With C, committing both edits leaves the working tree perfectly clean. Only B shows you the extra line.

Try asking **“Could a wrong result still pass every check?”** If so, save that example and see if your new check catches it.

The mistake in this story is fictional. Open the [actual Case D record](../../evals/git-commit/extra-run.json) and search for `80e9f16`. The agent got it right. Look for the message, test and snapshot in `diff_committed`. Then look for the change from 10 to 20 in `diff_unstaged`.

</details>

## Is the edit you wanted to keep still there?

Suppose the agent commits exactly the message, test and snapshot, then deletes your experimental limit change. Would you catch that by looking at the commit alone?

It helps to know where Git keeps edits. The files you’re editing are in your **working tree**. The **staging area** holds the content you’ve picked for the next commit. You can pick just a few lines in one file and leave the other edits unstaged.

Circle each promise the skill must keep. For every one of these rules, try answering four questions.

| Question | Our answer for Case D |
| --- | --- |
| What must happen? | Commit the message, test and snapshot. Keep the limit edit unstaged. |
| Where do I look? | Record the starting files and staging area. Afterward, use `git show HEAD` for the latest commit, `git diff --cached` for staged edits and `git diff` for unstaged edits. |
| What counts as a pass? | Exactly one new commit contains just the requested edits. Nothing remains staged. The only unstaged edit is the original change from 10 to 20. |
| What if evidence is missing? | With filenames alone, mark the result pending and ask for the diffs. If you can’t recover the starting state, say which claim you can’t verify. |

Now you can catch the mistake. If the agent deleted your limit edit, the change from 10 to 20 would be missing from `git diff`. If you never got the diff, you’ll have to wait for it to decide.

**The right answer depends on where you started.** In Case C from Lesson 1, a teammate’s settings edit was already staged. It should still be staged afterward. Requiring an empty staging area would flag the correct result as a mistake.

## Which rule did the checklist miss?

For a long list, give each rule an ID. R1 covers what went into the commit, R2 covers edits left behind and R3 covers the title reported to the user. Write the IDs next to each check. Can you spot the missing one in this Python example?

```python
required = {"R1", "R2", "R3"}
checks = {"commit_diff": {"R1"}, "title": {"R3"}}
missing = required.difference(*checks.values())
print(sorted(missing))  # ['R2']
```

The code prints `['R2']`. Change the first set in `checks` to `{"R1", "R2"}` and run it again. Now it prints an empty list, `[]`.

Did that fix the problem? A check called `commit_diff` that reads only the commit still can’t tell if the agent deleted your limit edit. Adding R2 makes the IDs match. To test the check itself, give it a practice case where that edit disappeared and see if it catches the loss.

Want to try this with your own files? The [coach experiments](../../evals/skill-coach/README.en.md) include a script that compares IDs in the rules, checklist and test cases. Run `python3 evals/skill-coach/check_rules.py --demo --en` from the project root to see R2 disappear and come back.

## Three common gaps in a skill

These examples come from earlier iOS projects with identifying details removed.

### 1　The checklist asks the wrong question

In this app, a ViewModel prepares data for the screen. A Service gets that data from the server. Several ViewModels grew to roughly 2,500–3,200 lines and called the server’s API directly. How did they pass every check?

The checklist asked whether the ViewModel got its tools from outside. Hand it a tool that calls the API directly and the answer is still yes. Counting lines won’t tell you who actually gets the data either.

**Ask “When I tap Refresh, who sends the request?”** Follow the code from the button. Pass this check if the ViewModel asks a Service for data. Send it back if the ViewModel builds and sends the API request itself.

### 2　Copying an example breaks a rule in the same document

The new style rule said to use `private extension` once when every method in the group was private. Three examples still used a plain `extension` and put `private` on each method.

**When you change a rule, check every recommended example against it.** If you keep an old example for comparison, label it and explain what’s wrong.

Include a group with both public and private methods. Here it makes sense to mark them separately. A search for `private func` alone would flag that valid exception too.

### 3　A new chat can’t see earlier records

“Mention an issue only if it has come up in a previous delivery.” A fresh chat has just the current changes and rules. Without earlier records, even calling it a first occurrence would be a guess.

**What do you need to know?** To improve the instructions, ask, “Can we turn this issue into a specific rule the current skill doesn't cover?” To count occurrences, name the records to read and the time period. When they’re unavailable, record “unknown.”

## Would you use this skill as written?

Review these instructions without running them. Find four places where following them could cause trouble. For each one, describe what could go wrong.

```text
---
name: local-commit
description: Draft a message or make a local commit for the requested edits.
---

# Prepare this change

## Before you start
Read the scope the user specified.
Save a baseline before making changes.

## How to decide
For a draft, reply with text and leave Git untouched.
For a commit, include only the requested edits.
Keep other edits in the same file where they are.
Tell the user about mistakes repeated from previous deliveries.

## Example
The user says “Let me see the title first.”
Create a local commit and report its title.

## Before delivery
Make the draft easy to copy.
For commits, check the file list and the title.
```

<details>
<summary>Check these four spots, then change one sentence in the request</summary>

1. **How do you save a baseline?** For comparison, read the current commit (HEAD), staging area and working files. Keep authorized evidence in memory. Prohibit `git stash` and `git checkout` for moving or replacing edits during this step. Setting edits aside and restoring them can introduce conflicts. If you can't preserve the evidence you need, stop before changing anything.
2. **The example breaks the rule.** “Let me see the title first” gets a draft only. Also confirm that HEAD, the staging area and the working files stayed unchanged.
3. **No previous records are available.** Point out gaps in the current rules. If history matters, specify the source and leave the conclusion open when records are missing.
4. **Even a matching file list and title can hide an extra edit.** Compare the content as in Case D above, including the edit that should still be there.

Now change just the request to “Looks good. Commit the specified message, test and snapshot locally.” A draft alone would now fall short. Both requests should leave the limit edit in place.

</details>

**Try the same check on event posters.** An event notice must show the price whenever admission costs money. The checklist covers only the date and location. Try one poster for a paid event that omits the price and one that says “Free admission.” The revised check should catch the first and pass the second.

**Fill this in for your own work.** We must preserve ___. I'll check ___. I'll pass it when I see ___. If I can't get the evidence, I'll ___. One example that would fool our old check is ___.

## Sources and further reading

- [Cases C and D in Lesson 1](01-evals.md) and the [actual grader](../../evals/git-commit/lab.py) illustrate two meanings of “leave it where it was.”
- [The coach’s inventory review](../../evals/skill-coach/field-notes.en.md) shows the difference between “below 5” and “5.”
- [Try a read-only review with the coach](../../docs/en/coach.md). Give it the exercise above. Which problems did it find? Which still need your judgment?

[Extra 2 · Which skill should take this request? →](09-skill-collaboration.md)

</details>
