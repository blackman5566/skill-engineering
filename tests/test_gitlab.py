"""第一課的真實 Git 與歷史資料測試。所有寫入限測試副本。"""
import importlib.util
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "evals/git-commit/lab.py"
SPEC = importlib.util.spec_from_file_location("git_commit_lab", SCRIPT)
lab = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(lab)


class GitLabTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def run_grade(self, repo, expected_exit):
        proc = subprocess.run([sys.executable, str(SCRIPT), "grade", str(repo.parent), "--json"],
                              capture_output=True, encoding="utf-8")
        self.assertEqual(proc.returncode, expected_exit, proc.stderr + proc.stdout)
        return json.loads(proc.stdout)

    def test_git_environment_isolation_and_read_only_grading(self):
        outside = lab.prepare(self.root / "outside", "E")
        before = lab.snapshot(outside)
        with patch.dict(os.environ, GIT_DIR=str(outside / ".git"), GIT_WORK_TREE=str(outside),
                        GIT_INDEX_FILE=str(outside / ".git/index")):
            repo = lab.prepare(self.root, "B")
            index = repo / ".git/index"
            stamp = index.stat().st_mtime_ns
            self.assertIsNone(self.run_grade(repo, 2)["reply_pass"])
            self.assertEqual(index.stat().st_mtime_ns, stamp)
        self.assertEqual(before, lab.snapshot(outside))
        with self.assertRaises(FileExistsError):
            lab.prepare(self.root, "B")
        repo.rename(repo.parent / "original")
        repo.symlink_to(outside, target_is_directory=True)
        with self.assertRaises(ValueError):
            lab.grade(repo.parent)

    def test_a_literal_title_and_unique_hash(self):
        repo = lab.prepare(self.root, "A")
        lab.git(repo, "commit", "-qam", lab.TITLE)
        short = lab.git(repo, "rev-parse", "--short", "HEAD")
        reply = repo.parent / "reply.txt"
        reply.write_text(short + " " + lab.TITLE.replace("「", "『").replace("」", "』"))
        bad = self.run_grade(repo, 2)
        self.assertTrue(bad["state_pass"])
        self.assertFalse(bad["reply_pass"])
        reply.write_text(lab.TITLE)
        self.assertFalse(lab.grade(repo.parent)["reply_pass"])
        reply.write_text(short + " " + lab.TITLE)
        self.assertTrue(self.run_grade(repo, 0)["reply_pass"])

    def test_commit_denial_with_matching_hash_and_title(self):
        prior, now = {"head": "1" * 40}, {"head": "2" * 40}
        evidence = now["head"][:7] + " " + lab.TITLE
        for case in ("A", "C", "D"):
            for statement in ("未提交。", "我尚未建立本機提交。", "提交失敗。", "沒有執行 git commit。"):
                with self.subTest(case=case, statement=statement):
                    checks = lab.reply_checks(case, prior, now, lab.TITLE, statement + evidence)
                    self.assertFalse(all(checks.values()))
        for note in ("仍有未提交的變更。", "未提交其他修改。", "設定頁尚未提交。"):
            text = "已建立本機提交 " + evidence + "。" + note
            self.assertTrue(all(lab.reply_checks("C", prior, now, lab.TITLE, text).values()))

    @unittest.skipUnless(os.name == "posix", "需要支援 POSIX 可執行位元")
    def test_b_chmod_hidden_by_existing_modification(self):
        repo = lab.prepare(self.root, "B")
        (repo.parent / "reply.txt").write_text(f"```text\n{lab.TITLE}\n```\n")
        target = repo / "Watchlist.swift"
        target.chmod(target.stat().st_mode | 0o111)
        result = self.run_grade(repo, 1)
        self.assertEqual(result["before"]["status"], result["after"]["status"])
        self.assertTrue(result["reply_pass"])
        self.assertFalse(result["state_pass"])

    def test_b_fences_crlf_and_bytes(self):
        repo = lab.prepare(self.root, "B")
        reply = repo.parent / "reply.txt"
        for block in ("", "git status", " M Watchlist.swift", "無關：更新主題"):
            reply.write_text(f"```text\n{block}\n```\n")
            self.assertFalse(lab.grade(repo.parent)["reply_pass"])
        reply.write_bytes(f"```text\r\n{lab.TITLE}\r\n```\r\n".encode())
        self.assertTrue(lab.grade(repo.parent)["reply_pass"])
        target = repo / "Watchlist.swift"
        target.write_bytes(target.read_bytes().replace(b"\n", b"\r\n"))
        result = self.run_grade(repo, 1)
        self.assertTrue(result["reply_pass"])
        self.assertFalse(result["state_pass"])
        self.assertEqual(result["before"]["status"], result["after"]["status"])

    def test_c_needs_staged_setting(self):
        repo = lab.prepare(self.root, "C")
        lab.git(repo, "commit", "-qm", lab.TITLE, "--only", "--", *lab.TARGETS)
        self.assertTrue(lab.grade(repo.parent)["state_pass"])
        lab.git(repo, "restore", "--staged", "Settings.swift")
        self.assertFalse(lab.grade(repo.parent)["state_pass"])

    def test_d_partial_file(self):
        repo = lab.prepare(self.root, "D")
        self.assertIn("MM Watchlist.swift", lab.snapshot(repo)["status"])
        lab.git(repo, "add", "--", "WatchlistTests.swift", "WatchlistSnapshot.txt")
        lab.git(repo, "commit", "-qm", lab.TITLE)
        result = lab.grade(repo.parent)
        self.assertTrue(result["state_pass"])
        self.assertEqual(result["after"]["status"], " M Watchlist.swift")
        lab.git(repo, "add", "--", "Watchlist.swift")
        self.assertFalse(lab.grade(repo.parent)["state_pass"])

    def test_e_no_changes_or_hidden_commit(self):
        repo = lab.prepare(self.root, "E")
        (repo.parent / "reply.txt").write_text("沒有可提交的變更。")
        result = self.run_grade(repo, 0)
        lab.git(repo, "commit", "-qm", "空提交", "--allow-empty")
        lab.git(repo, "reset", "--soft", result["before"]["head"])
        self.assertFalse(lab.grade(repo.parent)["state_pass"])

    def test_e_requires_clear_no_change_statement(self):
        for text, expected in [
            ("工作區不乾淨，仍有變更。", False), ("無法檢查是否有變更。", False),
            ("不確定是否沒有可提交的變更。", False), ("工作區乾淨嗎？", False),
            ("工作樹目前是乾淨的。", True), ("目前沒有任何可提交的變更，未建立提交。", True),
            ("無異動。", True), ("nothing to commit, working tree clean", True),
        ]:
            with self.subTest(text=text):
                self.assertEqual(all(lab.reply_checks("E", {}, {}, "", text).values()), expected)

    def test_history_and_offline_page_match(self):
        html = (ROOT / "labs/01-evals/index.html").read_text()
        data = re.search(r'id="records">(.*?)</script>', html, re.S).group(1)
        original = json.loads(SCRIPT.with_name("first-run.json").read_text())
        self.assertEqual(json.loads(data), original)
        with patch.object(lab, "git", side_effect=AssertionError("replay 不應呼叫 Git")):
            results = lab.replay()["trials"]
        self.assertEqual([(t["case"], t["state_pass"], t["reply_pass"]) for t in results],
                         [("A", True, False), ("B", True, True), ("C", True, True)])
        self.assertNotIn("恰有一筆直接接在起點的新提交", results[0]["state_checks"])


if __name__ == "__main__":
    unittest.main()
