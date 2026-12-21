[繁體中文](../coach.md) · **English**

[Course home](../../README.en.md) · [Skill instructions](../../skills/skill-coach-en/SKILL.md) · [Field notes from the original coach](../../evals/skill-coach/field-notes.en.md)

# Try a task with the coach

Think of a job you’ve done a hundred times that still trips up a new colleague. Tell the coach about the last time the usual rule didn’t work. You can start before you’ve named your skill or finished the [seven lessons](../../lessons/en/00-start-here.md).

## Try one turn

If you already have the English coach, paste this into a new conversation.

```text
$skill-coach-en I want to improve my Git commit skill. Read the existing rules,
then let me judge one example myself. Ask about one thing at a time.
Let’s work in chat and keep the original intact.
```

You can also try it without installing anything. Open a conversation at the project root and say “Read `skills/skill-coach-en/SKILL.md` and coach me through an example in English.” In a chat that can’t read files, paste the [coach instructions](../../skills/skill-coach-en/SKILL.md), mention that file access is unavailable, and include the relevant [exercise](../../skills/skill-coach-en/references/lessons.md) if needed.

## Install the English coach in Codex

On macOS or Linux, run this from the project root. It copies the whole English package and stops if the destination already exists. You can keep the Traditional Chinese coach installed alongside it.

```sh
python3 - <<'PY'
from pathlib import Path
import os, shutil
home = Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")
target = home / "skills" / "skill-coach-en"
target.parent.mkdir(parents=True, exist_ok=True)
shutil.copytree("skills/skill-coach-en", target, ignore=shutil.ignore_patterns("__pycache__", ".DS_Store"))
print(target)
PY
```

Open a new conversation and look for `$skill-coach-en`. The skill works on its own. The Git snapshot in `examples/` stays in the course folder. Other tools may use different skill directories or invocation methods. If they can read files, point them to [the English coach](../../skills/skill-coach-en/SKILL.md).

## Four ways to start

| Goal | Try saying |
| --- | --- |
| Learn | `$skill-coach-en Take me through this step by step. How can I tell whether AI committed something I wanted to keep out?` |
| Build | `$skill-coach-en Help me build a skill to turn meeting transcripts into action lists. Let’s start with the last time a task went to the wrong person.` |
| Improve | `$skill-coach-en Give me a quick review to improve these rules. Keep what works and find the most useful counterexample to add.` |
| Read-only review | `$skill-coach-en Review the rules I provided. Show me the problems and evidence in chat. Don’t write any files.` |

Choose **step-by-step** to practice one idea per turn, **standard** to work through the key decisions, or **quick** to skip familiar material. You can say “Show me once,” “Try a different case,” or “Let’s go back to the last decision.” During calibration, the coach waits for your judgment before sharing its own.

## What to expect

Suppose you start with “Only list tasks that have an owner,” then correct yourself with “Include unassigned work too.” The coach should update the rule and explore whether “I can help” counts as taking responsibility. Your answer changes whose name goes in the table.

Before drafting, the coach recaps what’s confirmed, what it’s assuming, and which questions are still open. You’ll see what it plans to deliver and where. Once you agree, you get a skill, a prompt for trying it, examples and counterexamples, and a way to check the results. You can do all of this in chat.

Progress stays in chat by default. Say “Let’s pause here” to get a summary. The [local progress tool](../../skills/skill-coach-en/references/progress.md) saves an anonymized summary only after you approve the text and destination. In another project, first check that version control ignores `.skill-coach-en/`. The English coach uses a separate folder from the Traditional Chinese coach. A read-only review never writes files.

You can test the coach too. The [eight scenarios and review criteria](../../evals/skill-coach/README.en.md) cover learner mistakes, corrections, ordinary requests that should skip coaching, and the limits of read-only reviews.
