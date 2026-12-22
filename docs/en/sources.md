[繁體中文](../sources.md) · **English**

[Course home](../../README.en.md)

# Where these methods come from

The lesson sequence, Git examples, and decisions come from the author’s teaching notes. The following readings offer other ways to approach the same problems. Terminology and tools vary across sources. The course author chose the passing criteria for these exercises.

## Start with these three readings

1. [OpenAI · Testing Agent Skills Systematically with Evals](https://developers.openai.com/blog/eval-skills). After [Lesson 1](../../lessons/en/01-evals.md), look at how to break a task into observable outcomes and check whether the agent used the skill.
2. [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). As you read, ask what the task was, how often the agent tried it, what happened on each attempt and who checked the result. Return to [Lesson 5](../../lessons/en/05-reliability.md) and consider why some jobs call for at least one success in three attempts while others require three successes.
3. [OpenAI · Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices). Compare approaches to building a dataset, grading with a model, incorporating human judgment, and evaluating changes over time.

## Build your own coach or grader

- Anthropic’s [skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) and [grader instructions](https://github.com/anthropics/skills/blob/main/skills/skill-creator/agents/grader.md) illustrate how to give the agent doing the work and the agent evaluating it distinct responsibilities.
- Matt Pocock’s [grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md) and [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) inspired the interview format. The [course coach](coach.md) follows one decision at a time with a counterexample and a way to test it. During calibration, it holds back suggestions so the learner can judge independently.
- Hamel Husain and Shreya Shankar’s [Evals FAQ](https://hamel.dev/blog/posts/evals-faq/) is useful when you disagree with a judge or need to decide which failure to investigate first.
- Keep Git’s [diff](https://git-scm.com/docs/git-diff), [status](https://git-scm.com/docs/git-status), and [commit](https://git-scm.com/docs/git-commit) references handy while working through Lesson 1.

## Original evidence used in the course

- Compare the [original Git skill snapshot](../../examples/allen-git-commit-message/versions/allen-snapshot.md) with the [first three runs](../../evals/git-commit/first-run.json). The [two additional cases](../../evals/git-commit/extra-run.json) were run in isolated environments for this course. The [English guide to the snapshot](../../examples/allen-git-commit-message/versions/allen-snapshot.en.md) explains the original rules.
- Trace the [original judge prompt](../../labs/02-llm-as-judge/judge-prompt-v1.txt), [first round of grading](../../labs/03-calibration/calibration-round1.json), [provisional rubric](../../labs/03-calibration/calibration-v2.txt), and [second round](../../labs/03-calibration/calibration-check.json). The recorded AI judgments were practice assessments. The human reviewer gave no reasons for two new cases, so the reasons remain unknown.
- The [reporting experiment](../../evals/receipt/README.en.md) covers the original inputs, results, and limitations. It didn’t test the act of creating a Git commit.
- The [coach field notes](../../evals/skill-coach/field-notes.en.md) translate excerpts from trials of the Traditional Chinese coach. The practice scenarios include fictional data.
