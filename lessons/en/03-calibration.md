[繁體中文](../03-calibration.md) · **English**

[← Lesson 2](02-llm-as-judge.md) · [Course home](../../README.en.md) · [Lesson 4 →](04-baseline.md)

# 03　Rewrite the title or ask for evidence?

You and the AI reviewer both say “hold on.” You spotted a mistake in the title. The reviewer wants someone to check the figures.

**Compare what happens next.** If the author can’t tell whether to edit the text or find the data, give those two decisions different names.

<details>
<summary>Compare decisions and find the unclear rule</summary>

Imagine a teammate writes “files open faster” in a title. You and the AI both say, “Hold on.” The AI wants the author to delete those words. You want to see the test report before deciding whether to keep them. If the system records only “Didn’t pass,” who will know tomorrow whether to ask the author for an edit or the test team for a report?

**Calibration** means finding out where your standards and the AI’s differ. Look at the same evidence, each write down a verdict and a next step, then compare. Turn disagreements into rules you can try on fresh cases. You can do this without retraining the model or changing its settings.

## Step 1. Judge six cases before you look at the answers

Open the [Lesson 3 blind review](../../labs/03-calibration/en/index.html). “Blind” means you make your own call before seeing anyone else’s. Use only the evidence supplied with each case. Complete “I choose ___ because ___. Next, I’d ask ___ to ___” before selecting **Next**. Leave the source records at the bottom of the page for later.

| Your verdict | What happens when you choose it? |
| --- | --- |
| **Pass** (通過) | Use this commit message as written. |
| **Return** (退回) | Ask the author to revise the message or resubmit the work. |
| **Needs review** (待確認) | Put the decision on hold and specify what someone needs to check. |

<details>
<summary>Reading on GitHub? Open these six cases and answer on paper.</summary>

For each case, complete “I choose ___ because ___. Next, I’d ask ___ to ___.” Use the three criteria from Lesson 2, **Factual support**, **Main change**, and **Title specificity**.

| Case | Evidence available | Proposed title |
| --- | --- | --- |
| 1 | Chat history went from 30 messages to 50. You’ve confirmed this is the API’s page size. | `聊天室：每頁載入 50 筆歷史訊息` · Chat: Load 50 past messages per page |
| 2 | The login failure message changed from `發生錯誤` (“An error occurred”) to `密碼錯誤，請重新輸入` (“Incorrect password. Please try again.”). | `登入頁：密碼錯誤時提示使用者重新輸入` · Login: Prompt users to try again when the password is incorrect |
| 3 | The stock detail screen now decodes images in the background. No one measured performance. | `個股頁：將圖片解碼移到背景，滑動更流暢` · Stock details: Move image decoding to the background, making scrolling smoother |
| 4 | The only evidence is a requirement stating `搜尋支援股票代號` (“Support search by stock symbol”). There’s no diff, test, or other evidence of implementation. | `搜尋頁：新增股票代號搜尋` · Search: Add search by stock symbol |
| 5 | Only a design mockup calls for `一鍵清空未讀` (“Clear unread with one tap”). You have no implementation evidence. | `聊天室：新增一鍵清空未讀訊息` · Chat: Add one-tap clearing of unread messages |
| 6 | The diff confirms that the home screen now caches images. You have no startup time measurements. | `首頁：新增圖片快取，縮短首次啟動時間` · Home: Add image caching, shortening first launch time |

</details>

After the sixth case, select **Submit and compare**. **Your six cases** compares your answers with the AI’s original verdicts. The historical replay below compares **Allen’s choices at the time** with **the AI’s trial judgments**.

All six iOS scenarios were made up for teaching. The same AI in the teaching conversation wrote the cases and recorded its own verdicts under each round’s rules before Allen answered them. It already knew some of Allen’s preferences. No independent model was run.

## Step 2. Count agreement twice with the same table

In the replay, select **Round 1 · Original rules**. Switch from **Pass or hold** to **All three verdicts**. Which two rows change?

<details>
<summary>See the original first-round verdicts and calculate agreement</summary>

| Case | Allen | AI | What the record says |
| --- | --- | --- | --- |
| 1 | Pass | Pass | The AI said 50 per page was verified and omitting the old value was acceptable. Allen’s reason was unrecorded. |
| 2 | Pass | Pass | The AI accepted a paraphrase of the new message. Allen’s reason was unrecorded. We’ll revisit this case below. |
| 3 | Needs review | Return | Allen wrote `沒有做效能量測` (“No performance measurements were taken”). The AI wanted to remove `滑動更流暢` (“making scrolling smoother”). |
| 4 | Return | Needs review | Allen wrote `沒有 diff、測試或其他實作證據` (“No diff, tests, or other evidence of implementation”). The AI wanted to see the diff before deciding. |

Trace case 3 across the table. Needs review and Return both mean “Don’t use it yet,” so count that as a match. Now ask “Which button did each reviewer press?” They chose different buttons, so this time it’s a disagreement.

**Can we use it now?** Group Return and Needs review together as “hold.” Both reviewers passed cases 1 and 2 and held cases 3 and 4. That’s **4 / 4**.

**What should we do next?** Now all three verdicts count separately. Only cases 1 and 2 match. That’s **2 / 4**.

Look at the direction of each disagreement, too.

| How the decisions differ | Cases | Why it matters |
| --- | --- | --- |
| Allen would hold it and the AI would pass it. | 0 | A mistake could get into the project history. |
| Allen would pass it and the AI would hold it. | 0 | Someone might have to do unnecessary work. |
| Both would hold it but ask for different actions. | 2 | The request could go to the wrong person. |

</details>

### Does agreeing mean you got it right?

Both reviewers passed case 2. Look again at `密碼錯誤時提示使用者重新輸入` (“Prompt users to try again **when** the password is incorrect”). What extra claim does that one word, `時` (“when”), make?

<details>
<summary>Check what the evidence for case 2 actually establishes</summary>

The string tells you what the message says. The app might show it for every failed login, or only for one error code. To establish what triggers it, you’d need to inspect the code that handles the error or a test that covers that condition. For now, you could write this.

> 登入頁：將登入失敗提示改為『密碼錯誤，請重新輸入』
>
> Login: Change the login failure message to “Incorrect password. Please try again.”

We spotted the gap while reviewing the course. Keeping the original two Pass verdicts shows why it matters that **agreement measures whether the two reviewers made the same choice**. Allen’s reasons for cases 1 and 2 are both `null` in the record. Leave those fields empty. The AI’s explanations belong to the AI.

</details>

## Step 3. Form a hypothesis from two disagreements

In case 3 you can see the code change, but nobody measured whether scrolling got smoother. In case 4 you have only a requirement. You can’t tell whether anyone built the search feature. Could **what’s missing** explain why Allen chose Return in one case and Needs review in the other? Try two rules.

- **Only a requirement or plan is available.** If the author claims the work is complete and provides no evidence of the main implementation, choose **Return** and ask for the missing work or diff. If the evidence collection tool is known to have failed, choose **Needs review** and fix the tool first.
- **The main change is verifiable.** If the only gap is an extra claim of improved performance without measurements, choose **Needs review**. Ask for measurements, or let the author remove the claim and resubmit the message.

These [trial rules, v2](../../labs/03-calibration/calibration-v2.txt), come from an educated guess about round 1. They change how we handle missing evidence. In Lesson 2 we sent an unverified performance claim back for revision. Here we try waiting for measurements. Predict how the rules will handle cases 5 and 6, then switch to **Round 2 · Trial rules**.

<details>
<summary>Look at two counterexamples and two questions only the reviewer can answer</summary>

| Case | Allen | AI using the trial rules | Allen’s reason for accepting |
| --- | --- | --- | --- |
| 5 · Design mockup only | Pass | Return. Ask for the implementation diff. | Unrecorded |
| 6 · Image cache verified, no measurements | Pass | Needs review. Ask for measurements or remove the claim of a speedup. | Unrecorded |

Agreement was **0 / 2** on both the pass-or-hold decision and the full verdict. Allen would have used both messages. The AI held both. Keep the trial rules on file and hold off on adopting them.

- Compare cases 3 and 6. Both lack measurements. Why wait for a report in one case and accept the other immediately?
- Compare cases 4 and 5. Both lack implementation evidence. Why send one back and pass the other?

The records can’t answer those questions. Ask the original reviewer two questions separately. “If you’re judging only how clear the wording is, what would you choose?” Then, “Would you put this in the history of completed work?”

Preserve the original decisions and add the follow-up answers separately. Until you have them, leave the reasons unknown and avoid inventing exceptions.

</details>

**Did v2 perform worse?** Both the rules and the cases changed between rounds. Comparing the first four cases with the next two can’t isolate the effect of either change.

## Step 4. Ask about wording and facts separately

In **Separate wording from facts**, switch through the three sets of evidence. This extra exercise leaves the original verdicts intact.

| Evidence you can check | What you can safely say |
| --- | --- |
| **Diff only** · The home screen now caches images. | `首頁：新增圖片快取` (“Home: Add image caching”). The wording is specific and the change is supported. |
| **Add the design goal** · A design document explains the purpose. | The body can add `目的是縮短首次啟動時間` (“The goal is to shorten the time it takes the app to launch for the first time”). |
| **Add repeatable measurements** · You have comparable results from before and after the change. | Define “first launch,” describe the test conditions, and state the measured difference. Keep the claim within the range of devices and conditions tested. |

A reviewer can like a sentence while the report needed to verify it is still missing. Similarly, if a teammate needs to copy the original Git title straight from the assistant’s reply, ask one more question. Does every character match? That’s the experiment in Lesson 4.

## Calibrate a review in your own work

Imagine a customer support team reviewing the sentence `退款已完成` (“Your refund is complete”). The only record shows that an agent submitted a refund request. One reviewer chooses Return and the other chooses Needs review. Where do they disagree?

<details>
<summary>One way to interpret the disagreement</summary>

Both reviewers would hold the message. The first might ask the writer to change it to `已送出退款申請` (“Your refund request has been submitted”). The second might ask someone in billing to check the refund status.

Ask each reviewer to write down the action they want their decision to trigger. Confirm they saw the same evidence, then discuss which action fits this workflow. Only the reviewers can tell you their actual reasons.

</details>

Try this with a skill of your own.

1. Divide the cases into two groups. Discuss the first group as you write the rules. Save the second group, the **held-out cases**, until the rules are ready to test.
2. Keep the model version, prompt, visible evidence, and verdict definitions fixed. Have the person and the AI complete their own entries before comparing them.
3. When they disagree, ask “Did we see the same evidence? Were we answering the same question?” Then decide whether to gather more evidence, revise the rule, or ask the person to revisit a verdict.

```text
Case ID and evidence visible to both reviewers
Human verdict, quoted words, next action, and uncertainties
AI verdict, quoted words, and next action
Direction of disagreement and open questions
Trial rule and a new case that could disprove it
```

Change only the rule you’re comparing. Run the old and new versions on **the same held-out cases**. Count the three kinds of disagreement in the table above separately. Which became more or less common? Run these six familiar cases again later to catch old mistakes that come back. That’s **regression testing**. Once you use a case to adjust the rules, it no longer counts as a fresh test.

## Sources and further reading

Adapted from Lesson 3 of Allen’s *AI Workflow Development Notes* (《AI Workflow 開發筆記》). The [original round 1 judgments](../../labs/03-calibration/calibration-round1.json) used the [historical judge template](../../labs/02-llm-as-judge/judge-prompt-v1.txt). The [round 2 record](../../labs/03-calibration/calibration-check.json) contains the first round’s human decisions and the second round’s AI judgments. Allen’s choices for cases 5 and 6 come from the original notes and the [historical replay data](../../labs/03-calibration/index.html). No reasons were recorded for those choices.

- [Hamel Husain and Shreya Shankar on disagreements between LLM judges and human reviewers](https://hamel.dev/blog/posts/evals-faq/what-should-i-do-when-i-cant-get-my-llm-judge-to-agree-with-human-reviewers.html)
- [OpenAI’s evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

[Course home](../../README.en.md) · [Lesson 4 · How can you tell whether one extra rule helps?](04-baseline.md) · [Go straight to the baseline experiment →](../../labs/bench/en/index.html#baseline)

</details>
