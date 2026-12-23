**繁體中文** · [English](en/website.md)

[回到 GitHub 首頁](../README.md) · [繁中教學網站](https://blackman5566.github.io/skill-engineering/#zh/home) · [英文教學網站](https://blackman5566.github.io/skill-engineering/#en/home)

# 把雙語教材放到 GitHub

上傳檔案和開放網站是兩件事。你可以先把內容放到自己的私人儲存庫，在電腦上檢查完兩種語言，再決定網站要不要公開。

## 先在自己的電腦看

請保留整個資料夾的結構。解壓後直接開 `index.html`。右上角「繁中／EN」可切換語言。兩套講義和練習都可離線使用。讀到第五課時切語言，同樣停在第五課。若正填寫實驗題，請先複製需要的內容，切換頁面可能清掉當頁答案。

首頁的三個練習都能直接開啟。試著[寫草稿](../index.html#zh/lightweight)、[檢查提交範圍](../index.html#zh/engineering)或[模擬發版](../index.html#zh/high-risk)。按「用教練做自己的 Skill」，就會帶著這個等級到教練頁。

在首頁選[從零建立 Skill](../index.html#zh/coach)或[健檢既有 Skill](../index.html#zh/review)，再選等級，複製對應的開場白。切換用途或語言會沿用等級，重新整理則會清除選擇。網站只提供文字，不會讀取你的 Skill 或執行 Git 指令。

課程地圖在七堂主課下方另列兩堂延伸課。用 [檢查規則](../index.html#zh/08) 試改一份清單，再到 [分清職責](../index.html#zh/09) 試著換一句需求。這兩題直接在課文裡操作，不會多算兩堂進度，也不需要連線或模型金鑰。

## 第一次放上 GitHub

1. [建立空白儲存庫](https://github.com/new?name=skill-engineering&visibility=private)，核對擁有者和能見度。專案自備 README 與忽略規則，建立時讓 README、.gitignore、License 三項維持空白。[GitHub 的匯入說明](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
2. 從 Quick setup 複製 HTTPS 或你已配置好的 SSH 位址。以下指令適用於尚未初始化 Git 的本機副本和空白遠端。先在終端機進入包含 `index.html`、`lessons`、`labs` 的那一層。不要選外層資料夾。把引號內文字換成你的儲存庫位址。

```sh
git init -b main
git remote add origin "貼上剛剛複製的位址"
git remote -v
git status --short
```

3. 在 Sourcetree 用 **Add Working Copy** 加入這個目錄，檢查檔案清單。只選要分享的教材，包含 `.github`、`.gitattributes`、`.gitignore`、`.nojekyll` 和 `web/pages.js`。不要把私人練習紀錄和金鑰加進去。提交後按 **Push**，選 `origin` 和 `main`。[加入本機儲存庫](https://support.atlassian.com/sourcetree/kb/add-an-existing-repository-into-sourcetree/) · [提交與推送](https://support.atlassian.com/sourcetree/kb/commit-push-and-pull-a-repository-on-sourcetree/)
4. 若偏好終端機，確認上一步清單全部都是要發佈的檔案後，可用下方指令取代步驟 3。先讀暫存清單，再執行提交與推送。第一次推送可能需要登入 GitHub。遇到遠端已有內容時先確認來源，不要強制推送。

```sh
git add -- .
git diff --cached --stat
git commit -m "教材：加入七堂雙語 Skill 課程與互動驗收實驗"
git push -u origin main
```

重新整理 GitHub。根目錄應該看得到 `README.md`、`README.en.md` 和 `index.html`。這兩份 README 可以互相切換。若只看到壓縮檔或得再點進同名目錄，請檢查上傳層級。

## 選擇公開網站時再做

[GitHub Pages 說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)提醒，私人儲存庫的 Pages 網站也可能公開。GitHub Free 的 Pages 需要公開儲存庫。根目錄發佈會包含可供下載的範例與測試資料，啟用前先檢查整份內容。

確定要發佈後，在儲存庫進入 **Settings → Pages → Deploy from a branch**，選 `main`、`/(root)`，再按 Save。教學網站已經產生好了，無須另外部署後端。等 GitHub 顯示網站位址後，網址尾端加 `#zh/home` 或 `#en/home` 分享不同語言。直接分享 `#en/05` 就會打開第五課英文版。

## 日後維護

只讀教材不需要安裝任何套件。維護者修改講義後，在專案根目錄用 Node.js 22 及 Marked 17.0.5 重建網站。第一次安裝工具需要網路。這個建置流程只處理你信任的教材，請先檢查外部提供的 Markdown 或 HTML。

```sh
npm install --no-save --package-lock=false --ignore-scripts marked@17.0.5
node scripts/build-site.cjs
node scripts/build-site.cjs --check
python3 -m unittest discover -s tests -v
```

編輯七堂課或兩堂延伸時，標題下面先放兩小段，一段說情境，一段說重點。把完整做法放進第一個 `<details>`，網站會在它前面插入隨堂挑戰。

把 Markdown 和新的 `web/pages.js` 一起提交。若調整互動實驗，請同步檢查兩種語言的頁面。`labs/bench/record.js` 由[回報實驗](../evals/receipt/README.md)單獨產生。

### 怎麼檢查三種練習和原本的進度？

可以選跑[互動測試](../tests/workshops.cjs)。它在記憶體裡模擬一位完成第三課的讀者，檢查三種練習、教練等級、九課的展開方式、四種開關組合和四句登入頁需求，再切換語言、重試。最後仍要看到 1 / 7。這不會動到你的瀏覽器紀錄。

```sh
npm install --no-save --package-lock=false --ignore-scripts marked@17.0.5 jsdom@26.1.0
node tests/workshops.cjs
```

這項測試只能看內容和操作結果。排版還要在桌機和手機寬度實際看一次。
