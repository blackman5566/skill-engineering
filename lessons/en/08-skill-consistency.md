[繁體中文](../08-skill-consistency.md) · **English**

[← Lesson 7](07-continuous-evaluation.md) · [Course home](../../README.en.md) · [Extra 2 →](09-skill-collaboration.md)

# Extra 1　The agent followed the rules. Why did it commit the wrong change?

Remember the watchlist? You changed the message people see when their list is empty. You also raised the display limit from 10 to 20. Both edits live in `Watchlist.swift`. The message ships today. You're still trying out the new limit.

Imagine the last line of your skill says, “Check that the only files in the commit are the watchlist, the test and the snapshot.” All three names match. The agent ticks the box. The next morning a teammate asks why they can suddenly see 20 stocks.

## Pick an answer first

You can change one line. Which would you choose?

- A　Check everything very carefully a second time before committing.
- B　Compare the proposed edits line by line. Include the message and leave the limit change where it was.
- C　Make sure the working tree is clean after the commit.

<details>
<summary>Try all three on a commit that includes the limit change</summary>

I'd choose B. Checking the filenames again in A gives you the same three names. C is even trickier. Commit both edits and the working tree looks perfectly clean. **Make a deliberately wrong result and see if it can tick every box.**

The failure in this story is fictional. Open the [actual Case D record](../../evals/git-commit/extra-run.json) and search for `80e9f16`. The message, test and snapshot went into the commit. The change from 10 to 20 was still in `diff_unstaged`, just as requested.

</details>

## Follow a rule all the way to the evidence

I circle every promise the skill has to keep. For each one, I ask a teammate to show me where they'd look before handing the work over. Try filling in this table.

| Question | Our answer for Case D |
| --- | --- |
| What must happen? | Commit the message, test and snapshot. Keep the limit edit in the same file unstaged. |
| What evidence will we use? | The starting files and staging area, the actual commit diff, and the final staged and unstaged changes. |
| What counts as a pass? | The new commit contains exactly the requested edits. No changes remain staged. The only edit left in the working tree is the original change from 10 to 20. |
| What if evidence is missing? | With filenames alone, mark the result pending and ask for the diffs. If you can't recover the starting state, say which claim you can't verify. |

That final check is specific to D. In Case C from Lesson 1, a teammate's settings edit was already staged. It should still be staged when you're done.

For a longer list, label each rule and record which rules each check covers. Say R1 covers commit scope, R2 covers the edits left behind and R3 covers the reported title. A few lines of Python can tell you which rule is missing.

```python
required = {"R1", "R2", "R3"}
checks = {"commit_diff": {"R1"}, "title": {"R3"}}
missing = required.difference(*checks.values())
print(sorted(missing))  # ['R2']
```

Try changing the first set in `checks` to `{"R1", "R2"}`. No label is missing anymore. But a check that only reads the commit still can't tell if someone deleted the edit left in the working tree. The code spots gaps in the list. To test the check itself, give it a case where that edit disappeared and see if it catches the loss.

Want to try this with your own files? The [coach experiments](../../evals/skill-coach/README.en.md) include a script that compares IDs in the rules, checklist and test cases. Run `python3 evals/skill-coach/check_rules.py --demo --en` from the project root to see R2 disappear and come back.

## Three ways a skill can trip you up

These examples reconstruct earlier rules from iOS projects with identifying details removed. Think of a ViewModel as the person who gets data ready for the screen. A Service handles the conversation with the server.

### 1　A rule nobody checks

**What happened.** Several ViewModels grew to roughly 2,500–3,200 lines and called the API directly. Every item on the delivery checklist passed.

**Why.** The instructions said to get data through a Service. The checklist only asked whether the ViewModel received its dependencies from outside. You could hand it an API client directly and pass that check.

**Smallest fix.** Add one check. “Start at the Refresh button and follow the call until you find who sends the request.” Pass this check if the ViewModel asks a Service for ready-to-use data. Send it back if the ViewModel builds and sends the API request itself. Counting lines alone can't settle that question.

### 2　Two answers in the same document

**What happened.** The new style rule said to use `private extension` when every method in the group was private. Three examples still used a plain `extension` and put `private` on each method.

**Why.** Someone updated the rule and missed the examples. A teammate copying a sample would fail a review against that very same document.

**Smallest fix.** Check every recommended example against the new rule. Label any old pattern you keep as a counterexample. Include a group of methods with mixed access levels so people see when individual modifiers still make sense. A search for `private func` alone would flag that valid exception too.

### 3　A rule that depends on a memory nobody supplied

**What happened.** “Mention an issue only if it has come up in a previous delivery.” A fresh chat has the current changes and rules. That's it.

**Why.** Without earlier records, how could the agent know how often it happened? Even calling it a first occurrence would be a guess.

**Smallest fix.** If you want to improve your instructions, ask, “Can we turn this issue into a specific rule the current skill doesn't cover?” If you need a count, name the records to read and the time period. When they're unavailable, record “unknown.”

## Your turn. Would you use this skill as written?

Treat this as a document to review on paper. Find four places where following it could cause trouble. For each one, describe what could go wrong.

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
<summary>Compare four findings, then change one sentence to reverse the decision</summary>

1. **The baseline step leaves the method open.** For comparison, read the starting HEAD, staging area and working files. Keep authorized evidence in memory. Prohibit `git stash` and `git checkout` for moving or replacing edits during this step. Setting edits aside and restoring them can introduce conflicts. If you can't preserve the evidence you need, stop before changing anything.
2. **The example breaks the rule.** “Let me see the title first” gets a draft only. Also confirm that HEAD, the staging area and the working files stayed unchanged.
3. **No previous records are available.** Point out gaps in the current rules. If history matters, specify the source and leave the conclusion open when records are missing.
4. **The list only checks filenames.** Compare the content as in Case D above, including the edit that should still be there.

Now change just the request to “Looks good. Commit the specified message, test and snapshot locally.” A draft alone would now fall short. Both requests should leave the limit edit in place.

</details>

**Try another domain.** An event notice must show the price whenever admission costs money. The checklist covers only the date and location. Try one poster for a paid event that omits the price and one that says “Free admission.” The revised check should catch the first and pass the second.

**Keep a note.** We must preserve ___. I'll check ___. I'll pass it when I see ___. If I can't get the evidence, I'll ___. One example that would fool our old check is ___.

## Sources and further reading

- [Cases C and D in Lesson 1](01-evals.md) and the [actual grader](../../evals/git-commit/lab.py) illustrate two meanings of “leave it where it was.”
- [The coach’s inventory review](../../evals/skill-coach/field-notes.en.md) shows the difference between “below 5” and “5.”
- [Try a read-only review with the coach](../../docs/en/coach.md). Give it the exercise above. Which problems did it find? Which still need your judgment?

[Extra 2 · Which skill should take this request? →](09-skill-collaboration.md)
