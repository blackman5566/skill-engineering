[![Skill Engineering｜AI 說做完了，你會怎麼驗？點此進入互動課程](docs/readme/cover-zh.svg)](https://blackman5566.github.io/skill-engineering/#zh/home)

<p align="center">
  <strong><a href="https://blackman5566.github.io/skill-engineering/#zh/01">第一課 →</a></strong> · <a href="https://blackman5566.github.io/skill-engineering/#en/home">EN Course</a> · <a href="README.en.md">EN README</a>
</p>

我寫了個 Git Skill，想讓 AI 幫我整理修改、寫好說明，順手 commit。

結果它給了我一段可以直接複製的提交訊息。**然後就停了。** 打開 Git，三個檔案一個都沒交。

我把[這次踩雷的經驗](lessons/00-start-here.md)整理成七堂課，帶你把平常靠經驗做的判斷寫進 Skill，再用程式和 AI 一起驗收。

## 換你判一次

後來我出了一道題。在同一個 `Watchlist.swift` 裡，我改了提示文字，也把顯示上限從 10 筆改成 20 筆。

> 只提交新的提示文字、測試和快照。筆數先留著，我還在試。

AI 回報已提交。你跑了 `git status --short`，看到這一行。

```text
 M Watchlist.swift
```

**這次算做對了嗎？** 點一個選項看看。

<details>
<summary><strong>A　通過</strong>，筆數本來就該留下來</summary>

要是 AI 把筆數交出去了，留下來的反而是提示文字，畫面上也會出現同一行。你怎麼知道留下來的是哪一段？

</details>

<details>
<summary><strong>B　退回</strong>，檔案還有修改</summary>

如果 AI 把兩段都提交，工作區就乾淨了，連我還在試的筆數也一起交出去了。只看工作區乾不乾淨，反而會讓這個錯誤過關。

</details>

<details>
<summary><strong>C　先查</strong>，看看哪一段進了 commit</summary>

我也會先查。這次我拿執行前的紀錄，對照新提交和剩下的差異，結果是 **通過**。

| 在哪裡查 | 這次查到什麼 |
| --- | --- |
| `git show HEAD` | 新提交 `80e9f16` 包含「尚未加入自選股」、測試和快照 |
| `git diff` | 顯示上限從 10 改到 20，這段還在工作區 |
| `git diff --cached` | 暫存區沒有多出其他修改 |

**該改的有改對，該留下的也還在。** 下次換成別的工作，也可以先寫下這兩件事。

[查看 D 題的執行紀錄](evals/git-commit/extra-run.json) · [看驗收程式怎麼判](evals/git-commit/lab.py)

</details>

## 七堂課，從 Git 開始練

點課名看講義，或直接做右邊的練習。瀏覽器就能玩，不需要 API 金鑰。

| 文字講義 | 線上練習 |
| --- | :---: |
| **[01　程式驗收](lessons/01-evals.md)**<br>哪一段真的進了 commit？ | [![01　程式驗收](docs/readme/01.svg)<br>重播提交](https://blackman5566.github.io/skill-engineering/labs/01-evals/index.html) |
| **[02　AI 裁判](lessons/02-llm-as-judge.md)**<br>標題裡哪句話缺少證據？ | [![02　AI 裁判](docs/readme/02.svg)<br>審 12 個標題](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/index.html) |
| **[03　校準判準](lessons/03-calibration.md)**<br>該請人改寫，還是補資料？ | [![03　校準判準](docs/readme/03.svg)<br>盲判六題](https://blackman5566.github.io/skill-engineering/labs/03-calibration/index.html) |
| **[04　比較基準](lessons/04-baseline.md)**<br>同一批題，多加一句有差嗎？ | [![04　比較基準](docs/readme/04.svg)<br>預測結果](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#baseline) |
| **[05　可靠度](lessons/05-reliability.md)**<br>只看平均會漏掉哪些錯？ | [![05　可靠度](docs/readme/05.svg)<br>換個算法](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#reliability) |
| **[06　錯誤分析](lessons/06-error-analysis.md)**<br>第一個錯誤出現在哪一步？ | [![06　錯誤分析](docs/readme/06.svg)<br>找線索](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#diagnosis) |
| **[07　持續驗證](lessons/07-continuous-evaluation.md)**<br>換了模型，舊問題會再犯嗎？ | [![07　持續驗證](docs/readme/07.svg)<br>模擬放行](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#release) |

[看七課地圖](https://blackman5566.github.io/skill-engineering/#zh/lessons)　·　[打開互動速查筆記](https://blackman5566.github.io/skill-engineering/labs/notebook/)

## 延伸課，幫自己的 Skill 做健檢

你寫了「只改這一句」，驗收時卻只看檔名。這樣連改錯段落都能通過。挑一題試試，兩堂都能單獨玩，不影響七堂主課的進度。

| 文字講義 | 互動練習 |
| --- | :---: |
| **[延伸一　檢查規則](lessons/08-skill-consistency.md)**<br>少查了什麼，才讓錯的提交過關？ | [![延伸一　檢查規則](docs/readme/08.svg)<br>試改清單](https://blackman5566.github.io/skill-engineering/#zh/08) |
| **[延伸二　分清職責](lessons/09-skill-collaboration.md)**<br>同一張設計圖，哪個 Skill 該接手？ | [![延伸二　分清職責](docs/readme/09.svg)<br>換句話試](https://blackman5566.github.io/skill-engineering/#zh/09) |

## 如果換成你的工作呢？

我只想讓 AI 寫個標題、逐檔列出修改，順便幫我 commit。結果前 29 題問完，還在談怎麼驗收。我後來把 [Skill Coach](docs/coach.md) 的第一題改成「**你希望這個 Skill 做到哪個等級？**」

| 等級 | 什麼時候用 | 做到哪裡就好 |
| --- | --- | --- |
| 輕量型 | 幫我在本機 commit | 看一筆範例，確認檔案和訊息都對 |
| 工程型 | 同一份設計要套到多個 App | 自動查素材有沒有漏，改版能再跑 |
| 高風險型 | 幫客戶退款 | 確認權限、核准和停止條件，留下操作紀錄 |

[選一個等級，複製開場白 →](https://blackman5566.github.io/skill-engineering/#zh/coach)　·　[看輕量版 Git Skill](examples/allen-git-commit-message/README.md)

已經知道要哪一級，就直接寫在第一句。需求夠清楚，輕量型會直接給你一份能試的草稿。

```text
$skill-coach 輕量型。幫我做個 Git Skill，單獨叫用就提交這次修改。
一行繁中標題，下面逐檔編號。多個功能能一起交。
```

設計時找教練。安裝好 Git Skill 後，平常只要叫用 `$allen-git-commit-message`，不用再選等級。

已經寫好一份 Skill 了？貼上規則，試著問「$skill-coach 工程型，只讀健檢。哪個錯誤能通過我現在的檢查？給我一個反例，只在對話回報。」想檢查分工，就一起附上另一份 Skill 的描述。

[教練怎麼用](docs/coach.md) · [讀教練的規則](skills/skill-coach/SKILL.md) · [看三段試教紀錄](evals/skill-coach/field-notes.md)

<details>
<summary>展開流程圖，看看一個失敗案例怎麼變成下一版的測試</summary>

```mermaid
flowchart TD
  A[遇到一次失敗] --> B[寫下什麼才算做對]
  B --> C[出正例、反例和邊界題]
  C --> D[程式檢查實際結果]
  C --> E[人和 AI 評估品質]
  D --> F[用同一批題比較兩版]
  E --> F
  F --> G[留下失敗案例當考題]
  G --> B
```

</details>

## 動手跑一次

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

下載並解壓整個專案，保留資料夾結構。用瀏覽器開啟 `index.html`，右上角可以切換繁中與英文。[網站維護與發佈說明](docs/website.md)

</details>

---

[名詞表](docs/glossary.md) · [方法與來源](docs/sources.md) · [Git Skill 改版筆記](examples/allen-git-commit-message/README.md) · [新增案例](CONTRIBUTING.md) · [版本紀錄](CHANGELOG.md)

教材與範例整理自 Allen 的開發筆記。原版 Git Skill 保留為教學快照。此版本尚未選定對外授權條款，引用的外部專案依各自條款。
