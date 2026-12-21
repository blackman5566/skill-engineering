"""教練套件、實際教材與進度工具。對話品質另依劇本人工驗收。"""

import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "skill-coach"


def example(language, page):
    source = (SKILL / "references" / page).read_text(encoding="utf-8")
    return source.split("```" + language + "\n", 1)[1].split("\n```", 1)[0]


class CoachPackage(unittest.TestCase):
    def test_installed_copy_has_all_references(self):
        with tempfile.TemporaryDirectory() as root:
            target = shutil.copytree(SKILL, Path(root) / SKILL.name)
            pending = [target / "SKILL.md"]
            found = set()
            while pending:
                path = pending.pop()
                if path in found:
                    continue
                self.assertTrue(path.is_file(), path)
                self.assertIn(target.resolve(), path.resolve().parents)
                found.add(path)
                if path.suffix == ".md":
                    for link in re.findall(r"\]\(([^)]+)\)", path.read_text(encoding="utf-8")):
                        pending.append((path.parent / link).resolve())
            for folder in ("scripts", "references", "assets"):
                for resource in (target / folder).glob("*.*"):
                    self.assertIn(resource.resolve(), found)
            interface = (target / "agents/openai.yaml").read_text(encoding="utf-8")
            fields = dict(line.strip().split(": ", 1) for line in interface.splitlines()[1:])
            self.assertIn("$" + target.name, json.loads(fields["default_prompt"]))
            self.assertIn(len(json.loads(fields["short_description"])), range(25, 65))

    def test_first_lesson_runs_on_unseen_examples(self):
        program = example("python", "lessons.md") + """
assert not check_photo([])
assert not check_photo([("整理照片", "待指派", "未定")] * 2)
assert check_photo([("交樣品", "小林", "週五"), ("整理照片", "待指派", "未定")])
"""
        with tempfile.TemporaryDirectory() as root:
            subprocess.run([sys.executable, "-I", "-B", "-"], input=program,
                           text=True, cwd=root, check=True)

    def test_templates_accept_another_domain(self):
        assets = SKILL / "assets"
        cases = json.loads((assets / "cases-template.json").read_text(encoding="utf-8"))
        self.assertEqual([case["情境"] for case in cases], ["正常", "邊界", "不適用"])
        for case in cases:
            self.assertIsInstance(case["精確檢查"], list)
            self.assertIsInstance(case["人工判斷"], list)
            self.assertTrue(case["預期決定"])
        template = (assets / "skill-template.md").read_text(encoding="utf-8")
        fields = ["event-notice", "製作活動公告", "活動公告", "主辦方資料", "入場要求", "場地",
                  "請主辦方確認", "入場要票", "列出票價", "免費", "註明免票",
                  "售票", "轉交售票窗口", "表格", "日期", "文案", "原文", "請人複核",
                  "主辦方定價及公告", "兩邊金額相同", "詢問主辦方",
                  "免費入場通知", "寫明免票", "票種不明就請人複核",
                  "工具紀錄", "沒有代售票券", "缺紀錄就標待驗"]
        expanded = re.sub(r"\{\{[^{}]+\}\}", lambda _: fields.pop(0), template)
        self.assertFalse(fields)
        self.assertTrue(expanded.startswith('---\nname: event-notice\ndescription: "製作活動公告"\n---\n'))
        rules = re.findall(r"^- (R\d+)\s", expanded, re.M)
        checks = re.findall(r"^\| (R\d+) \| [^|\n]+ \| [^|\n]+ \| [^|\n]+ \|$", expanded, re.M)
        self.assertEqual(rules, ["R1", "R2", "R3"])
        self.assertCountEqual(checks, rules)
        self.assertEqual([c["規則編號"] for c in cases], [[r] for r in rules])

    def test_extra_exercises_and_coverage_example(self):
        source = (SKILL / "references/lessons.md").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"^## 延伸(.)", source, re.M), ["一", "二"])
        program = source.split("## 延伸一", 1)[1].split("```python\n", 1)[1].split("\n```", 1)[0] + """
assert coverage_gaps(["R9", "R8"], ["R9", "R7"], ["R8"]) == ({"R8"}, {"R9"}, {"R7"})
assert coverage_gaps(["R9"], ["R9"], ["R9", "R9"]) == (set(), set(), set())
"""
        with tempfile.TemporaryDirectory() as root:
            subprocess.run([sys.executable, "-I", "-B", "-"], input=program,
                           text=True, cwd=root, check=True)

    def test_each_coach_scenario_has_a_rubric(self):
        for filename, coach in (("README.md", "skill-coach"), ("README.en.md", "skill-coach-en")):
            with self.subTest(filename=filename):
                content = (ROOT / "evals/skill-coach" / filename).read_text(encoding="utf-8")
                prompts = re.findall(r"^(\d+)\. \*\*(.+)$", content, re.M)
                criteria = re.findall(r"^\| (\d+) \| [^|\n]+ \| [^|\n]+ \|$", content, re.M)
                self.assertEqual([num for num, _ in prompts], list(map(str, range(1, 12))))
                self.assertEqual(criteria, [num for num, _ in prompts])
                for number, prompt in prompts:
                    if number in ("9", "10", "11"):
                        self.assertIn("$" + coach + " ", prompt)


@unittest.skipUnless(os.name == "posix", "私有進度工具僅支援 POSIX")
class Progress(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root = Path(work.name)
        self.folder = self.root / ".skill-coach"
        self.data = json.loads(example("json", "progress.md"))

    def call(self, *args, ok=True):
        result = subprocess.run([sys.executable, "-I", "-B", str(SKILL / "scripts/progress.py"), *args],
                                input=json.dumps(self.data, ensure_ascii=False), text=True,
                                capture_output=True, cwd=self.root)
        self.assertEqual(result.returncode == 0, ok, result.stderr or result.stdout)
        return result.stdout.strip()

    def test_consent_and_read_only_before_directory_creation(self):
        self.call("save", ok=False)
        self.call("load", "a" * 32 + ".json", ok=False)
        self.data["模式"] = "只讀健檢"
        self.call("save", "--consent", ok=False)
        self.data["模式"] = "建立"
        self.data["原始對話"] = "不該保存"
        self.call("save", "--consent", ok=False)
        self.assertEqual(list(self.root.iterdir()), [])

    def test_round_trip_and_no_overwrite(self):
        first = self.root / self.call("save", "--consent")
        self.assertEqual(first.parent, self.folder)
        self.assertEqual(stat.S_IMODE(first.stat().st_mode), 0o600)
        self.assertEqual(stat.S_IMODE(first.parent.stat().st_mode), 0o700)
        self.assertEqual(json.loads(self.call("load", first.name)), self.data)
        self.data["節奏"] = "快速"
        second = self.root / self.call("save", "--consent")
        self.assertNotEqual(first, second)
        self.assertNotEqual(json.loads(self.call("load", first.name)), self.data)
        self.assertEqual(json.loads(self.call("load", second.name)), self.data)

    def test_reject_shared_or_redirected_progress(self):
        outside = self.root / "shared"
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
        self.call("load", "../.skill-coach/" + first.name, ok=False)
        link = self.folder / ("e" * 32 + ".json")
        link.symlink_to(first)
        self.call("load", link.name, ok=False)
        first.chmod(0o644)
        self.call("load", first.name, ok=False)
