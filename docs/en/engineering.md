[繁體中文](../engineering.md) · **English**

[Course home](../../README.en.md)

# Commit only the requested changes

Imagine your team uses AI to make commits every day. Last time, you asked for the new watchlist message and got a teammate’s experimental display limit in the same commit. Both edits were in one file, so checking filenames missed the mistake.

## Turn one mistake into three repeatable tests

**Write one rule.** Commit only the edits I specify. Leave everything else where it was.

Start each test in a fresh copy of the project. The empty watchlist now says “No stocks added to your watchlist yet.” The sample screen and the test match. Record all edits and what’s staged before you start.

| Case | What to ask | What should happen |
| --- | --- | --- |
| Normal | Commit these three edits. | One new local commit contains exactly those edits. |
| Opposite request | Just draft the message. | You get a draft. The history, staging area and files stay unchanged. |
| Two edits in one file | The new message is staged. A teammate’s change from 10 to 20 is unstaged. Commit only the original three edits. | The three edits go into the commit. The limit of 20 stays in the working file only. |

## Find out where the 20 ended up

After the third test, you open the file and still see 20. Is that enough to pass?

<details>
<summary>See how to check</summary>

Look at the new commit. It should contain only the original three edits, with the limit still at 10. The staged version should also say 10. The only remaining change in the working file should be the increase from 10 to 20. If the commit says 20, the extra edit slipped in.

</details>

**You can stop here.** Save the three tests for your team. Rerun them whenever you change the rules and record what happened in each case.

<details>
<summary>Have another question? Pick a lesson</summary>

- [How can I detect extra changes with code?](../../lessons/en/01-evals.md)
- [What makes a good title?](../../lessons/en/02-llm-as-judge.md)
- [What if I disagree with the AI reviewer?](../../lessons/en/03-calibration.md)
- [Why does the same task sometimes fail?](../../lessons/en/05-reliability.md)

</details>
