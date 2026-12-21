"""Exercise the English package offline. Live coaching needs separate trials."""

import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "skill-coach-en"


def example(path, language):
    source = path.read_text(encoding="utf-8")
    return source.split("```" + language + "\n", 1)[1].split("\n```", 1)[0]


class EnglishCoachPackage(unittest.TestCase):
    def test_documented_install_is_self_contained_and_never_overwrites(self):
        command = example(ROOT / "docs/en/coach.md", "sh")
        installer = command.split("<<'PY'\n", 1)[1].rsplit("\nPY", 1)[0]
        with tempfile.TemporaryDirectory() as root:
            home = Path(root) / "temporary codex home"
            target = home / "skills" / SKILL.name
            original = home / "skills/skill-coach/SKILL.md"
            original.parent.mkdir(parents=True)
            original.write_text("existing coach", encoding="utf-8")

            def install():
                return subprocess.run(
                    [sys.executable, "-I", "-B", "-"], cwd=ROOT, input=installer,
                    env={**os.environ, "HOME": root, "CODEX_HOME": str(home)},
                    text=True, capture_output=True)

            result = install()
            self.assertEqual(result.returncode, 0, result.stderr)
            pending = [target / "SKILL.md"]
            found = set()
            while pending:
                path = pending.pop().resolve()
                if path in found:
                    continue
                self.assertIn(target.resolve(), path.parents)
                self.assertTrue(path.is_file(), path)
                found.add(path)
                if path.suffix == ".md":
                    for link in re.findall(r"\]\(([^)]+)\)", path.read_text(encoding="utf-8")):
                        pending.append(path.parent / link)
            for folder in ("scripts", "references", "assets"):
                for resource in (SKILL / folder).glob("*.*"):
                    self.assertIn((target / folder / resource.name).resolve(), found)
            interface = (target / "agents/openai.yaml").read_text(encoding="utf-8")
            fields = dict(line.strip().split(": ", 1) for line in interface.splitlines()[1:])
            self.assertIn("$" + target.name, json.loads(fields["default_prompt"]))
            self.assertIn(len(json.loads(fields["short_description"])), range(25, 65))
            entry = target / "SKILL.md"
            self.assertIn("name: " + target.name, entry.read_text(encoding="utf-8").splitlines())
            entry.write_text("local edits", encoding="utf-8")
            self.assertNotEqual(install().returncode, 0)
            self.assertEqual(entry.read_text(encoding="utf-8"), "local edits")
            self.assertEqual(original.read_text(encoding="utf-8"), "existing coach")

    def test_first_exercise_runs_on_unseen_examples(self):
        program = example(SKILL / "references/lessons.md", "python") + """
assert not check_photo([])
assert not check_photo([("Organize photos", "Unassigned", "TBD")] * 2)
assert check_photo([("Organize photos", "Unassigned", "TBD"), ("Deliver samples", "Lin", "Friday")])
"""
        with tempfile.TemporaryDirectory() as root:
            subprocess.run([sys.executable, "-I", "-B", "-"], input=program,
                           text=True, cwd=root, check=True)

    def test_templates_adapt_to_another_task(self):
        assets = SKILL / "assets"
        cases = json.loads((assets / "cases-template.json").read_text(encoding="utf-8"))
        self.assertEqual([case["scenario"] for case in cases], ["typical", "boundary", "out_of_scope"])
        for case in cases:
            for key in ("keep_unchanged", "exact_checks", "human_judgment"):
                self.assertIsInstance(case[key], list)
            for key in ("starting_state", "input", "expected_decision"):
                self.assertTrue(case[key])
        template = (assets / "skill-template.md").read_text(encoding="utf-8")
        fields = [
            "event-notice", "Draft an event notice", "Event notice", "the organizer’s notes",
            "the entry requirements", "the venue", "ask the organizer", "tickets are required",
            "list the ticket price", "admission is free", "say so", "ticket sales",
            "refer buyers to the box office", "a table", "the date", "tone",
            "the original wording", "request a review",
            "published price and notice", "prices agree", "check with the organizer",
            "free entry notice", "explicitly says free", "ask if ticket type is unclear",
            "tool log", "no ticket sale", "mark unverified if the log is missing",
        ]
        result = re.sub(r"\{\{[^{}]+\}\}", lambda _: fields.pop(0), template)
        self.assertFalse(fields)
        self.assertTrue(result.startswith('---\nname: event-notice\ndescription: "Draft an event notice"\n---\n'))
        rules = re.findall(r"^- (R\d+)\s", result, re.M)
        checks = re.findall(r"^\| (R\d+) \| [^|\n]+ \| [^|\n]+ \| [^|\n]+ \|$", result, re.M)
        self.assertEqual(rules, ["R1", "R2", "R3"])
        self.assertCountEqual(checks, rules)
        self.assertEqual([c["rule_ids"] for c in cases], [[r] for r in rules])

    def test_bilingual_review_and_optional_exercises(self):
        zh = ROOT / "skills/skill-coach"
        for package in (SKILL, zh):
            entry = (package / "SKILL.md").read_text(encoding="utf-8")
            self.assertIn("](references/review.md)", entry)
            checklist = (package / "references/review.md").read_text(encoding="utf-8")
            checks = re.findall(r"^\| [^|\n]+ \| [^|\n]+ \|$", checklist, re.M)
            self.assertEqual(len(checks[2:]), 7)
        lessons = (SKILL / "references/lessons.md").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"^## Extra (\d+)", lessons, re.M), ["1", "2"])
        original = (zh / "references/lessons.md").read_text(encoding="utf-8")
        # The same function should be runnable in either standalone package.
        code = r"```python\n(def coverage_gaps\(.*?\n)```"
        self.assertEqual(re.search(code, lessons, re.S).group(1), re.search(code, original, re.S).group(1))


@unittest.skipUnless(os.name == "posix", "Private progress requires POSIX")
class EnglishProgress(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root = Path(work.name)
        self.folder = self.root / ".skill-coach-en"
        self.data = json.loads(example(SKILL / "references/progress.md", "json"))

    def call(self, *args, ok=True):
        result = subprocess.run(
            [sys.executable, "-I", "-B", str(SKILL / "scripts/progress.py"), *args],
            input=json.dumps(self.data, ensure_ascii=False), text=True,
            cwd=self.root, capture_output=True)
        self.assertEqual(result.returncode == 0, ok, result.stderr or result.stdout)
        if not ok:
            self.assertEqual(result.stdout, "")
            self.assertTrue(result.stderr)
        return result.stdout.strip()

    def test_invalid_or_unapproved_saves_leave_no_files(self):
        self.call("save", ok=False)
        self.call("save", "--c", ok=False)
        self.call("load", "a" * 32 + ".json", ok=False)
        initial = self.data
        for change in ({"mode": "read-only review"}, {"pace": "later"}, {"transcript": "private"},
                       {"confirmed": "one fact"}, {"next_question": " "}, {"goal": "x" * 16385}):
            with self.subTest(key=next(iter(change))):
                self.data = {**initial, **change}
                self.call("save", "--consent", ok=False)
        self.assertEqual(list(self.root.iterdir()), [])

    def test_saves_are_private_distinct_and_language_specific(self):
        original = self.root / ".skill-coach"
        original.mkdir(mode=0o700)
        old_file = original / ("a" * 32 + ".json")
        old_file.write_text("private notes", encoding="utf-8")
        self.call("load", old_file.name, ok=False)
        self.assertFalse(self.folder.exists())
        saved = {}
        for mode, pace in (("build", "step-by-step"), ("learn", "standard"), ("improve", "quick")):
            self.data.update(mode=mode, pace=pace)
            path = self.root / self.call("save", "--consent")
            self.assertEqual(path.parent, self.folder)
            self.assertEqual(stat.S_IMODE(path.stat().st_mode), 0o600)
            self.assertEqual(stat.S_IMODE(self.folder.stat().st_mode), 0o700)
            self.assertNotIn(path, saved)
            saved[path] = dict(self.data)
        for path, data in saved.items():
            self.assertEqual(json.loads(self.call("load", path.name)), data)
        self.assertEqual(list(original.iterdir()), [old_file])
        self.assertEqual(old_file.read_text(encoding="utf-8"), "private notes")

    def test_shared_files_and_redirects_are_rejected(self):
        outside = self.root / "other"
        outside.mkdir(mode=0o700)
        self.folder.symlink_to(outside, target_is_directory=True)
        self.call("save", "--consent", ok=False)
        self.assertEqual(list(outside.iterdir()), [])
        self.folder.unlink()
        self.folder.mkdir()
        self.folder.chmod(0o755)
        self.call("save", "--consent", ok=False)
        self.assertEqual(list(self.folder.iterdir()), [])
        self.folder.chmod(0o700)
        first = self.root / self.call("save", "--consent")
        self.call("load", "../.skill-coach-en/" + first.name, ok=False)
        link = self.folder / ("e" * 32 + ".json")
        link.symlink_to(first)
        self.call("load", link.name, ok=False)
        link.unlink()
        os.link(first, link)
        self.call("load", first.name, ok=False)
        link.unlink()
        first.chmod(0o644)
        self.call("load", first.name, ok=False)
