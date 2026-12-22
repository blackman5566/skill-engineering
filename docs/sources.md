**繁體中文**　·　[English](en/sources.md)

[回首頁](../README.md)

# 這些做法從哪裡來

我用自己遇過的 Git 問題設計了這七堂課。想知道怎麼出題、怎麼打分數，可以從下面三篇開始。課堂裡哪些結果算通過，則是我依照每個練習的目的訂的。

## 先讀這三份

1. [OpenAI · Testing Agent Skills Systematically with Evals](https://developers.openai.com/blog/eval-skills)。讀完[第一課](../lessons/01-evals.md)，看看怎麼查 AI 到底做了什麼、過程中有沒有用到 Skill。
2. [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)。先分清楚題目、一次嘗試、誰打分數、過程紀錄和最後結果。再回到[第五課](../lessons/05-reliability.md)想想，為何「試三次至少有一次成功」和「試三次都成功」適合不同工作。
3. [OpenAI · Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)。對照怎麼設計資料、使用模型評分、搭配人工判斷與持續評測。

## 想做自己的教練或驗收器

- [Anthropic 的 skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)與[評分者說明](https://github.com/anthropics/skills/blob/main/skills/skill-creator/agents/grader.md)可以用來研究怎麼讓執行和評分各自有清楚任務。
- [Matt Pocock 的 grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md)和 [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md)是訪談方式的靈感。[教練](coach.md)一次只問一個問題，再舉一個可能出錯的例子。要比對你和 AI 的標準時，教練會先等你回答，免得影響你的判斷。
- [Hamel Husain 與 Shreya Shankar 的 Evals FAQ](https://hamel.dev/blog/posts/evals-faq/)適合在你和裁判意見不合，或不知道該從哪筆失敗先改時讀。
- Git 的 [diff](https://git-scm.com/docs/git-diff)、[status](https://git-scm.com/docs/git-status) 和 [commit](https://git-scm.com/docs/git-commit) 文件適合配合第一課翻查。

## 課內的原始證據

- [當時的 Git Skill 原文](../examples/allen-git-commit-message/versions/allen-snapshot.md)與[首次三題紀錄](../evals/git-commit/first-run.json)。[另補兩題](../evals/git-commit/extra-run.json)各自在獨立的測試專案裡跑過一次。
- [歷史評審模板](../labs/02-llm-as-judge/judge-prompt-v1.txt)、[第一輪評分](../labs/03-calibration/calibration-round1.json)、[試行規則](../labs/03-calibration/calibration-v2.txt)與[第二輪資料](../labs/03-calibration/calibration-check.json)。這些 AI 評語來自當時的教學練習。最後兩題只記下了人選了什麼，沒記下原因。
- [回報實驗的原文、結果與限制](../evals/receipt/README.md)。這份比較沒有測到真實 Git 提交。
- [教練的試教節錄](../evals/skill-coach/field-notes.md)。練習劇本含虛構資料。
