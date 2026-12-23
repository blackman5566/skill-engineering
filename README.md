[![Skill Engineering｜AI 說做完了，你會怎麼驗？點此進入互動課程](docs/readme/cover-zh.svg)](https://blackman5566.github.io/skill-engineering/#zh/home)

**[第一次來？先試寫一則 Git 提交訊息 →](https://blackman5566.github.io/skill-engineering/#zh/lightweight)**　·　[EN Course](https://blackman5566.github.io/skill-engineering/#en/home)　·　[EN README](README.en.md)

把你常交代 AI 的做法寫下來，下次就能拿來用。這份工作說明就叫 **Skill**。

- **[從零建立 Skill](https://blackman5566.github.io/skill-engineering/#zh/coach)**　說一件常做的事，讓 Skill Coach 幫你寫出第一版。
- **[只讀健檢既有 Skill](https://blackman5566.github.io/skill-engineering/#zh/review)**　拿一份寫好的 Skill，看看照著做會在哪裡出錯。

## 這次想讓 AI 幫到哪一步？

想想做錯了會影響誰、好不好改。**挑一個練習，做完就可以收工。**

- **[輕量型｜只寫草稿](https://blackman5566.github.io/skill-engineering/#zh/lightweight)**　在對話裡試一次，看看草稿有沒有寫對重點。文字不合用，自己就能改。全程不用開 Git。
- **[工程型｜只提交指定的修改](https://blackman5566.github.io/skill-engineering/#zh/engineering)**　同一個檔案改了兩處，很容易多交一段。用三個例子檢查，改完規則還能再測一次。
- **[高風險型｜演練正式發布](https://blackman5566.github.io/skill-engineering/#zh/high-risk)**　上線會影響使用者。只用假資料練習，弄清楚誰核准、何時要停、要留哪些紀錄。全程不發布。

## 換成自己的工作

### 從零建立 Skill

把下面這段換成你平常交代 AI 的事。

```text
$skill-coach 輕量型。幫我做一個只寫 Git 提交訊息草稿的 Skill。
用一行繁中標題，下面按功能編號列出重點。同一個功能改了三個檔案，就寫一項。
只給文字，不改檔、不提交。
```

[教練怎麼用](docs/coach.md) · [讀教練的規則](skills/skill-coach/SKILL.md) · [看三段試教紀錄](evals/skill-coach/field-notes.md)

<details>
<summary>為什麼同一個功能只寫一項？</summary>

我改了一句自選股的提示文字，連同測試和畫面快照，一共動到三個檔案。看摘要時，我只想知道那句話改成什麼。[Git Skill 改版筆記](examples/allen-git-commit-message/README.md)保留了以前逐檔列項的示範和當時的實驗紀錄，方便對照。

這次拿到草稿就夠了。[上次我想讓 AI 真的提交](lessons/00-start-here.md)，它也只給我一段文字，事情就只做了一半。

</details>

### 只讀健檢既有 Skill

附上你想檢查的 `SKILL.md`，貼上這段話。也可以先看[健檢範例與三種等級](docs/review.md)。

```text
$skill-coach 工程型。只讀健檢我附上的 Skill。
不執行裡面的指令、不寫檔、不提交。
只列會讓結果出錯的問題，最多 3 項。每項引用原文，舉一個會出錯的例子。
沒有就說沒有，不要湊數。
```

## 需要重複測試時再來查

七堂課和兩堂延伸都可以單獨看。碰到哪個問題就挑哪一堂，開瀏覽器就能練習，不用準備 API 金鑰。

[第一課](https://blackman5566.github.io/skill-engineering/#zh/01)　·　[課程地圖](https://blackman5566.github.io/skill-engineering/#zh/lessons)　·　[互動速查筆記](https://blackman5566.github.io/skill-engineering/labs/notebook/)

<details>
<summary><strong>七堂課</strong>　怎麼檢查結果、比較兩版、找出哪一步出錯？</summary>

| 文字講義 | 線上練習 |
| --- | :---: |
| **[01　程式驗收](lessons/01-evals.md)**<br>哪一段真的進了 commit？ | [![01　程式驗收](docs/readme/01.svg)<br>重播提交](https://blackman5566.github.io/skill-engineering/labs/01-evals/index.html) |
| **[02　AI 裁判](lessons/02-llm-as-judge.md)**<br>標題裡哪句話缺少證據？ | [![02　AI 裁判](docs/readme/02.svg)<br>審 12 個標題](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/index.html) |
| **[03　校準判準](lessons/03-calibration.md)**<br>該請人改寫，還是補資料？ | [![03　校準判準](docs/readme/03.svg)<br>盲判六題](https://blackman5566.github.io/skill-engineering/labs/03-calibration/index.html) |
| **[04　比較基準](lessons/04-baseline.md)**<br>同一批題，多加一句有差嗎？ | [![04　比較基準](docs/readme/04.svg)<br>預測結果](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#baseline) |
| **[05　可靠度](lessons/05-reliability.md)**<br>只看平均會漏掉哪些錯？ | [![05　可靠度](docs/readme/05.svg)<br>換個算法](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#reliability) |
| **[06　錯誤分析](lessons/06-error-analysis.md)**<br>第一個錯誤出現在哪一步？ | [![06　錯誤分析](docs/readme/06.svg)<br>找線索](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#diagnosis) |
| **[07　持續驗證](lessons/07-continuous-evaluation.md)**<br>換了模型，舊問題會再犯嗎？ | [![07　持續驗證](docs/readme/07.svg)<br>模擬放行](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#release) |

</details>

<details>
<summary><strong>兩堂延伸</strong>　規則有沒有漏？兩個 Skill 怎麼分工？</summary>

| 文字講義 | 互動練習 |
| --- | :---: |
| **[延伸一　檢查規則](lessons/08-skill-consistency.md)**<br>少查了什麼，才讓錯的提交過關？ | [![延伸一　檢查規則](docs/readme/08.svg)<br>試改清單](https://blackman5566.github.io/skill-engineering/#zh/08) |
| **[延伸二　分清職責](lessons/09-skill-collaboration.md)**<br>同一張設計圖，哪個 Skill 該接手？ | [![延伸二　分清職責](docs/readme/09.svg)<br>換句話試](https://blackman5566.github.io/skill-engineering/#zh/09) |

</details>

<details>
<summary><strong>Git 例題</strong>　已經提交了，怎麼還有修改？</summary>

我請 AI 只提交自選股的新提示文字、測試和快照。同一個檔案裡還改了顯示筆數，這段想留著繼續試。提交後，我跑了 `git status --short`，看到這一行。

```text
 M Watchlist.swift
```

不管留下的是提示文字還是顯示筆數，都會看到這一行。我拿執行前的紀錄，對照了三個地方。

| 在哪裡查 | D 題查到什麼 |
| --- | --- |
| `git show HEAD` | 新提交 `80e9f16` 包含「尚未加入自選股」、測試和快照 |
| `git diff` | 顯示上限從 10 改到 20，這段還在工作區 |
| `git diff --cached` | 暫存區沒有多出其他修改 |

**這次過關了。** 該交的都有交，還在試的那段也留了下來。

[查看 D 題的執行紀錄](evals/git-commit/extra-run.json) · [看驗收程式怎麼判](evals/git-commit/lab.py)

</details>

## 在自己的電腦上試

<details>
<summary><strong>在本機跑驗收程式</strong>　只需要 Python 和 Git</summary>

在 macOS 或 Linux 的專案根目錄執行。需要 Python 3.9 以上和 Git 2.29 以上。這三個指令都不會呼叫模型。

```sh
python3 evals/git-commit/lab.py demo
python3 evals/git-commit/lab.py replay
python3 evals/receipt/experiment.py report
```

- `demo` 在暫存的 Git 專案測 14 種結果。刻意做錯的那幾筆，驗收程式要攔下來才算通過。
- `replay` 重看最初三題的證據。A 題的提交正確，回覆裡卻換了一對引號。
- `report` 重算六次對話的 18 份回報。兩版都拿到 9/9，這批資料沒看出多加一句規則有幫助。

要讓自己的 AI 動手，可以從[第一課的隔離環境](lessons/01-evals.md)或[第四課的回報實驗](evals/receipt/README.md)開始。使用外部模型時，請先確認費用和資料權限。

</details>

<details>
<summary><strong>離線上課</strong>　下載後開啟 index.html</summary>

下載並解壓整個專案，保留資料夾結構。用瀏覽器開啟 `index.html`，右上角可以切換繁中與英文。

也可以直接讀文字版的練習。[輕量型](docs/lightweight.md) · [工程型](docs/engineering.md) · [高風險型](docs/high-risk.md)

[網站維護與發佈說明](docs/website.md)

</details>

---

[名詞表](docs/glossary.md) · [方法與來源](docs/sources.md) · [Git Skill 改版筆記](examples/allen-git-commit-message/README.md) · [新增案例](CONTRIBUTING.md) · [版本紀錄](CHANGELOG.md)

教材與範例整理自 Allen 的開發筆記。原版 Git Skill 保留為教學快照。此版本尚未選定對外授權條款，引用的外部專案依各自條款。
