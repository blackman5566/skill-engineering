[繁體中文](../coach.md) · **English**

[Course home](../../README.en.md) · [Review an existing skill](review.md) · [Skill instructions](../../skills/skill-coach-en/SKILL.md) · [Field notes from the original coach](../../evals/skill-coach/field-notes.en.md)

# Build a skill from scratch

Pick a task you often give AI. Choose how closely it needs checking. On the website, copy the prompt, replace the words in brackets and send it to the coach.

## Choose a level

| Level | When it fits | What the coach helps you do |
| --- | --- | --- |
| Lightweight | You can spot a mistake and redo the work easily, as with a local Git commit. | Specify what to include and what to leave alone. Try one example and a quick check. |
| Engineering | You repeat the job and small omissions are hard to spot, as when updating colors and icons across several apps. | Start with the icon you missed last time and build a check you can run after every update. |
| High-risk | A mistake could affect money, permissions or live data, as with a customer refund. | Use sample data to work out who can act, who approves, when to stop and what to record. |

**A local commit can fit either level.** You can review one small change yourself. If the whole team relies on the skill every day, save a few test cases so you can catch an extra edit. For high-risk work, only simulate the action. The live system must enforce approval.

<details>
<summary>Unsure which level fits?</summary>

Try describing a task like this one. If you leave out the level, the coach gives examples and asks just one question in the first round. “What level does this skill need?” Reply 1, 2, 3 or “I’m not sure.” If you’re unsure, the coach recommends a level based on what could go wrong and explains why.

```text
$skill-coach-en Help me build a Git skill that commits my work locally when I invoke it.
Use a short title and a numbered list of changes. Group edits to the same feature into one item.
```

Already decided? Include “Lightweight” or your chosen level in the request. The coach goes straight to the task. You can also ask about a concept or pick an exercise without choosing a level.

**Will this prompt create a commit?** The prompt above asks the coach to design a skill. Once you separately install the [lightweight Git skill](../../examples/allen-git-commit-message/README.en.md), typing `$allen-git-commit-message` on its own will make a local commit when the scope is clear. Say “draft only” when you just want the text.

</details>

<details>
<summary>Try the coach without installing it</summary>

- **If your assistant can read project files**, start a conversation at the project root and say “Read `skills/skill-coach-en/SKILL.md` and coach me through an example in English.”
- **If you can only paste text**, paste the [coach instructions](../../skills/skill-coach-en/SKILL.md) and mention that file access is unavailable. Include the relevant [exercise](../../skills/skill-coach-en/references/lessons.md) if needed.

</details>

<details>
<summary>Install the English coach in Codex</summary>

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

</details>

<details>
<summary>Four ways to start</summary>

| Goal | Try saying |
| --- | --- |
| Learn | `$skill-coach-en Take me through this step by step. How can I tell whether AI committed something I wanted to keep out?` |
| Build | `$skill-coach-en Help me build a skill to turn meeting transcripts into action lists. Let’s start with the last time a task went to the wrong person.` |
| Improve | `$skill-coach-en Give me a quick review to improve these rules. Keep what works and find the most useful counterexample to add.` |
| Read-only review | `$skill-coach-en Review the rules I provided. Show me the problems and evidence in chat. Don’t write any files.` |

Say “step by step” or “quickly” to change the pace. The same checks still apply. You can say “Show me once,” “Try a different case,” or “Let’s go back to the last decision.” When you practice grading, the coach lets you decide first so its answer won’t influence yours. Then you compare reasons.

</details>

<details>
<summary>What if you change your mind?</summary>

Suppose you start with “Only list tasks that have an owner,” then correct yourself with “Include unassigned work too.” The coach should update the rule and keep unassigned tasks in the table. Now suppose Lin says “I can help.” Should the owner field say “Lin” or “Unassigned”? That’s worth asking because your answer changes what goes in the table.

For a clear lightweight request, you get a short draft and an example right away. The coach asks a follow-up only if the answer changes the action, scope or permissions.

- **Writing files.** The coach shares results in chat by default. Before writing a file it checks the content and destination, skipping anything you already confirmed.
- **Pausing.** Say “Let’s pause here” for a summary. Progress stays in chat unless you approve saving an anonymized summary with the [local progress tool](../../skills/skill-coach-en/references/progress.md). In another project, first check that Git ignores `.skill-coach-en/`. The Chinese coach uses a separate folder.
- **Read-only reviews.** The coach reports problems and evidence in chat. It writes no files, including reports and progress notes.

</details>

<details>
<summary>Try a read-only review</summary>

Already have a skill? [Choose a review level and copy a prompt](review.md). To try an example first, start a conversation at the project root and paste this prompt. You can try the copy in this project and keep any older installation intact.

```text
Read skills/skill-coach-en/SKILL.md and references/review.md in the same package.
Use the Engineering level. Review these instructions in chat only. Don’t write files.
“Put meeting decisions in a three-column table. Use Unassigned when nobody
takes a task. Before delivery, check only the column count.”
Show one row that breaks a rule but passes the existing check.
```

<details>
<summary>What can go wrong if all three columns are there?</summary>

Suppose the notes say “We agreed to organize photos. Nobody took the task.” The row “Organize photos, Lin, TBD” has three columns. It also gives Lin a job nobody took.

Add the missing check to the [skill template](../../skills/skill-coach-en/assets/skill-template.md) and label it R2. Use R2 in the [test cases](../../skills/skill-coach-en/assets/cases-template.json) too, so you can tell which rule this case tests.

| Rule | What to compare | What counts as a pass | If evidence is missing |
| --- | --- | --- | --- |
| R2 Tasks without an owner | Original notes and the photo task row | If the notes say nobody took the task, the owner must be “Unassigned” | Ask for the notes and leave the verdict open |

Code can tell you whether R2 has a matching check and whether this row says “Unassigned.” What if the next transcript only says “I could probably help”? You’ll need to find out what your team counts as a commitment.

</details>

</details>

<details>
<summary>Try your own skill</summary>

- Give the coach one skill and it will review just that one. Ask for Extra 1 to [find rules your checklist misses](../../lessons/en/08-skill-consistency.md).
- Give it two descriptions and ask for Extra 2 to [spot requests that could match both](../../lessons/en/09-skill-collaboration.md). To find out which skill actually ran, you’ll need an activity record from that run.

Both exercises come with the coach. In a text-only chat, paste the [review checklist](../../skills/skill-coach-en/references/review.md) and [exercises](../../skills/skill-coach-en/references/lessons.md).

Want to test the coach itself? [Eleven scenarios and review criteria](../../evals/skill-coach/README.en.md) cover wrong answers, corrections, requests that should skip coaching, writes during read-only reviews, missed checks and false alarms.

</details>
