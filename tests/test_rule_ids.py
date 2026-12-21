"""The coach's ID audit checks structure only, never skill behavior."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / "evals/skill-coach/check_rules.py"


class RuleIDs(unittest.TestCase):
    def run_checker(self, *args):
        return subprocess.run([sys.executable, "-B", TOOL, *args], capture_output=True, text=True)

    def test_original_and_missing_row_in_both_templates(self):
        for args, missing in [((), "缺檢查 R2"), (("--en",), "Missing checks R2")]:
            result = self.run_checker("--demo", *args)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn(missing, result.stdout)

    def check_pair(self, rules, cases, code):
        with tempfile.TemporaryDirectory() as folder:
            doc = Path(folder)/"SKILL.md"
            tests = Path(folder)/"cases.json"
            doc.write_text(rules, encoding="utf-8")
            tests.write_text(json.dumps(cases), encoding="utf-8")
            def snapshot():
                return {p.name: p.read_bytes() for p in Path(folder).iterdir()}
            before = snapshot()
            result = self.run_checker(doc, tests, "--en")
            self.assertEqual(result.returncode, code, result.stderr)
            self.assertEqual(before, snapshot())
            return result.stdout

    def test_uncovered_rule_or_dangling_case_and_fenced_counterexample(self):
        doc = """## How to decide
- R1 Give each section a heading
- R2 Replace names with codes
## Before delivery
| R1 | Draft | Check headings | Hold |
```text
| R2 | Transcript | Example only | Ignore |
```
"""
        result = self.check_pair(doc, [{"rule_ids":["R2", "R3"]}], 1)
        self.assertIn("Missing checks R2", result)
        self.assertIn("Missing cases R1", result)
        self.assertIn("Unknown IDs R3", result)
        # Matching IDs cannot detect a check that tests the wrong requirement.
        result = self.check_pair(doc + "| R2 | Draft | Short headings | Hold |", [{"rule_ids":["R1", "R2"]}], 0)
        self.assertIn("untested", result)

    def test_unrecognized_inputs_and_duplicates_cannot_pass(self):
        doc = "## 怎麼決定\n- R1 有小標\n"
        self.check_pair("", [], 2)
        self.check_pair(doc + "- R1 換代號", [], 2)
        self.check_pair(doc, [{"規則編號": "R1"}], 2)
        self.check_pair(doc + "## 交付前\n| R1 | 原稿 | | 補查 |", [], 2)

    def test_an_unrecognized_bullet_cannot_hide_a_rule(self):
        doc = ("## 怎麼決定\n- R1 有小標\n* R2 真名改代號\n"
               "## 交付前\n| R1 | 草稿 | 有小標 | 補查 |")
        self.check_pair(doc, [{"規則編號": ["R1"]}], 2)
