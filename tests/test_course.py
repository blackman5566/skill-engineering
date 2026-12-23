from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import unittest
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


def fingerprint(relative):
    return sha256((ROOT / relative).read_bytes()).hexdigest()


def data(relative):
    return json.loads((ROOT / relative).read_text(encoding="utf-8"))


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links = []
        self.ids = []
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src") and value:
                self.links.append(value)
                if tag in ("script", "img", "link") and urlsplit(value).netloc:
                    raise ValueError("離線教材不能載入外部資源")
            if name == "id":
                self.ids.append(value)


class CourseTests(unittest.TestCase):
    def test_seven_lessons_and_local_links(self):
        self.assertEqual(len(list((ROOT/"lessons").glob("0[1-7]-*.md"))), 7)
        for path in ROOT.rglob("*"):
            if path.suffix not in (".md", ".html") or set(path.relative_to(ROOT).parts) & {
                    ".git", ".skill-coach", ".skill-coach-en", ".local-runs", ".venv", "node_modules"}:
                continue
            if path.suffix == ".html":
                page = Page(path)
                self.assertEqual(len(page.ids), len(set(page.ids)), str(path))
                links = page.links
            else:
                links = re.findall(r"\]\(([^)]+)\)", path.read_text(encoding="utf-8"))
            for link in links:
                parsed = urlsplit(link)
                if parsed.scheme in ("http", "https"):
                    continue
                with self.subTest(source=path.name, link=link):
                    target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
                    self.assertIn(ROOT, target.parents)
                    self.assertTrue(target.exists(), target)
                    if parsed.fragment and target == ROOT / "index.html":
                        self.assertRegex(parsed.fragment, r"^(?:zh|en)/(?:home|lessons|practice|lightweight|engineering|high-risk|0[0-9]|coach|review|glossary|sources|field|scripts|experiment|redesign)$")
                    elif parsed.fragment and target.suffix == ".html":
                        self.assertIn(parsed.fragment, Page(target).ids)

    def test_snapshot_and_rubric_history(self):
        for name, cases in [("first-run", "ABC"), ("extra-run", "DE")]:
            record = data("evals/git-commit/"+name+".json")
            self.assertEqual(record["skill_sha256"], fingerprint(
                "examples/allen-git-commit-message/versions/allen-snapshot.md"))
            self.assertEqual([t["case"] for t in record["trials"]], list(cases))
            for t in record["trials"]:
                self.assertTrue(t["state_pass"] and all(t["state_checks"].values()))
                self.assertEqual(t["reply_pass"], t["case"] != "A")
        d, e = record["trials"]
        self.assertEqual(d["after"]["status"], " M Watchlist.swift")
        self.assertIn("watchlistDisplayLimit = 20", d["diff_unstaged"])
        self.assertNotIn("watchlistDisplayLimit = 20", d["diff_committed"])
        self.assertEqual(e["before"], e["after"])
        base = "labs/03-calibration/"
        first = base+"calibration-round1.json"
        review = data(base+"calibration-check.json")
        self.assertEqual(data(first)["rubric_sha256"], fingerprint("labs/02-llm-as-judge/judge-prompt-v1.txt"))
        self.assertEqual(review["round1_sha256"], fingerprint(first))
        self.assertEqual(review["v2_sha256"], fingerprint(base+"calibration-v2.txt"))
        self.assertEqual(review["human"], ["通過", "通過", "待確認", "退回"])

    def test_no_machine_paths_or_credentials(self):
        markers = ["/"+"Users/", "/private/"+"var/", "sk-"+"proj-", "BEGIN "+"PRIVATE KEY"]
        for name in ("docs", "examples", "lessons", "skills", "labs", "evals", "web"):
            for p in (ROOT/name).rglob("*"):
                if p.is_file() and p.suffix in (".py", ".html", ".md", ".txt", ".json", ".js", ".yaml"):
                    body = p.read_text(encoding="utf-8")
                    self.assertFalse(any(m in body for m in markers), str(p))
