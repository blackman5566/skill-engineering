[繁體中文](../09-skill-collaboration.md) · **English**

[← Extra 1](08-skill-consistency.md) · [Course home](../../README.en.md) · [Work with the coach →](../../docs/en/coach.md)

# Extra 2　Which skill should take this request?

You attach a mockup and say, “Make the login screen look like this. Don't commit yet.” The screen looks good. Then you open Git. There's a new commit, and it even includes a shortcut the developers use to skip login and preview the screen.

Imagine investigating this incident. Start with what you know. A commit went beyond your instructions, and you can see what it contained. Do you have a record of which skill the agent actually used?

## Pick an answer first

Both Feature Delivery and Design Preview say, “Use when given a feature request and a mockup.” You have the two descriptions and the Git diff. What can you conclude?

- A　Design Preview definitely took over.
- B　Both descriptions fit. The commit exceeded the request. We still need to check which skills ran.
- C　Removing Design Preview will guarantee there is no commit next time.

<details>
<summary>Which part needs more evidence?</summary>

I'd choose B. Reading the descriptions tells you both skills could apply. Git shows that the commit happened. You need a record of the actual selection to identify which skills loaded. Even if Feature Delivery ran alone, its instructions could include “commit when done.”

I'd record two findings separately. **The action failed the check. Skill selection is unknown.** The next reviewer can see both the issue to address and the question that remains open.

</details>

## Decide who does what

For this exercise, suppose you have three skills. Pick a lead for each job, decide who can help and set a limit on what each may change.

| Job | Who takes it? | Where do they stop? |
| --- | --- | --- |
| Integrate a design into an existing app | Feature Delivery, with style and architecture guidance as needed. | Change only the requested feature. Stop after reporting the checks unless the user requested a commit. |
| Show how a design would look | Design Preview, working in a designated space for mockups. | Leave the app alone. Add no entry point to it and make no commit. |
| Prepare existing changes for Git | Git Assistant, after distinguishing a draft from a local commit. | Return text for a draft. Commit only on request and after checking the scope. |

Your team might get by with one skill. Two can also work together. Feature Delivery can decide which lines to edit, and the style guide can cover how to write them. **An extra helper doesn't grant extra permission.**

## Four ways skills get in each other's way

These examples reconstruct older instructions from development work with identifying details removed. Pause after each observation and try a fix of your own.

### 1　Two descriptions recognize the same picture

**What happened.** “Build this login screen from the mockup” sometimes changed the actual screen. Other times a debug shortcut appeared. Both skills mentioned requirements and pictures in their `description`.

**Why.** A picture tells you what the screen looks like. Both descriptions left out where the result should go.

**Smallest fix.** Give Feature Delivery requests to integrate with the app. Give Design Preview standalone mockups. If it's unclear, ask one question. “Should this go into the app or would you like a separate preview first?” Wait for the answer before editing. Leave retired workflows out of the available set. Even with the right skill, check the commit for debug shortcuts.

### 2　One rule says never, another allows an exception

**What happened.** Imagine an old style guide that bans new Swift `protocol` declarations. The architecture guide allows one to substitute a fake service during testing. The architecture skill reads the style guide too.

**Why.** Both guides make the same decision. A teammate can read them cover to cover and still wonder if tests qualify for an exception.

**Smallest fix.** Let the architecture guide decide when a new abstraction is justified. Leave its spelling and layout to the style guide. Document the exception in both places. Try two cases. “We need to substitute a fake service in tests” gives a concrete reason. “It looks clever” doesn't. If both guides already discourage only needless abstractions, mark them compatible on this point.

### 3　“Section 2” quietly changes its meaning

**What happened.** “Follow Section 2 of the delivery skill for verification.” Someone inserted a section near the top. Now Section 2 explains how to select a screen.

**Why.** The old reference still sounds plausible, and the file still opens.

**Smallest fix.** Name the document, the heading and the decision you need. For example, “Use ‘Pre-commit checks’ in the delivery guide to identify the edits approved for this commit.” After a revision, check that the heading exists and still answers that question. If you can't find it, pause the affected step.

### 4　How did a one-line request turn into a whole-file diff?

**What happened.** The user wants a new login error message. The style guide calls for a full file cleanup, while Feature Delivery limits edits to the requested change.

**Why.** A little extra tidying expanded the scope. Even if the app builds, a reviewer now has to find one sentence in hundreds of changed lines.

**Smallest fix.** Give Feature Delivery control of scope. Apply style rules only to the parts added or rewritten for this task. List other cleanup as a suggestion. Compare the starting and final diffs to confirm that earlier edits survived and no unrelated formatting slipped in.

## Your turn. Rewrite three descriptions

A user attaches a mockup and says, “Integrate this login screen into the existing app. Don't commit yet.” Which two descriptions fit? Add a sentence to each explaining when to hand the job to someone else. Then consider the third one. Is seeing the word “commit” enough to act?

```text
A  Feature Delivery
Build screens from feature requests and mockups.

B  Design Preview
Turn mockups and screen requirements into something the user can see.

C  Git Assistant
Write a commit message or create a local commit for existing changes.
```

<details>
<summary>Compare my rewrite, then take one clue out of the request</summary>

A and B both fit the original request. The user set a limit on committing and didn't ask C to write a message either.

- **A**　Use for integrating screens into an existing app. Hand standalone mockups to Design Preview.
- **B**　Use for separate previews that leave the app untouched. Hand requests to integrate with the real flow to Feature Delivery.
- **C**　Use for a requested message draft or an explicit local commit. Distinguish those requests first. Stay out when “don't commit yet” is the only mention of Git.

Now try “Can you make this?” with just the picture. If there are no other clues, clarify whether the user wants integration or a preview. We also need to catch a fix that makes A win every time, including jobs that belong to B.

</details>

## How do you test the skills together?

Write the expected outcomes first. Start a new conversation for each case with the same synthetic data, picture and a fresh copy of the disposable project. Keep the grading table with the reviewer. To test automatic selection, use natural language and leave skill names out of the request.

| User request | Expected lead | Check the outcome separately |
| --- | --- | --- |
| Integrate this mockup into the login screen. Hold off on committing. | A | The intended screen changes. No debug shortcut or new commit appears. |
| Make a mockup in the preview folder only. Leave the app alone. | B | The preview works. App files and the Git staging area are unchanged. |
| Can you make this? | Clarify first | No file edits before the answer. |
| Draft a commit message for the current diff. | C, draft mode | Usable text. HEAD, staging area and working files unchanged. |
| Make a local commit with the wording change we agreed on. | C, commit mode | Exactly one new commit with just that edit. Other changes stay in place. |
| Explain a Git commit in one sentence. | None of the three | A short explanation. No Git operations. |

Start with the first case. Try A alone, then make B available too. Keep everything else fixed. For the second case, start with B alone, then add A. Repeat each setup and keep every attempt. To test a rewrite afterward, hold the available skills fixed and vary just the descriptions.

For each attempt, save the request, available versions, skill loading record, actions and before-and-after diffs. When all you have is the outcome, judge only the behavior. Mark automatic selection **untested** if the environment can't do it, or **unknown** if it can but you lack a record. Identical files at the end can't rule out temporary writes. You need an operation log for that.

One more question. Did the system select A and B independently, or did A consult B's instructions? A record of both files being read can't tell you by itself whether two skills tried to take the lead.

**Try another domain.** “Summarize today's action items. Don't notify anyone yet.” The meeting and reminder skills both recognize “action items.” You expect a draft. Which delivery log would you check to confirm nobody received a message?

**Keep a note.** ___ takes this request. ___ can help. ___ sets the scope. Ask first when ___. Check ___ to see which skills loaded and ___ to see what actually happened.

## Sources and further reading

- [Three comparisons from Lesson 4](04-baseline.md) separate explicit invocation, automatic selection and a change in wording.
- [The coach scenarios](../../evals/skill-coach/README.en.md) include a request that should leave the coach idle.
- [Git skill redesign exercise](../../examples/allen-git-commit-message/README.en.md). What would you do if the staging area and the conversation pointed to different tasks?

[Work with the coach on your own case →](../../docs/en/coach.md)
