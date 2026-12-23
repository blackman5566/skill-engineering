**繁體中文**　·　[English](en/coach.md)

[回首頁](../README.md)　／　[只讀健檢既有 Skill](review.md)　／　[技能全文](../skills/skill-coach/SKILL.md)　／　[教練試教紀錄](../evals/skill-coach/field-notes.md)

# 從零建立 Skill

想一件常請 AI 做的事，選好你需要的檢查方式。網站上可以直接複製開場白，把【工作內容】換成你的任務，再貼給教練。

## 先選等級

| 等級 | 適用情況 | 教練會做什麼 |
| --- | --- | --- |
| 輕量型 | 你看得出哪裡錯，也容易重做。例如在自己的電腦上做一筆 Git 提交。 | 寫清楚要交什麼、哪些別碰，給你一個範例和簡單的檢查方法。 |
| 工程型 | 常常要做，漏了又難發現。例如替好幾個 App 換配色和圖示。 | 從上次漏換的圖示開始，設計一套每次改版都能重跑的檢查。 |
| 高風險型 | 做錯會動到錢、權限或正式資料。例如替客戶退款。 | 用假資料試一次，查誰能操作、誰要核准、何時要停、要留哪些紀錄。 |

**同樣是 Git 提交，也能選不同等級。** 自己改一行，打開 Git 就能檢查，用輕量型就好。整個團隊天天用，怕漏看多交的內容，就選工程型，留幾題反覆測。高風險型只做模擬，真的要執行還得由系統檢查核准紀錄。

<details>
<summary>不確定怎麼選？</summary>

想做一個新 Skill，可以先像下面這樣描述工作。沒說等級時，教練第一輪會舉例，然後只問「你希望這個 Skill 做到哪個等級？」回 1、2、3 或「不確定」就好。選不出來時，教練會看做錯的後果，推薦一個等級並說明原因。

```text
$skill-coach 我想做一個 Git 提交 Skill。叫它就幫我在本機提交，
標題大概說改了什麼，下面用編號列出重點。同一個功能改了好幾個檔案，寫一項就好。
```

已經選好就直接寫在需求裡，例如加上「輕量型」。教練會接著幫你寫規則，不會再問一次。只想學一個概念或做指定練習，也可以直接說。

**這段對話會建立 Git 提交嗎？** 上面這段是請教練幫你設計 Skill。等你另外裝好[輕量版 Git Skill](../examples/allen-git-commit-message/README.md)，單獨輸入 `$allen-git-commit-message`，範圍清楚時它就會真的提交到本機。只想看文字，記得說「只給草稿」。

</details>

<details>
<summary>還沒安裝教練，也能先試</summary>

- **AI 能讀專案檔案**　從專案根目錄開對話，說「請先閱讀 `skills/skill-coach/SKILL.md`，依照它帶我練習」。
- **只能貼文字**　貼上[教練全文](../skills/skill-coach/SKILL.md)，告訴它這裡無法讀檔。要做練習時，再從[七個練習](../skills/skill-coach/references/lessons.md)貼上你想試的那一題。

</details>

<details>
<summary>把教練裝到自己的 Codex</summary>

在 macOS 或 Linux 上，從專案根目錄執行下方指令。它會複製整個教練資料夾。如果同名資料夾已經存在，指令會停下來，保留你的版本。

```sh
python3 - <<'PY'
from pathlib import Path
import os, shutil
home = Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")
target = home / "skills" / "skill-coach"
target.parent.mkdir(parents=True, exist_ok=True)
shutil.copytree("skills/skill-coach", target, ignore=shutil.ignore_patterns("__pycache__", ".DS_Store"))
print(target)
PY
```

開新對話找 `$skill-coach`。教練可以單獨使用。`examples/` 裡的 Git 範例留在教材裡，不會跟著安裝。其他工具放 Skill 的位置和使用方式可能不同。只要能讀檔，就能請它直接讀[這份教練](../skills/skill-coach/SKILL.md)。

</details>

<details>
<summary>你想從哪裡開始？</summary>

| 你想做什麼 | 怎麼說 |
| --- | --- |
| 學習 | `$skill-coach 用循序方式帶我學，怎麼知道 AI 沒把不該交的東西交出去？` |
| 建立 | `$skill-coach 我要把會議逐字稿變成待辦清單。先從我最近一次誤派工作開始。` |
| 改良 | `$skill-coach 快速幫我看這份規則，保留原本會做的部分，找一個最該補的反例。` |
| 只讀健檢 | `$skill-coach 健檢我提供的規則。只看問題和證據，不寫檔。` |

想慢慢學就說「循序」，趕時間就說「快速」。這只會改變教學速度，原本該做的檢查都還在。中途可以說「你先示範一次」「換一題」「回上一個決定」。練習評分時，教練會等你先判斷，再比對彼此的理由，免得你看到建議就跟著選。

</details>

<details>
<summary>你改口時，教練會怎麼做？</summary>

假設你先說「有負責人的才列出來」，後來改口「沒人負責的也要列」。教練應該改掉舊規則，保留還沒人接的工作。如果小林只說了「我可以幫忙」，負責人那一欄要填「小林」還是「待指派」？答案會直接改變交給你的表格。

選了輕量型，需求也夠清楚，就能直接拿到短版和範例。只有答案會改變做法、範圍或權限，教練才會追問。

- **寫檔**　預設只在對話裡給你結果。要寫檔，教練會先確認內容和位置。你已經說清楚的部分就不用再答一次。
- **暫停**　說「今天先停」就能拿到摘要。教練預設不另存進度。摘要會先去掉個人資訊。你同意保存後，教練才會用[本地進度工具](../skills/skill-coach/references/progress.md)。在別的專案使用時，先確認 Git 不會追蹤 `.skill-coach/`。
- **只讀健檢**　教練只在對話裡指出問題和證據，連報告和進度都不寫入檔案。

</details>

<details>
<summary>試一次只讀健檢</summary>

已有自己的 Skill？可以直接[選擇健檢等級、複製開場白](review.md)。想先看範例，在專案根目錄開新對話，貼上這段。即使已經裝過舊版，也能直接試專案裡的版本，原本的安裝會保留。

```text
請讀 skills/skill-coach/SKILL.md 與同套件的 references/review.md。
工程型，只讀健檢以下完整規則，不寫檔。
「把會議決議整理成三欄表。沒人接手就填待指派。交付前只檢查欄數。」
給我一列違規卻能通過原本檢查的資料。
```

<details>
<summary>三欄都填了，哪裡還會錯？</summary>

假設原文寫「決議整理照片，尚未分工」。AI 交出「整理照片、小林、未定」。欄數對了，小林卻平白多了一件工作。

把漏掉的檢查寫進[技能範本](../skills/skill-coach/assets/skill-template.md)，編號 R2。在[驗收案例](../skills/skill-coach/assets/cases-template.json)也用 R2，往後就知道這題在測哪一條。

| 規則 | 要對照什麼 | 怎樣算過 | 缺了資料怎麼辦 |
| --- | --- | --- | --- |
| R2 沒人接手時怎麼填 | 會議原文和「整理照片」那一列 | 原文明說還沒分工，負責人就要填「待指派」 | 先請人補原文，暫不判定 |

程式能查 R2 有沒有對應的檢查，也能比對這題是否填了「待指派」。換一份紀錄，原話只有「我應該可以幫忙」，算不算接下工作？這就得先問清楚團隊怎麼認定。

</details>

</details>

<details>
<summary>換成自己的 Skill 試試</summary>

- 只給一份 Skill，教練就只看這一份。請它帶你做延伸一，[找出清單漏查的規則](../lessons/08-skill-consistency.md)。
- 給兩份說明，可以練延伸二，[看哪種要求會讓兩個 Skill 都想接手](../lessons/09-skill-collaboration.md)。要知道實際用了哪一個，還得看那次的操作紀錄。

兩個練習都隨教練安裝。只能貼文字時，可以附上[健檢清單](../skills/skill-coach/references/review.md)和[練習](../skills/skill-coach/references/lessons.md)。

想看看教練自己會不會出錯？[十一個劇本與判準](../evals/skill-coach/README.md)涵蓋學員答錯或改口、教練不該啟動、健檢時擅自寫檔、漏掉問題和誤報等情況。

</details>
