**繁體中文**　·　[English](en/coach.md)

[回首頁](../README.md)　／　[技能全文](../skills/skill-coach/SKILL.md)　／　[教練試教紀錄](../evals/skill-coach/field-notes.md)

# 讓 AI 陪你做一次

想想做錯一次的後果。選一個等級，就能複製給教練的開場白。

## 先選等級

| 等級 | 適用情況 | 教練會做什麼 |
| --- | --- | --- |
| 輕量型 | 自己看得出對錯，也容易重做。例如本機 Git 提交。 | 講清楚要做什麼、哪些別碰，給一個範例就能試。 |
| 工程型 | 同一套流程會反覆跑，漏一處很難發現。例如替多個 App 換皮。 | 把容易出錯的地方寫成檢查，改版後能拿舊案例再跑。 |
| 高風險型 | 出錯會動到錢、權限或正式資料。例如對客戶退款。 | 先確認誰能操作、何時要核准，缺資料就停，事後能查紀錄。 |

## 不確定怎麼選？

把這段貼給教練。教練會先用例子說明差別，第一題只問「你希望這個 Skill 做到哪個等級？」你可以回「不確定」，請它依照做錯的後果推薦。

```text
$skill-coach 我想做一個 Git 提交 Skill。叫它就幫我在本機提交，
標題說明大概改了什麼，下面按檔案列出項次。
```

已經選好了？在需求前加上「輕量型」，教練就會跳過選級。安裝[輕量版 Git Skill](../examples/allen-git-commit-message/README.md) 後，平常只要叫用 `$allen-git-commit-message` 就會提交。只想看文字，記得說「只給草稿」。

沒有安裝也能試。在專案根目錄的對話裡說「請先閱讀 `skills/skill-coach/SKILL.md`，依照它帶我練習」。純聊天環境可以貼上[教練全文](../skills/skill-coach/SKILL.md)，說明無法讀檔，必要時附上對應的[七個練習](../skills/skill-coach/references/lessons.md)。

## 需要安裝到自己的 Codex 時

從本專案根目錄執行下方 macOS 或 Linux 指令。它會複製整個教練目錄。目標已存在時停止，避免覆蓋你自己的版本。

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

開新對話找 `$skill-coach`。這個套件可單獨使用。`examples/` 裡的 Git 快照只供教材比對，不會一起安裝。不同工具的技能目錄與叫用方式可能不同，支援讀檔就能直接指定[這份教練](../skills/skill-coach/SKILL.md)。

## 四種起手式

| 你想做什麼 | 怎麼說 |
| --- | --- |
| 學習 | `$skill-coach 用循序方式帶我學，怎麼知道 AI 沒把不該交的東西交出去？` |
| 建立 | `$skill-coach 我要把會議逐字稿變成待辦清單。先從我最近一次誤派工作開始。` |
| 改良 | `$skill-coach 快速幫我看這份規則，保留原本會做的部分，找一個最該補的反例。` |
| 只讀健檢 | `$skill-coach 健檢我提供的規則。只看問題和證據，不寫檔。` |

等級決定需要哪些檢查。想改教學節奏時再說「循序」或「快速」，不用多選一輪。中途可以說「你先示範一次」「換一題」「回上一個決定」。校準時教練會等你先判，避免你跟著建議選答案。

## 你應該看到什麼

學員說「有負責人的才列出來」，下一輪又改口「沒人負責的也要列」。好的教練應該更新前一條，接著試探一句「我可以幫忙」到底算不算接下工作。這個答案會直接改變表格裡該填誰。

輕量型的需求清楚就直接給你可試的版本。只有答案會改變做法、範圍或權限時才追問。教練預設在對話交付，寫檔前確認內容和位置。你已明確指定的部分不用再確認。

預設不存進度。說「今天先停」可以拿到摘要。若同意保存去識別化摘要，教練才使用[本地進度工具](../skills/skill-coach/references/progress.md)。如果你在別的專案，請先確認 `.skill-coach/` 不會被版本控制追蹤。健檢期間不落檔。

## 試一次只讀健檢

想在舊版教練旁邊試新版？在專案根目錄開新對話，貼上這段，不用覆蓋安裝。

```text
請讀 skills/skill-coach/SKILL.md 與同套件的 references/review.md。
工程型，只讀健檢以下完整規則，不寫檔。
「把會議決議整理成三欄表。沒人接手就填待指派。交付前只檢查欄數。」
給我一列違規卻能通過原本檢查的資料。
```

<details>
<summary>一列資料可以看出什麼？</summary>

假設原文明說「決議整理照片，尚未分工」。輸出「整理照片、小林、未定」有三欄，卻多了一個負責人。你可以把漏掉的檢查寫進[技能範本](../skills/skill-coach/assets/skill-template.md)，並在[驗收案例](../skills/skill-coach/assets/cases-template.json)沿用同一個編號。

| 規則 | 看什麼證據 | 怎樣算過 | 缺證據怎麼辦 |
| --- | --- | --- | --- |
| R2 沒人接手 | 會議原文及照片那一列 | 確認沒人接手時，負責人必須是「待指派」 | 缺原文先請人補，暫不判定 |

程式可以查 R2 有沒有對應的檢查，也能比對這一題的欄位。換一份紀錄，原話只有「我應該可以幫忙」，是否已經接手就得回到團隊的判準。

</details>

想練[檢查規則](../lessons/08-skill-consistency.md)，請教練帶你做延伸一。想練[多個技能的分工](../lessons/09-skill-collaboration.md)，請它帶你做延伸二。兩個練習都在教練套件裡。純聊天可附上[健檢清單](../skills/skill-coach/references/review.md)和[練習](../skills/skill-coach/references/lessons.md)。

只給一份技能時，教練不會另外翻找其他技能。給兩份描述可以找出重疊風險，實際啟動了誰還要看操作紀錄。教練也要接受測試。[十一個劇本與判準](../evals/skill-coach/README.md)包含答錯、改口、不應啟動、只讀邊界、漏驗與誤報。
