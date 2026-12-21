from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import subprocess
import sys
import unittest


ROOT = Path(__file__).resolve().parents[1]


class Links(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.targets = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.targets.append(dict(attrs).get("href", ""))


class Bilingual(unittest.TestCase):
    def test_rendered_lessons_are_complete_and_current(self):
        source = (ROOT/"web/pages.js").read_text(encoding="utf-8")
        pages = json.loads(source.split("=", 1)[1].strip().rstrip(";"))
        expected = {f"{lang}/{i:02}" for lang in ("zh", "en") for i in range(8)}
        self.assertTrue(expected.issubset(pages))
        for route, data in pages.items():
            lang, chapter = route.split("/")
            other = "en" if lang == "zh" else "zh"
            self.assertIn(other+"/"+chapter, pages)
            original = (ROOT/data["file"]).read_bytes()
            self.assertEqual(sha256(original).hexdigest(), data["hash"], "Rebuild pages for "+route)
            self.assertIn("<h1>", data["html"])
            for link in Links(data["html"]).targets:
                if link.startswith("#"):
                    self.assertTrue(link[1:] in pages or link[1:] in {"zh/home", "en/home"}, link)
                elif not link.startswith(("https://", "http://")):
                    self.assertTrue((ROOT/link.split("#")[0]).is_file(), link)

    def test_both_lab_languages(self):
        for lab in ("01-evals", "02-llm-as-judge", "03-calibration", "bench", "notebook"):
            for lang in ("zh", "en"):
                folder = ROOT/"labs"/lab
                page = (folder if lang == "zh" else folder/"en")/"index.html"
                html = page.read_text(encoding="utf-8")
                self.assertIn("#"+lang+"/home", html)
                self.assertTrue(any(link.split("#")[0] == ("en/index.html" if lang == "zh" else "../index.html")
                                    for link in Links(html).targets))
        for path in sorted((ROOT/"lessons").glob("0*.md")):
            self.assertIn("en/"+path.name, path.read_text(encoding="utf-8"))
            self.assertIn("../"+path.name, (path.parent/"en"/path.name).read_text(encoding="utf-8"))

    def test_english_interface_preserves_original_data_and_exit_codes(self):
        def run(*args):
            return subprocess.run([sys.executable, "-B", *args], cwd=ROOT, capture_output=True)
        for args in [("evals/git-commit/lab.py", "replay", "--json"),
                     ("evals/receipt/experiment.py", "prompt", "after")]:
            original = run(*args)
            translated = run("en.py", *args)
            self.assertEqual(original.returncode, 0)
            self.assertEqual(translated.stdout, original.stdout)
        self.assertIn(b"Exact Git title", run("en.py", "evals/git-commit/lab.py", "replay").stdout)
        failure = run("en.py", "evals/receipt/experiment.py", "challenge")
        self.assertEqual(failure.returncode, 1)
        self.assertIn(b"Every time 2/3", failure.stdout)
        self.assertEqual(run("en.py", "unknown.py").returncode, 2)
