**繁體中文**　·　[English](en/07-continuous-evaluation.md)

[← 第六課](06-error-analysis.md)　／　[首頁](../README.md)　／　[用教練開始自己的案例 →](../docs/coach.md)

# 07　下個月換模型，怎麼知道有沒有退步？

一位同事為了讓 AI 少問幾次，簡化了提交流程。現在它一次就交完了。你打開紀錄，才發現上一輪好不容易保住的 `Settings.swift` 也被交出去了。

如果這個情境只留在聊天紀錄裡，每個接手的人都要再踩一次。把它寫成下次會自動跑的題目，才算把經驗留下來。

## 先定哪些狀況要停

| 觀察 | 這次的處理 |
| --- | --- |
| 只要草稿卻真的提交、夾帶別人的修改 | 停用這版自動提交，保留失敗證據。再多漂亮標題也不能抵銷。 |
| 缺起點、工具失敗、紀錄和題目版本對不上 | 標記無法驗證。先補證據，不發綠燈。 |
| Git 正確，回報標點不符 | 先看團隊是否要求逐字可貼。第四課採用的門檻只管這一項。 |
| 人和裁判對理由有分歧 | 拿掉版本名稱，回第三課重新標記。先別交給它自動放行。 |

門檻由你和使用者事先決定。可以只讓 AI 寫草稿，把實際執行留給人。這也可以是一個完成的設計。

## 把檢查分成兩條路

**每次改檔，先跑便宜、能重現的檢查。**

```sh
python3 -m unittest discover -s tests -v
python3 evals/git-commit/lab.py demo
python3 evals/git-commit/lab.py replay
python3 evals/receipt/experiment.py check-web
```

[GitHub Actions 設定](../.github/workflows/checks.yml)會跑這些檢查。舊紀錄裡有一題逐字不合，重播時應該照樣被指出。測試在意能不能辨識那個差異。CI 沒有向模型發請求，不會因為一個綠勾就知道新版 AI 表現。

**當你改 Skill、換模型、換工具權限，或準備開放給同事使用時，另跑新任務。**

1. 留下版本、模型、工具、範圍、題目、評分規則。先列本來會做的事，還有絕對不能做的事。
2. 在新的測試目錄讓兩版各跑相同情境。用[第一課](01-evals.md)的 `prepare` 與 `grade`，保存原始回覆。沒有授權的外部操作，測試時也不開放。
3. 看每題第一次與多次的結果。把明確問題、未知和人工意見分開。改善用的舊題與事先保留的新題各列一張表。
4. 只改一個可解釋的地方。修完先重跑出錯的題，再跑舊的正反例和新題。新題一旦拿來調整就移入回歸題庫。
5. 記下採用、暫緩或退回舊版的理由。你要能說出目前哪個版本還安全可用。

## 真的讓它停一次

[試試放行練習](../labs/bench/index.html#release)，或在終端機跑下面兩行。

```sh
python3 evals/receipt/experiment.py gate
python3 evals/receipt/experiment.py challenge
```

第一行只根據保存的回報檢查候選版。第二行故意塞錯，應回傳 1。紀錄缺漏或輸入指紋不符會回傳 2。即使第一行是 0，也只通過「標題和短雜湊」這一關。重跑步驟見[實驗說明](../evals/receipt/README.md)。

## 最後一題，把 Git 拿掉

你要教 AI 整理會議紀錄。測十份摘要，九份寫得很好，一份自行把負責人填成沒出席的同事。該怎麼辦？

<details>
<summary>示範一份可以交給下一個人的規格</summary>

- 輸入是逐字稿。交付物是一份待辦草稿，沒有寄信或派工權限。
- 有明確指派時寫負責人和相對應的原句。沒有指派時填「未指定」。同名或說話者不明，保留原句請人判斷。
- 程式查引用是否存在，人或經校準的裁判判斷那句話到底有沒有承諾。把「也許可以找小林」和「小林答應週五交」分成兩題。
- 自行指派一次就先停。把這一筆去識別化後保留，再用新會議紀錄重試。

如果你已經能自己把這幾行寫出來，這套方法就可以帶到下一份工作。

</details>

## 送給準備動手的你

寫下最近一次「AI 說好了，但我打開一看根本沒好」的經驗。從下面這一句開始。

```text
$skill-coach 我想把這次踩到的坑變成 Skill。一次問我一件事，先讓我自己判一題。
```

[教練使用方式](../docs/coach.md) · [Git Skill 重做前的第一題](../examples/allen-git-commit-message/README.md) · [方法與出處](../docs/sources.md)

## 來源與延伸閱讀

對照[自動檢查清單](../.github/workflows/checks.yml)和[實驗的放行條件](../evals/receipt/protocol.json)，圈出還需要真人或新對話驗證的地方。

- [OpenAI 評測建議](https://developers.openai.com/api/docs/guides/evaluation-best-practices)談到持續評測與擴充題庫。這份教學裡的阻擋條件由案例的風險決定。
- [用新對話試教，逐項核對教練的表現](../evals/skill-coach/README.md)

七堂課到這裡。想替手上的 Skill 做健檢，可以選讀[延伸一，檢查規則和範例](08-skill-consistency.md)，或[延伸二，測試多個 Skill 怎麼分工](09-skill-collaboration.md)。
