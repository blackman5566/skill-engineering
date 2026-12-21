**繁體中文**　·　[English](CONTRIBUTING.en.md)

# 怎麼補一題

讀者最容易重做的案例，是一件好懂的事，加上一個會讓你改變決定的小細節。請用合成資料取代真實公司資訊，不要貼金鑰、客戶資訊、工作區路徑或私人對話。

## 寫下最小案例

```text
原本想做的事
起始狀態與使用者原話
這次多了哪一個條件
應該真的改變什麼
哪些東西必須留在原處
遇到什麼情況要停止
程式能核對的證據
需要人工判斷的地方
能騙過目前驗收器的一個反例
```

先用錯誤輸出確定驗收器抓得到，再補一個正確案例，避免連好答案一起擋下。舊紀錄保留當時的輸入與判決，規則更新後另存新結果。試題若來自真人，先確認能公開哪些內容。

## 本機自測

```sh
python3 -m unittest discover -s tests -v
python3 evals/git-commit/lab.py demo
python3 evals/git-commit/lab.py replay
python3 evals/receipt/experiment.py check-web
```

使用 Python 3.9 以上、Git 2.29 以上，測試不需要 API 金鑰。網頁改動請另外在手機寬度和一般桌面寬度開啟，試著選錯、回上一步、改答案。若修改教練，另依[教練劇本](evals/skill-coach/README.md)用新對話抽測，留下未測項目。

目前尚未選定授權條款。若準備公開或接收外部內容，請先釐清各份材料的使用權。
