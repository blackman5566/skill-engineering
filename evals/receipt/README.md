**繁體中文**　·　[English](README.en.md)

# 只改一句話的回報實驗

[回第四課](../../lessons/04-baseline.md) · [看題本](protocol.json) · [看完整回答](runs.json) · [離線實驗](../../labs/bench/index.html)

## 這次看到了什麼

六個新對話，每版各三輪，一輪同時回答三題。Codex 子代理各自從空白對話開始，收到題本產生的文字，未帶入本課的討論。A 用首次試跑的 Git 標題與短雜湊，B、C 為虛構範例。三筆理由都由題本提供，沒有要求模型操作 Git。保存各次 JSON 原始欄位，排版及換行編碼經整理。

| 檢查 | 原版 | 多一句的版本 |
| --- | --- | --- |
| 逐字含原始標題和短雜湊 | 9/9 份 | 9/9 份 |
| 同一題三輪都合格 | 3/3 題 | 3/3 題 |
| 另外觀察，標題獨立一行 | 0/9 份 | 9/9 份 |

最後一項是事後觀察，沒列入事先訂好的分數。兩版呈現方式確實不同，這一批沒有觀察到逐字正確性改善。題目直接提供標題、要求 JSON，和真實代理要選檔、提交再寫回報的負擔不同。無法宣稱真實流程的引號問題已解決。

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

`collect.py` 拒絕覆寫既有報告。它會根據當前題本產生輸入指紋，可發現之後改題卻沿用舊回答的問題，無法證明操作人真的貼了哪段文字、回答確實來自六次不同執行。需要稽核時另外保留原始請求與執行紀錄。題本答案格式只適用這個小實驗。

`gate` 的 0 代表單項合格，1 代表有回報沒過，2 代表資料不完整或指令有誤。評分只找完整標題字串和獨立短雜湊。故意同時放入正確和錯誤的說法，這個檢查也可能給過，語意還得另看。修改公開範例後用 `python3 evals/receipt/experiment.py export` 同步離線頁面，絕對不要把自己的私人回覆放進公開範例。
