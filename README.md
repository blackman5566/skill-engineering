**繁體中文**　·　[English](README.en.md)

# 從個人經驗到可靠的 AI Skill

**[進入互動教學網站 →](https://blackman5566.github.io/skill-engineering/#zh/home)**　·　[直接上第一課](https://blackman5566.github.io/skill-engineering/#zh/01)　·　[English website](https://blackman5566.github.io/skill-engineering/#en/home)

**七堂白話課 · 一個真實 Git 案例 · 一位會等你回答的教練**

我寫了一個 Skill，希望下班前說一句話，AI 就能幫我整理這次改了什麼，寫好繁體中文說明，順便在本機提交。

有一天，它交給我一段很漂亮的提交訊息。打開 Git，三個檔案還在原地。

後來我換了一種問法。**如果我把這份工作交給新同事，明天早上，我會打開哪裡檢查他做對了？** 這七課，就從這個問題開始。

[從第一個故事讀起](lessons/00-start-here.md)　·　[直接用教練](docs/coach.md)　·　[我只想看驗收程式](evals/git-commit/lab.py)

想先動手試試？打開[互動速查筆記](https://blackman5566.github.io/skill-engineering/labs/notebook/)，挑一題看看你和 AI 會不會做出相同判斷。

## 先試一題

我請 AI 只提交自選股的空畫面文案。它說交好了，Git 裡卻還有一行。

```text
 M Watchlist.swift
```

你會退回嗎？

<details>
<summary>想過再打開，這裡有實際跑出來的答案</summary>

這次我會接受。同一個檔案裡有兩段修改。新文案進了提交，顯示筆數從 10 改到 20 的那一段留在我手上。這正是我指定的範圍。

假如把「工作區要乾淨」寫成唯一的驗收規則，反而會逼 AI 把兩段一起交出去。

[看 D 題實際差異與回覆](evals/git-commit/extra-run.json) · [自己重做這道題](lessons/01-evals.md)

</details>

## 七堂課

不熟 Git 也可以先讀每一課開頭，自己選答案，再展開解說。每課最後都有一個能帶回自己工作的練習。

| 文字講義 | 你會做出什麼 | 線上練習 |
| --- | --- | --- |
| [01　AI 說好了，我要查哪裡？](lessons/01-evals.md) | 正常、反向、邊界三種試題，一支能驗收結果的程式 | [重播一筆提交](https://blackman5566.github.io/skill-engineering/labs/01-evals/index.html) |
| [02　這句標題半年後看得懂嗎？](lessons/02-llm-as-judge.md) | 能說出哪一句缺證據的 AI 裁判 | [審 12 種說法](https://blackman5566.github.io/skill-engineering/labs/02-llm-as-judge/index.html) |
| [03　我和 AI 都說先不要，然後呢？](lessons/03-calibration.md) | 一張把「退回」與「等資料」分開的校準表 | [自己先判六題](https://blackman5566.github.io/skill-engineering/labs/03-calibration/index.html) |
| [04　多寫一條規則有用嗎？](lessons/04-baseline.md) | 控制一次只改一件事的新舊比較 | [先預測再揭曉](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#baseline) |
| [05　做對一次就能交給它嗎？](lessons/05-reliability.md) | 看得出偶發失敗的成績表 | [換三種算法](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#reliability) |
| [06　錯在模型、工具還是驗收器？](lessons/06-error-analysis.md) | 一筆能重現的失敗案例 | [找出下一個證據](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#diagnosis) |
| [07　換模型後，原本會的還會嗎？](lessons/07-continuous-evaluation.md) | 持續檢查與暫停使用的條件 | [試一次攔截](https://blackman5566.github.io/skill-engineering/labs/bench/index.html#release) |

## 跑一次看看

想離線上課，下載整個專案並解壓，用瀏覽器開啟 `index.html`。右上角可切換繁中與英文，七課練習都不需要 API 金鑰。[網站維護與發佈說明](docs/website.md)

有 Python 3.9 以上和 Git 2.29 以上，可以在 macOS 或 Linux 的專案根目錄試這三行。

```sh
python3 evals/git-commit/lab.py demo
python3 evals/git-commit/lab.py replay
python3 evals/receipt/experiment.py report
```

| 指令 | 真正做的事 | 你會看到什麼 |
| --- | --- | --- |
| `demo` | 在暫存目錄建立小型 Git 專案，刻意製造對錯 | 14 種結果，該攔的有攔才算通過 |
| `replay` | 用留下來的證據重新評第一批三題 | A 的 Git 結果合格，回報卻換了一對引號 |
| `report` | 重新計算六次對話留下的 18 份回報 | 兩版都 9/9。這次沒測出加一句能更準 |

以上三行都不會呼叫模型。想讓自己的 AI 動手，照[第一課](lessons/01-evals.md)準備隔離的 Git 題目，或照[第四課實驗說明](evals/receipt/README.md)只測回報。使用外部模型時自行留意費用與資料範圍。

## 換你自己的例子

```text
$skill-coach 我想把每週整理會議紀錄的經驗做成一個 Skill。
上次 AI 把「我可以幫忙」的人寫成負責人。先帶我看這個例子，一次問一件事。
```

教練會追問一個足以改變做法的細節，等你回答，再用反例確認。學到一半可以暫停。等你確認想要的結果，才整理成自己的技能與驗收案例。

[怎麼使用與安裝](docs/coach.md) · [技能本體](skills/skill-coach/SKILL.md) · [三段試教](evals/skill-coach/field-notes.md) · [回到 Git Skill 的下一步](examples/allen-git-commit-message/README.md)

```mermaid
flowchart LR
  A[遇到一次失敗] --> B[說清楚哪裡算做對]
  B --> C[出正例和反例]
  C --> D[程式查結果]
  C --> E[人和 AI 判品質]
  D --> F[用同一批題比較]
  E --> F
  F --> G[保留失敗案例]
  G --> B
```

## 想再往下挖

[名詞白話表](docs/glossary.md) · [方法與一手來源](docs/sources.md) · [新增案例與驗證方式](CONTRIBUTING.md) · [版本紀錄](CHANGELOG.md)

教材與範例整理自 Allen 的開發筆記。現有 Git Skill 保留為教學快照。此版本尚未選定對外授權條款，引用的外部專案依各自條款。
