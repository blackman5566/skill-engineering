**繁體中文**　·　[English](en/sources.md)

[回首頁](../README.md)

# 這些做法從哪裡來

七課的順序、Git 題目和判決取自自己的教學整理。下列材料適合對照方法。各家使用的名詞和工具有差異，沒有哪一家替這份課程訂過及格分數。

## 先讀這三份

1. [OpenAI · Testing Agent Skills Systematically with Evals](https://developers.openai.com/blog/eval-skills)。讀第一課後，留意怎麼把工作拆成能觀察的結果，以及怎麼確認技能被用到。
2. [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)。看 task、trial、grader、transcript 與 outcome 的區別。回到第五課想想，為何「試三次至少有一次成功」和「試三次都成功」適合不同工作。
3. [OpenAI · Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)。對照怎麼設計資料、使用模型評分、搭配人工判斷與持續評測。

## 想做自己的教練或驗收器

- [Anthropic 的 skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)與[評分者說明](https://github.com/anthropics/skills/blob/main/skills/skill-creator/agents/grader.md)可以用來研究怎麼讓執行和評分各自有清楚任務。
- [Matt Pocock 的 grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md)和 [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md)是訪談方式的靈感。這裡的教練把「一次一個決定」接到反例和驗收。校準時刻意延後建議，讓學員先獨立判斷。
- [Hamel Husain 與 Shreya Shankar 的 Evals FAQ](https://hamel.dev/blog/posts/evals-faq/)適合在你和裁判意見不合，或不知道該從哪筆失敗先改時讀。
- Git 的 [diff](https://git-scm.com/docs/git-diff)、[status](https://git-scm.com/docs/git-status) 和 [commit](https://git-scm.com/docs/git-commit) 文件適合配合第一課翻查。

## 課內的原始證據

- [Git 規則原件快照](../examples/allen-git-commit-message/versions/allen-snapshot.md)與[首次三題紀錄](../evals/git-commit/first-run.json)。[另補兩題](../evals/git-commit/extra-run.json)為教學專案內新增的隔離試跑。
- [歷史評審模板](../labs/02-llm-as-judge/judge-prompt-v1.txt)、[第一輪評分](../labs/03-calibration/calibration-round1.json)、[試行規則](../labs/03-calibration/calibration-v2.txt)與[第二輪資料](../labs/03-calibration/calibration-check.json)。歷史的 AI 判決是教學試判。兩題新題的人工選擇沒有補理由，保留未知。
- [回報實驗的原文、結果與限制](../evals/receipt/README.md)。這份比較沒有測到真實 Git 提交。
- [教練的試教節錄](../evals/skill-coach/field-notes.md)。練習劇本含虛構資料。
