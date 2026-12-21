import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
DIR = ROOT / "evals" / "receipt"
SPEC = importlib.util.spec_from_file_location("receipt_experiment", DIR / "experiment.py")
exp = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(exp)


class ReceiptTests(unittest.TestCase):
    def setUp(self):
        self.policy = exp.read(exp.PROTOCOL)
        self.data = exp.read(exp.RECORD)

    def test_paired_experiment_only_changes_one_instruction(self):
        before, after = [exp.prompt(self.policy, x) for x in ("before", "after")]
        self.assertEqual(before, after.replace(self.policy["variants"]["after"] + "\n", ""))
        table = exp.score(self.policy, self.data)
        self.assertEqual(exp.gate(table), (True, []))
        for name, count in [("before", 0), ("after", 9)]:
            rows = table[name]
            self.assertEqual(exp.metrics(rows), dict(passed=9, total=9, any=3, all=3, cases=3))
            own = sum(self.policy["cases"][key][1] in x["reply"].splitlines()
                      for key, row in rows.items() for x in row)
            self.assertEqual(own, count)
        self.assertEqual(exp.WEB.read_text(encoding="utf-8"), exp.web_text(self.policy, self.data, table))

    def test_all_vs_any_and_gate(self):
        self.data["runs"][1]["answers"]["A"] = "00f5051 自選股：更新"
        table = exp.score(self.policy, self.data)
        self.assertEqual(exp.metrics(table["after"]), dict(passed=8, total=9, any=3, all=2, cases=3))
        self.assertEqual(exp.gate(table), (False, ["A"]))
        self.assertEqual(table["after"]["A"][0]["hash"], True)
        case = self.policy["cases"]["A"]
        checks = exp.evaluate(case, case[0]+"a "+case[1])
        self.assertEqual(checks, {"hash": False, "title": True})

    def test_reject_stale_or_incomplete_evidence(self):
        for change in ("input", "dup", "missing", "extra", "round", "version", "invalid"):
            data = exp.read(exp.RECORD)
            run = data["runs"][0]
            if change == "input":
                run["input_sha256"] = "0"
            elif change == "dup":
                run["id"] = data["runs"][1]["id"]
            elif change == "missing":
                del run["answers"]["C"]
            elif change == "extra":
                run["answers"]["D"] = "?"
            elif change == "round":
                data["runs"].pop()
            elif change == "invalid":
                run["answers"]["A"] = None
            else:
                data["grader"] = "other"
            with self.subTest(change=change), self.assertRaises(ValueError):
                exp.score(self.policy, data)

    def test_challenge_exit_and_evidence_preservation(self):
        original = exp.RECORD.read_bytes()
        for mode, code in [("challenge", 1), ("gate", 0), ("report", 0), ("check-web", 0)]:
            r = subprocess.run([sys.executable, str(DIR / "experiment.py"), mode], capture_output=True)
            self.assertEqual(r.returncode, code, r.stderr)
        self.assertEqual(exp.RECORD.read_bytes(), original)

    def test_collector_keeps_incomplete_answers_out_and_never_overwrites(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            args = [sys.executable, str(DIR / "collect.py"), tmp, "--model", "fixture"]
            for r in self.data["runs"]:
                path = folder / (r["id"]+".json")
                path.write_text(json.dumps(r["answers"]), encoding="utf-8")
            good = path.read_bytes()
            path.write_text('{"A":"a","A":"b","B":"c","C":"d"}', encoding="utf-8")
            self.assertEqual(subprocess.run(args, capture_output=True).returncode, 2)
            report = folder / "report.json"
            self.assertFalse(report.exists())
            path.write_bytes(good)
            subprocess.run(args, capture_output=True, check=True)
            self.assertEqual(exp.read(report)["runs"], self.data["runs"])
            self.assertEqual(subprocess.run(args, capture_output=True).returncode, 2)
            bad = folder / "bad.json"
            bad.write_text("{}", encoding="utf-8")
            r = subprocess.run([sys.executable, str(DIR / "experiment.py"), "gate", "--record", str(bad)],
                               capture_output=True)
            self.assertEqual(r.returncode, 2)
