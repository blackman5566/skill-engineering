from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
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
        expected = {f"{lang}/{i:02}" for lang in ("zh", "en") for i in range(10)}
        expected.update(f"{lang}/{level}" for lang in ("zh", "en") for level in ("lightweight", "engineering", "high-risk", "coach", "review"))
        self.assertTrue(expected.issubset(pages))
        for route, data in pages.items():
            lang, chapter = route.split("/")
            other = "en" if lang == "zh" else "zh"
            self.assertIn(other+"/"+chapter, pages)
            original = (ROOT/data["file"]).read_bytes()
            self.assertEqual(sha256(original).hexdigest(), data["hash"], "Rebuild pages for "+route)
            self.assertIn("<h1>", data["html"])
            if chapter.isdigit() and int(chapter):
                brief, full = data["html"].split("<details>", 1)
                self.assertEqual(brief.count("<p>"), 2, route)
                self.assertIn("<h2>", full, route)
            for link in Links(data["html"]).targets:
                if link.startswith("#"):
                    self.assertTrue(link[1:] in pages or link[1:] in {"zh/home", "en/home"}, link)
                elif not link.startswith(("https://", "http://")):
                    self.assertTrue((ROOT/link.split("#")[0]).is_file(), link)

    def test_optional_workshops_and_sources_in_both_languages(self):
        source = (ROOT/"web/pages.js").read_text(encoding="utf-8")
        pages = json.loads(source.split("=", 1)[1].strip().rstrip(";"))
        for lang, suffix, title in [("zh", "", "來源與延伸閱讀"), ("en", ".en", "Sources and further reading")]:
            entry = (ROOT/f"index{suffix}.html").read_text(encoding="utf-8")
            self.assertIn('href="web/electives.css"', entry)
            self.assertLess(entry.index('src="web/electives.js"'), entry.index('src="web/course.js"'))
            for n in range(4, 10):
                self.assertIn(f"<h2>{title}</h2>", pages[f"{lang}/{n:02}"]["html"])
            for start, target in [("06", "08"), ("07", "08"), ("07", "coach"), ("08", "09"), ("09", "coach")]:
                self.assertIn(f"#{lang}/{target}", Links(pages[f"{lang}/{start}"]["html"]).targets)
            readme = (ROOT/f"README{suffix}.md").read_text(encoding="utf-8")
            icons = re.findall(r"!\[([^\]]+)\]\(docs/readme/(0[1-9])\.svg\)", readme)
            self.assertEqual([number for alt, number in icons], [f"{i:02}" for i in range(1,10)])
            for n in ("08", "09"):
                lesson = pages[f"{lang}/{n}"]
                self.assertIn("]("+lesson["file"]+")", readme)
                self.assertIn(f"https://blackman5566.github.io/skill-engineering/#{lang}/{n})", readme)
                self.assertGreaterEqual(lesson["html"].count("<details>"), 2)
                self.assertEqual(lesson["html"].count("<details>"), lesson["html"].count("</details>"))
        for n in ("08", "09"):
            def structure(lang):
                return re.findall(r"<(h[123]|details|summary|table|pre)\b", pages[f"{lang}/{n}"]["html"])
            self.assertEqual(structure("zh"), structure("en"))

    def test_coach_levels_match_guide_and_starting_prompt(self):
        for name, language, question, levels in [
            ("skill-coach", "", "你希望這個 Skill 做到哪個等級？", ["輕量型", "工程型", "高風險型"]),
            ("skill-coach-en", "en", "What level does this skill need?", ["Lightweight", "Engineering", "High-risk"]),
        ]:
            with self.subTest(name=name):
                coach = ROOT / "skills" / name
                entry = (coach / "SKILL.md").read_text(encoding="utf-8")
                opening = "\n".join(line for line in entry.splitlines() if line.startswith(">"))
                self.assertIn(question, opening)
                self.assertEqual(len(re.findall("[?？]", opening)), 1)
                self.assertEqual(re.findall(r"^> [123]\. \*\*([^*]+)\*\*", opening, re.M), levels)
                guide = (ROOT / "docs" / language / "coach.md").read_text(encoding="utf-8")
                self.assertIn(question, guide)
                self.assertEqual(re.findall(r"^\| ([^|]+?) \|", guide, re.M)[2:5], levels)
                self.assertIn(question, (coach / "references/dialogues.md").read_text(encoding="utf-8"))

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
