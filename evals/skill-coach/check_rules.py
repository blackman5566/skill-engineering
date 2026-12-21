"""Compare rule IDs in Skill Coach's Markdown and JSON templates. Never run their contents."""
import argparse
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
ID = re.compile(r"R[1-9][0-9]*")


def read_ids(markdown, cases):
    """Read the two named sections of the Coach format, excluding fenced examples."""
    rules, checks, tested = set(), set(), set()
    section, fence = "", ""
    for line in markdown.splitlines():
        text = line.strip()
        if fence:
            if text.startswith(fence) and not text.strip(fence[0]):
                fence = ""
            continue
        start = re.match(r"^`{3,}|^~{3,}", text)
        if start:
            fence = start.group()
        elif text.startswith("#"):
            section = text
        elif section in ("## 怎麼決定", "## How to decide") and text:
            # Silently ignoring a different bullet style could make an unchecked rule disappear.
            if not text.startswith("- "):
                raise ValueError("規則請沿用範本格式 / Expected a rule like '- R1 Do this'")
            fields = text[2:].split(maxsplit=1)
            if len(fields) != 2 or not ID.fullmatch(fields[0]) or fields[0] in rules:
                raise ValueError("規則編號缺漏或重複 / Invalid or duplicate rule ID")
            rules.add(fields[0])
        elif section in ("## 交付前", "## Before delivery") and text.startswith("|"):
            cells = [s.strip() for s in text.strip("|").split("|")]
            if cells[0] in ("規則", "Rule") or re.fullmatch(r":?-+:?", cells[0]):
                continue
            if len(cells) != 4 or not all(cells) or not ID.fullmatch(cells[0]):
                raise ValueError("檢查列格式錯誤 / Expected four nonempty check columns")
            checks.add(cells[0])
    if not rules or fence or not isinstance(cases, list):
        raise ValueError("請核對雙語範本格式 / Expected Coach Markdown and a JSON list")
    for case in cases:
        ids = case.get("規則編號", case.get("rule_ids")) if isinstance(case, dict) else None
        if not isinstance(ids, list) or not ids or any(not isinstance(i, str) or not ID.fullmatch(i) for i in ids):
            raise ValueError("案例缺少有效編號 / Expected a nonempty list of rule IDs in each case")
        tested.update(ids)
    return rules, checks, tested


def report(rules, checks, tested, en):
    gaps = (rules - checks, rules - tested, (checks | tested) - rules)
    labels = ("Missing checks", "Missing cases", "Unknown IDs") if en else ("缺檢查", "缺案例", "沒有對應規則")
    for label, ids in zip(labels, gaps):
        if ids:
            print(label, ", ".join(sorted(ids, key=lambda i: int(i[1:]))))
    if not any(gaps):
        print("All IDs matched. Meaning and behavior remain untested." if en else
              "編號全部對上了。規則的意思與實際行為仍要另外驗。")
    return int(any(gaps))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--en", action="store_true", help="Show results in English")
    parser.add_argument("--demo", action="store_true", help="Remove one check in memory and compare")
    parser.add_argument("files", nargs="*", type=Path, metavar="FILE")
    args = parser.parse_args()
    if args.demo:
        if args.files:
            parser.error("--demo takes no files")
        folder = ROOT / "skills" / ("skill-coach-en" if args.en else "skill-coach") / "assets"
        args.files = [folder / "skill-template.md", folder / "cases-template.json"]
    if len(args.files) != 2:
        parser.error("Use --demo or provide SKILL.md and cases.json")
    try:
        skill, cases = (path.read_text(encoding="utf-8") for path in args.files)
        data = json.loads(cases)
        if args.demo:
            print("1. Omit the R2 check" if args.en else "1. 拿掉 R2 的檢查")
            broken = re.sub(r"^\| R2 \|.*$", "", skill, flags=re.M)
            if report(*read_ids(broken, data), args.en) != 1:
                raise ValueError("Demo did not detect missing R2")
            print("2. Restore the original" if args.en else "2. 換回原本的清單")
        return report(*read_ids(skill, data), args.en)
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
