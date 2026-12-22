[繁體中文](../09-skill-collaboration.md) · **English**

[← Extra 1](08-skill-consistency.md) · [Course home](../../README.en.md) · [Work with the coach →](../../docs/en/coach.md)

# Extra 2　Which skill should take this request?

“Show me a preview” and “Build this in the app” can come with exactly the same login screen design.

**Choose a skill based on the requested result.** The image alone doesn’t tell you whether you can edit the project files.

<details>
<summary>Test which skill handles each request</summary>

Imagine you attach a mockup and say, “Make the login screen look like this. Don't commit yet.” The screen looks good. Then you open Git. There’s a new commit, and it includes a shortcut developers use to skip login and preview the screen.

You have two skills installed, Feature Delivery and Design Preview. Did Design Preview add that shortcut? Think about what you can tell from Git alone.

## What do you know for sure?

Both skills say, “Use when given a feature request and a mockup.” All you have is those two descriptions and the changes in this commit. What can you conclude?

- A　Design Preview definitely took over.
- B　Both descriptions fit. The commit exceeded the request. We still need to check which skills ran.
- C　Removing Design Preview will guarantee there is no commit next time.

<details>
<summary>You can see the mistake. Can you tell who made it?</summary>

Choose B. Both skills mention mockups, so either could fit. Even if Feature Delivery ran alone, its instructions could include “commit when done.”

Record two findings so the next reviewer knows what to investigate.

- **Did the agent follow the request?** No. The user said to hold off, and Git shows a new commit.
- **Which skill did the system select?** Unknown. Check the record of which skills the system selected and loaded for this run.

</details>

## Decide who does what

Now add a third skill, Git Assistant. The same picture could serve several purposes. Start with what the user wants to receive, then decide which skill takes the lead and how much it may change.

| Job | Who takes it? | Where do they stop? |
| --- | --- | --- |
| Integrate a design into an existing app | Feature Delivery, with style and architecture guidance as needed. | Change only the requested feature. Stop after reporting the checks unless the user requested a commit. |
| Show how a design would look | Design Preview, working in a designated space for mockups. | Leave the app alone. Add no entry point to it and make no commit. |
| Prepare existing changes for Git | Git Assistant, after distinguishing a draft from a local commit. | Return text for a draft. Commit only on request and after checking the scope. |

Your team might get by with one skill. Several can also work together. Feature Delivery can decide which lines to edit, and the style guide can cover how to write them. Even if Git Assistant helps out, the user’s “don’t commit yet” still applies.

## Four ways skills can get in each other’s way

These examples come from development work with identifying details removed. Try a fix of your own after reading each problem.

### 1　Does a mockup always mean the user wants a preview?

“Build this login screen from the mockup” sometimes changed the actual screen. Other times a debug shortcut appeared. Look at each skill’s `description`, the field that says when to use it. Both mention requests and pictures. Neither says where the result belongs.

**Describe the intended use.** Send requests to integrate a screen into the app to Feature Delivery. Send standalone mockups to Design Preview. If it’s unclear, ask “Should this go into the app or would you like a separate preview first?” Wait for an answer before editing.

Remove retired workflows from the available choices. Even when the right skill runs, check for unexpected shortcuts and commits.

### 2　Do tests qualify for an exception?

Imagine an old style guide that bans new Swift `protocol` declarations. The architecture guide allows one to swap in a fake service so tests can use sample data without contacting a real server. The architecture skill also reads the style guide. Which rule applies?

**Assign each decision to one guide.** Let the architecture guide decide when to add a `protocol`. Leave the details of how to write it to the style guide. Document the testing exception in both places.

Try two reasons. “We need to substitute a fake service in tests” explains the need. “It looks clever” doesn’t. If both guides already discourage only needless additions, they agree on this point.

### 3　The link works. Why did the check get skipped?

“Follow Section 2 of the delivery skill for verification.” Someone inserted a section near the top. Now Section 2 explains how to select a screen. The link still opens, but following it skips the pre-commit check.

**Name the document, the heading and the decision you need.** Try “Use ‘Pre-commit checks’ in the delivery guide to identify the edits approved for this commit.” After a revision, check that the heading still exists and the text still answers that question. If you can’t find the answer, pause the affected step.

### 4　Why did a one-line edit change the whole file?

The user wants a new login error message. Feature Delivery limits edits to that sentence, while the style guide calls for a full file cleanup. Even if the app builds, a reviewer now has to find one sentence in hundreds of changed lines.

**Let Feature Delivery set the scope.** Apply style rules only to the parts added or rewritten for this task. Suggest other cleanup separately. Compare the starting and final diffs to confirm that earlier edits survived and no unrelated formatting slipped in.

## Your turn. Rewrite three skill descriptions

A user attaches a mockup and says, “Integrate this login screen into the existing app. Don't commit yet.” Which two descriptions fit? Add one sentence to each `description` explaining when to hand the job to the other skill. Then consider the third one. Is seeing the word “commit” enough to act?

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

Now try “Can you make this?” with just the picture. If there are no other clues, ask whether the user wants integration or a preview. Then ask for a preview only. If the rewrite always picks A, it’s also taking work that belongs to B.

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

**Does adding a skill make a difference?** Try the first case with A alone, then make B available too. For the second case, start with B alone, then add A. Keep everything else fixed. Repeat each setup and keep every attempt.

**Did rewriting the descriptions help?** Keep the available skills the same, change only the descriptions and repeat the same cases.

For each attempt, record the request, available skills and versions, which skills loaded, the actions taken and the before-and-after diffs. Here’s how to interpret partial records.

- **You only have the outcome.** Judge whether the agent did what the user asked. Mark automatic selection **untested** if the tool can’t do it, or **unknown** if it can but you lack a selection record.
- **The agent read both A and B.** A could have consulted B’s instructions. Check the selection record before concluding that the system picked both independently.
- **The files look identical afterward.** The agent could have written to a file and then restored it. Check the operation log to rule out temporary writes.

**Try this with meeting notes.** “Summarize today's action items. Don't notify anyone yet.” Both a meeting skill and a reminder skill mention action items. Once you get a draft, which log would you check to find out whether any notifications went out?

**Fill this in for your own work.** ___ takes this request. ___ can help. ___ sets the scope. Ask first when ___. Check ___ to see which skills loaded and ___ to see what actually happened.

## Sources and further reading

- [Three comparisons from Lesson 4](04-baseline.md) separate explicit invocation, automatic selection and a change in wording.
- [The coach scenarios](../../evals/skill-coach/README.en.md) include a request that should leave the coach idle.
- [Git skill redesign exercise](../../examples/allen-git-commit-message/README.en.md). What would you do if the staging area and the conversation pointed to different tasks?

[Work with the coach on your own case →](../../docs/en/coach.md)

</details>
