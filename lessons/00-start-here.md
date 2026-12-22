**繁體中文**　·　[English](en/00-start-here.md)

[首頁](../README.md)　／　導讀　／　[先試輕量型 →](../docs/lightweight.md)

# 只寫好提交訊息，算做完了嗎？

有一次，我請 AI 幫我提交三個檔案。它寫好標題和說明，然後就停了。我打開 Git，修改紀錄一筆也沒多。

如果我只想看草稿，這樣就夠了。那天我還要它把選好的修改連同說明一起記進 Git。這一步才叫**提交（commit）**。

**Skill** 是一份能讓 AI 重複用的工作說明。後來我每次動筆前，都會先問自己「**這次做到哪裡就可以停？**」

## 看這次的工作，挑一個練習

- **[輕量型｜幫我寫草稿](../docs/lightweight.md)**　用對話試一次就好。看草稿裡每句話有沒有根據，寫錯了自己就能改。
- **[工程型｜只提交我指定的修改](../docs/engineering.md)**　每天都要做，偶爾多交一段又很難發現。留三個例子，下次改完規則就能再測。
- **[高風險型｜演練正式發布](../docs/high-risk.md)**　做錯會影響使用者。只用假資料練習，看誰能核准、何時要停，再留一筆紀錄。全程不發布。

做完一題就夠了。想換成自己的工作，可以請 [Skill Coach](../docs/coach.md) 幫你整理。

## 需要反覆測試時再看

七堂課和兩堂延伸可以挑著讀。想查 AI 有沒有多交一段，就看[第一課](01-evals.md)。想知道多寫一句規則有沒有用，就試[第四課的比較實驗](../labs/bench/index.html#baseline)。

<details>
<summary>選讀｜怎麼重看一筆 Git 提交？</summary>

在[教學網站](https://blackman5566.github.io/skill-engineering/#zh/home)打開[第一個實驗](../labs/01-evals/index.html)，就能比對哪些修改進了提交、哪些留在原地。不用安裝工具或準備 API 金鑰。

想測試檢查程式，可以在 macOS 或 Linux 的專案根目錄執行下方指令。需要 Python 3.9 以上和 Git 2.29 以上。

```sh
python3 evals/git-commit/lab.py demo
```

其中一題會故意把設定頁也交出去。檢查程式抓到這個錯，這題才算過關。所以這裡的分數說明檢查程式能抓到哪些錯，不能拿來算 AI 的成功率。

</details>

<details>
<summary>選讀｜當時留下哪些實驗紀錄？</summary>

[最初三次 Git 任務](../evals/git-commit/first-run.json)用的是[當時的規則](../examples/allen-git-commit-message/versions/allen-snapshot.md)，每題各試一次。開頭那次只拿到草稿的經驗沒有列入。

第四到七課的[回報實驗](../evals/receipt/README.md)只看 AI 有沒有把提交標題抄對。就算九次都對，還是得另外查它提交了哪些修改。

</details>
