[繁體中文](../coach.md) · **English**

[Course home](../../README.en.md) · [Skill instructions](../../skills/skill-coach-en/SKILL.md) · [Field notes from the original coach](../../evals/skill-coach/field-notes.en.md)

# Try a task with the coach

Consider the cost of one mistake. Pick a level to get a prompt you can copy.

## Choose a level

| Level | When it fits | What the coach helps you do |
| --- | --- | --- |
| Lightweight | You can spot mistakes and redo the work easily. Think of a local Git commit. | Define the task, protect unrelated work and try one example. |
| Engineering | You repeat the work and mistakes are easy to miss. Think of theming several apps. | Turn common mistakes into checks you can rerun after a change. |
| High-risk | Mistakes affect money, permissions or production data. Think of a customer refund. | Define who can act, when to get approval, when to stop and what to log. |

## Unsure which level fits?

Try the prompt below. The coach gives examples and asks “What level does this skill need?” You can say “I’m not sure” and ask for a recommendation based on what could go wrong.

```text
$skill-coach-en Help me build a Git skill that commits my work locally when I invoke it.
Give the commit a short title and a numbered list of changes by file.
```

Already decided? Include “Lightweight” in the request to skip that question. Once you’ve installed the [lightweight Git skill](../../examples/allen-git-commit-message/README.en.md), invoking `$allen-git-commit-message` commits the work. Say “draft only” when you just want the text.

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

The level determines which checks you need. Change the teaching pace anytime by saying “step by step” or “quickly.” There’s no second menu. You can say “Show me once,” “Try a different case,” or “Let’s go back to the last decision.” During calibration, the coach waits for your judgment before sharing its own.

## What to expect

Suppose you start with “Only list tasks that have an owner,” then correct yourself with “Include unassigned work too.” The coach should update the rule and explore whether “I can help” counts as taking responsibility. Your answer changes whose name goes in the table.

For a clear lightweight request, you get a draft you can try right away. The coach asks a follow-up only if the answer changes the action, scope or permissions. Delivery stays in chat by default. Before writing files, the coach checks what you authorized and where, without asking twice.

Progress stays in chat by default. Say “Let’s pause here” to get a summary. The [local progress tool](../../skills/skill-coach-en/references/progress.md) saves an anonymized summary only after you approve the text and destination. In another project, first check that version control ignores `.skill-coach-en/`. The English coach uses a separate folder from the Traditional Chinese coach. A read-only review never writes files.

## Try a read-only review

Already have an older coach installed? Start a conversation at the project root and paste this prompt to try the local version without overwriting the old one.

```text
Read skills/skill-coach-en/SKILL.md and references/review.md in the same package.
Use the Engineering level. Review these instructions in chat only. Don’t write files.
“Put meeting decisions in a three-column table. Use Unassigned when nobody
takes a task. Before delivery, check only the column count.”
Show one row that breaks a rule but passes the existing check.
```

<details>
<summary>What can a single row reveal?</summary>

Suppose the notes say “We agreed to organize photos. Nobody took the task.” The row “Organize photos, Lin, TBD” has three columns and an invented owner. Add the missing check to the [skill template](../../skills/skill-coach-en/assets/skill-template.md) and carry its ID over to the [test cases](../../skills/skill-coach-en/assets/cases-template.json).

| Rule | Evidence | Pass condition | If evidence is missing |
| --- | --- | --- | --- |
| R2 Nobody took the task | Original notes and the photo task row | If nobody took the task, the owner must be “Unassigned” | Ask for the notes and leave the verdict open |

Code can check that R2 has a matching check and compare the owner field for this example. If the next transcript only says “I could probably help,” you’ll need your team’s criteria to decide whether it counts as a commitment.

</details>

Ask for Extra 1 to practice [checking the rules](../../lessons/en/08-skill-consistency.md) or Extra 2 to practice [dividing work between skills](../../lessons/en/09-skill-collaboration.md). Both exercises ship with the coach. In chat alone, include the [review checklist](../../skills/skill-coach-en/references/review.md) and [exercises](../../skills/skill-coach-en/references/lessons.md).

If you supply one skill, the coach won’t go looking for others. Two descriptions can reveal a possible overlap. You need an activity record to know which skill actually ran. Test the coach with [eleven scenarios and review criteria](../../evals/skill-coach/README.en.md) covering mistakes, corrections, ordinary requests that should skip coaching, read-only limits, missed checks, and false alarms.
