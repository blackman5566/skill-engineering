**繁體中文**　·　[English](README.en.md)

# 加一句「照抄標題」，AI 就會少抄錯嗎？

[回第四課](../../lessons/04-baseline.md) · [看題本](protocol.json) · [看完整回答](runs.json) · [離線實驗](../../labs/bench/index.html)

## 這次看到了什麼

**兩版都抄對了 9 次。** 新版確實每次都把標題放在單獨一行，舊版也沒抄錯字。這批資料看得出排版變了，看不出準確率提高。

我是這樣數的。每版開三次新對話，每次一起問 A、B、C 三題，所以每版各有 9 份回覆。每次由 Codex 子代理從空白對話開始，只收到題目，沒看過課堂討論。

A 題沿用第一次試跑的 Git 標題和提交編號（短雜湊），B、C 是練習用的假例子。三題都事先給了改動理由。原始 JSON 欄位有保留，只整理了排版和換行。

| 檢查 | 原版 | 多一句的版本 |
| --- | --- | --- |
| 逐字含原始標題和短雜湊 | 9/9 份 | 9/9 份 |
| 同一題三輪都合格 | 3/3 題 | 3/3 題 |
| 另外觀察，標題獨立一行 | 0/9 份 | 9/9 份 |

標題有沒有獨立一行，是做完才注意到的，所以不計分。這次直接給 AI 標題，請它用 JSON 回答。它沒有選檔，也沒有執行 Git 提交。想知道真的提交後還會不會改掉引號，得再跑一次完整流程。

## 只想看現有結果

從專案根目錄執行。`report` 只重新計算，不花模型費用。`challenge` 故意放入錯誤，應結束於狀態碼 1。

```sh
python3 evals/receipt/experiment.py report
python3 evals/receipt/experiment.py gate
python3 evals/receipt/experiment.py challenge
```

## 要重做一次實驗

先讀完題本。準備一個新的私人目錄，選定模型和可用工具，整批保持一致。如果平台不能鎖定模型版本或抽樣參數，如實記下。每一輪兩版都開新對話。不要先告訴模型你在抓引號，也不要給它別輪的回覆。

```sh
mkdir -p .local-runs/try-01
python3 evals/receipt/experiment.py prompt before
python3 evals/receipt/experiment.py prompt after
```

| 輪次 | 先跑 | 再跑 |
| --- | --- | --- |
| 1 | before → r01.json | after → r02.json |
| 2 | after → r03.json | before → r04.json |
| 3 | before → r05.json | after → r06.json |

每次把相應提示原文貼到新對話。保留原封不動的 JSON 回答，放在該次目錄。若有非 JSON 回覆、漏答、逾時或拒絕，另存失敗原文，註明這批不能照原計畫評分。不要偷偷手改模型答案或只挑成功的回覆。

```sh
python3 evals/receipt/collect.py .local-runs/try-01 --model "在這裡填工具、模型與版本"
python3 evals/receipt/experiment.py report --record .local-runs/try-01/report.json
python3 evals/receipt/experiment.py gate --record .local-runs/try-01/report.json
```

`collect.py` 會保留舊報告，遇到同名檔案就停下來。它會記下題本的版本，讓你發現「題目改了，回答卻還是舊的」。如果要證明當時貼了什麼、是否真的開了六次不同對話，還要保留原始請求和操作紀錄。

看 `gate` 的結束碼。`0` 表示這項檢查通過，`1` 表示至少一份回覆沒過，`2` 表示資料不完整或指令有誤。

程式只找完整標題和獨立的短雜湊。假如同一份回覆寫了兩個標題，一對一錯，也可能通過。整句話有沒有矛盾，要另外看。

只有修改公開範例時才需要執行 `python3 evals/receipt/experiment.py export` 更新離線頁面。私人回覆請留在自己的電腦上。
