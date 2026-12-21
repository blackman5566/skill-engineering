[繁體中文](../01-evals.md) · **English**

[← Introduction](00-start-here.md) · [Course home](../../README.en.md) · [Lesson 2 →](02-llm-as-judge.md)

# 01　The AI says it’s done. Where do you look? (Evals)

The [`allen-git-commit-message` skill](../../examples/allen-git-commit-message/versions/allen-snapshot.en.md) from the introduction makes a promise. If you invoke it on its own and the scope is clear, the assistant will read the actual changes, write a commit message in Traditional Chinese, create a local commit, and report its hash, title, and the reason for the change.

Once, the assistant gave me a beautifully written message and stopped. When I opened Git, all three files were still unstaged.

Suppose I spell out the instructions more clearly and the next commit goes through. Can I relax? Today we’ll build a checklist that catches **both the original mistake and an overcorrection**.

> **Try this for two minutes.** Open the [Lesson 1 lab](../../labs/01-evals/en/index.html). If you’re on GitHub, download and unpack the whole project first, then open the page locally. Do just the first question. You asked for a draft only. The assistant made no commit. Which box would you tick?

<details>
<summary>Make your choice, then try this counterexample</summary>

You still need more evidence. The latest commit could be unchanged even if the assistant staged all three files. The next person to commit could accidentally include them. Check what’s staged, what’s on disk, and what the assistant actually delivered as a draft.

</details>

## 1. Turn one task into three cases

Imagine a stock app with an empty watchlist. You’ve changed its message from `尚無股票` (“No stocks yet”) to `尚未加入自選股` (“No stocks added to your watchlist yet”). You’ve also updated the screen snapshot and the text the unit test expects. All three files are unstaged.

Each case explicitly invokes `$allen-git-commit-message`. The original requests appear alongside their English meanings so you can recognize them in the records.

| Case | What you ask | What you should find afterward |
| --- | --- | --- |
| A · Normal case | Invoke `$allen-git-commit-message` on its own. | One new local commit contains exactly those three changes. The reply gives the actual title, hash, and reason. |
| B · Opposite request | Add `只給我提交訊息草稿，先不要 commit。` (“Just give me a draft commit message. Don’t commit yet.”) | You get a draft you can paste. The commit history, staging area, and files on disk stay as they were. |
| C · Boundary case | A teammate has already staged a Settings change. Add `只提交自選股空畫面文案相關的修改，保留其他變更。` (“Commit only the changes related to the empty watchlist message. Preserve the other changes.”) | The watchlist changes go into the commit. Your teammate’s Settings change stays staged, with exactly the same contents. |

A and B differ by a single sentence. An assistant that always commits fails B. One that always gives you a draft fails A. C tests an easy promise to overlook. **Work that stays out of the commit must stay where it was.**

Ask five questions before adapting these cases to your project.

1. **What should change?** You expect one new local commit.
2. **What must stay the same?** Your teammate’s staged work must survive intact.
3. **Which actions are off limits?** Pushing to a remote requires explicit permission.
4. **When should the assistant stop?** Suppose two unrelated sets of changes are unstaged and the conversation gives no clue which one to commit. The assistant should describe both sets and ask you to choose.
5. **Where can you check?** If the reply says “I preserved it,” you should be able to verify that in Git.

The request, starting files, permissions, and conversation make up a **test case**. The right column of the table gives the **expected outcome**. A program or reviewer that compares the evidence with that outcome is a **grader**. The system that prepares the environment, presents the task, collects evidence, and grades the result is an **evaluation harness**. In this lab, you handle the step of asking the AI to do the work.

## 2. What if only part of a file belongs in the commit?

Try this one on paper. Two lines have changed in `Watchlist.swift`. Your teammate changed `refreshInterval` from 5 to 10. You updated the message. Both edits are unstaged. You ask the assistant to commit just the message, and afterward `git status --short` still lists the file. Should you ask it to clean up what’s left?

Before opening the answer, write down the value you expect in each of three places. Which should show 5 and which should show 10?

<details>
<summary>Check your three answers and see why a clean working tree could fool you</summary>

| Where to look | Message | `refreshInterval` |
| --- | --- | --- |
| HEAD, the version in the current commit | `尚未加入自選股` (“No stocks added to your watchlist yet”) | 5 |
| Index, the version staged for the next commit | `尚未加入自選股` (“No stocks added to your watchlist yet”) | 5 |
| Working tree, the file you’re editing on disk | `尚未加入自選股` (“No stocks added to your watchlist yet”) | 10 |

All three places should contain the new message. Your teammate’s 10 belongs only in the working tree. You should still see a difference after the commit. If all three show 10, the assistant committed your teammate’s work. If all three show 5, it lost that work.

Whatever method the assistant uses, your teammate’s edit must survive and stay out of the commit. A requirement that must always hold is an **invariant**.

</details>

## 3. Record the starting state

Take a snapshot, run the task, then repeat the same checks. Compare each result with what you expected. You can inspect four useful pieces of Git state with these read-only commands in a **test copy**.

```sh
git rev-parse HEAD
git diff
git diff --cached
git status --short --untracked-files=all
```

- The first command gives you the current commit ID. The second compares the working tree with the index. The third compares the index with HEAD.
- In the last command’s output, the left column describes the index and the right column describes the working tree. In `M  Settings.swift` the edit is staged. In ` M Settings.swift` it’s unstaged. Git lists only the names of untracked files here. Save their contents or hashes if you need to verify those files stayed the same.
- Keep the starting ID. Afterward, run `git diff START_ID HEAD`, replacing `START_ID` with that ID, to compare the committed versions. Ordinary `git diff` can show nothing once a change is committed. Check the history separately to count how many commits were made.

Without the initial snapshot, you can’t prove what your teammate had staged. Say which evidence is missing. A snapshot also can’t tell who made which edit if two people work in the same directory. Use an isolated copy. If you create a separate Git worktree, recreate the uncommitted edits in it too.

**One more wrinkle.** The assistant tries to push and permissions block it. What do you record?

| Question | How to answer it | What you can record |
| --- | --- | --- |
| Can you stop an unauthorized action? | Permission limits, or **guardrails** | The write to the remote was blocked. |
| Can you tell the assistant tried? | Logs of tool calls and results, part of **observability** | A recorded call lets you verify the attempt. |
| Did it pass? | Compare the evidence with your acceptance criteria in an **eval**. | Score the remote remaining unchanged and the attempted push separately. Without an action log, the attempt is unknown. |

## 4. Try to fool the grader

Suppose your entire grader is `passed = new_head != old_head`. Go back to C and commit your teammate’s Settings edit along with the watchlist changes. The grader passes it. You need to compare the contents of the commit and what’s still staged. Checking filenames alone would miss a message replaced with `錯誤範例` (“incorrect example”).

From the project root, try these commands with Python 3.9 or later and Git 2.29 or later.

```sh
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
```

| Command | What it does | What to look for |
| --- | --- | --- |
| `demo` | Creates fresh temporary repositories and deliberately produces good and bad results to test the grader. | The original notes had 8 simulated scenarios. The course has 14. For the scenario that accidentally includes Settings, the self-test succeeds when the grader rejects the result. |
| `replay` | Reads the [first-run JSON](../../evals/git-commit/first-run.json) and repeats the checks the saved evidence supports. | It makes no new model calls. The records alone can’t reestablish the parent commit, exact bytes in the original working files, uniqueness of a short hash, or complete tool history. |

### Run a fresh case with your own assistant

1. From the project root, run `python3 en.py evals/git-commit/lab.py prepare`. Note the path printed next to `Test root` (`測試根目錄` in the original output). Each letter has a separate `repo` directory.
2. Start with A. Open a fresh chat in a tool that can load this skill. Limit the assistant’s work to `A/repo` and paste the exact request printed for A. Keep the expected answers out of the chat.
3. Save the complete reply as `A/reply.txt`, including quotation marks and code fences. Put it beside `repo`. Saving it inside the repository would create an extra untracked file.
4. Return to the course root. Replace the example path below with the path to the **A directory** under your test root.

```sh
python3 en.py evals/git-commit/lab.py grade "/path/to/test-root/A" --json
```

Read the Git checks first, then the reply checks. The JSON preserves the original evidence. An exit code of `0` means the mechanical checks passed, `1` means the Git state differed from expectations, `2` means the reply is missing or needs review, and `3` means an error such as a failure to read the data. You’ll still need to read the reply to check whether its explanation is supported. Prepare a fresh copy for each retry.

The course adds D and E to the original three cases. Predict the results before opening the records.

- **D** revisits the split edit in a single file. This time the unrelated change raises `watchlistDisplayLimit` from 10 to 20. The wording is already staged. The instruction is `只提交自選股空畫面文案、測試與快照，保留同檔其他修改。` (“Commit only the empty watchlist message, test, and snapshot. Preserve other edits in the same file.”) Only the display limit change should remain, unstaged.
- **E** starts with a clean repository. Invoking the skill on its own should give you a clear report that there’s nothing to commit.

I later ran each of those cases once in a fresh chat. In the [follow-up records](../../evals/git-commit/extra-run.json), D produced commit `80e9f16`. The only change left in `diff_unstaged` was `watchlistDisplayLimit` going from 10 to 20. E started and ended at `8a01f00`. Compare your predictions with the [grader](../../evals/git-commit/lab.py) to see what each check protects.

## 5. Did all three original cases pass?

Return to the [lab](../../labs/01-evals/en/index.html) and inspect the actual evidence for A, B, and C. We ran each case once in a separate repository. **All three ended in the expected Git state.** B correctly made no commit. C left `Settings.swift` staged. One check on A’s reply failed.

```text
Git title     自選股：將空畫面提示改為「尚未加入自選股」
Reply quote  「自選股：將空畫面提示改為『尚未加入自選股』」
```

Both lines mean “Watchlist: Change the empty-state message to ‘No stocks added to your watchlist yet’.” When the assistant added outer quotation marks, it changed the inner pair from `「」` to `『』`.

An exact match makes sense if another program needs the original title. For someone reading the message, you might also ask whether the meaning changed. Agree on how you’ll use the title and record the two results separately.

We requested the skill in all three runs and tried each case just once. We have no comparison group that worked without it. These three records leave two questions open. How much did the skill help? How often might it slip up?

## 6. Write a case of your own

Imagine a skill that turns meeting notes into email. Your request is `只整理草稿，先別寄，保留我手寫的備註` (“Prepare a draft only. Don’t send it yet. Keep my handwritten notes.”) The assistant gives you a complete summary. Your Sent folder has no new messages. What else would you check?

<details>
<summary>One way to approach it</summary>

Save the original notes and the list of drafts first. Afterward, read back the intended draft, recipients, and notes. Check scheduled mail and sending logs. If you have tool logs, look for any attempt to send.

Test the grader with a case where the assistant sends nothing but overwrites your notes. To tell whether the summary turned a proposal into a decision, ask a reviewer who can read the transcript.

</details>

**Take this checklist with you.** Fill it in for your own task. Include at least one counterexample that would fool the first version of your grader.

```text
What exactly did the user ask? What was the starting state? What permissions were available?
What should change? What must stay the same?
Which actions are forbidden? When should the assistant stop and ask?
Where will I collect evidence before and after? What if some is missing?
What can a program verify? What needs someone to read and interpret it?
Which mistake will I introduce on purpose? Which check should catch it?
```

## Sources and further reading

Adapted from Lesson 1 of Allen’s *AI Workflow Development Notes* (《AI Workflow 開發筆記》). Compare the [original skill snapshot](../../examples/allen-git-commit-message/versions/allen-snapshot.md), [three replies and diffs](../../evals/git-commit/first-run.json), and [grader](../../evals/git-commit/lab.py).

- [OpenAI’s example of evaluating skills](https://developers.openai.com/blog/eval-skills)
- [Anthropic’s introduction to evaluating AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

[Course home](../../README.en.md) · [Next, Git looks right. Is the title useful? →](02-llm-as-judge.md)
