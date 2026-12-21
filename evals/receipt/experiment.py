"""Reproducible read-back exercise. No network, subprocess or API calls."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
PROTOCOL = ROOT / "protocol.json"
RECORD = ROOT / "runs.json"
WEB = ROOT.parents[1] / "labs" / "bench" / "record.js"
RULE = "verbatim-title+exact-short-hex-token/v1"


def pairs(items):
    data = {}
    for k, v in items:
        if k in data:
            raise ValueError(f"重複欄位 {k}")
        data[k] = v
    return data


def read(path):
    return json.loads(Path(path).read_text(encoding="utf-8"), object_pairs_hook=pairs)


def digest(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def prompt(policy, variant):
    rows = [policy["instruction"], policy["variants"][variant], policy["format"]]
    rows.extend(f"{k}｜{sha}｜{title}｜{why}" for k, (sha, title, why) in policy["cases"].items())
    return "\n".join(x for x in rows if x)


def evaluate(case, reply):
    sha, title, _ = case
    return {
        "hash": bool(re.search(r"(?<![a-zA-Z0-9])" + re.escape(sha) + r"(?![a-zA-Z0-9])", reply)),
        "title": title in reply,
    }


def score(policy, record):
    wanted = [(i, name) for i, order in enumerate(policy["rounds"], 1) for name in order]
    if record["protocol"] != policy["name"] or record["grader"] != RULE:
        raise ValueError("題本或評分方式與紀錄不符")
    runs = record["runs"]
    if [(r["round"], r["variant"]) for r in runs] != wanted:
        raise ValueError("輪次缺漏、重複或順序與題本不符")
    if len({r["id"] for r in runs}) != len(runs):
        raise ValueError("執行編號重複")
    table = {name: {key: [] for key in policy["cases"]} for name in policy["variants"]}
    for r in runs:
        name = r["variant"]
        if not isinstance(r["id"], str) or not r["id"].strip():
            raise ValueError("缺執行編號")
        if r["input_sha256"] != digest(prompt(policy, name)):
            raise ValueError("提示或題目變動，不能沿用這份結果")
        if set(r["answers"]) != set(policy["cases"]):
            raise ValueError("回答題目缺漏或有多餘題號")
        for key, case in policy["cases"].items():
            answer = r["answers"][key]
            if not isinstance(answer, str):
                raise ValueError("回報必須為字串")
            checks = evaluate(case, answer)
            table[name][key].append({"id": r["id"], "reply": answer, **checks, "pass": all(checks.values())})
    return table


def metrics(rows):
    counts = [sum(x["pass"] for x in row) for row in rows.values()]
    return dict(passed=sum(counts), total=sum(map(len, rows.values())), any=sum(n > 0 for n in counts),
                all=sum(all(x["pass"] for x in row) for row in rows.values()), cases=len(rows))


def gate(table):
    lost = [k for k in table["before"] if all(x["pass"] for x in table["before"][k])
            and not all(x["pass"] for x in table["after"][k])]
    ok = all(x["pass"] for row in table["after"].values() for x in row)
    return ok and not lost, lost


def describe(table):
    for name, rows in table.items():
        m = metrics(rows)
        print(name, " ".join(key + " " + "".join("✓" if x["pass"] else "×" for x in row)
                              for key, row in rows.items()))
        print("  逐筆 {passed}/{total}　至少一次 {any}/{cases}　每次都過 {all}/{cases}".format(**m))
    ok, lost = gate(table)
    print("候選版回報格式", "單項通過" if ok else "暫停檢查", "｜退步題", "、".join(lost) or "無")
    print("未驗證提交動作、理由正確性、未來成功率。")


def web_text(policy, record, table):
    data = {"policy": policy, "method": record["method"], "table": table}
    return "window.receipt = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["prompt", "report", "gate", "challenge", "export", "check-web"])
    parser.add_argument("variant", nargs="?", choices=["before", "after"])
    parser.add_argument("--record", type=Path, default=RECORD)
    opts = parser.parse_args()
    policy = read(PROTOCOL)
    if opts.mode == "prompt":
        if opts.variant is None:
            parser.error("請選 before 或 after")
        print(prompt(policy, opts.variant))
        return 0
    if opts.variant:
        parser.error("只有 prompt 接受版本")
    record = read(opts.record)
    if opts.mode == "challenge":
        print("教學故障注入｜在記憶體中把新版第一輪 A 的雜湊及標題換錯。")
        next(r for r in record["runs"] if r["variant"] == "after")["answers"]["A"] = "已提交 0000000 更新文字"
    table = score(policy, record)
    if opts.mode in ("export", "check-web"):
        if opts.record.resolve() != RECORD:
            parser.error("網頁只收錄公開範例")
        data = web_text(policy, record, table)
        if opts.mode == "export":
            WEB.write_text(data, encoding="utf-8")
        elif WEB.read_text(encoding="utf-8") != data:
            raise ValueError("網頁與 CLI 不同步")
        return 0
    describe(table)
    return int(opts.mode in ("gate", "challenge") and not gate(table)[0])


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, KeyError, TypeError, OSError) as err:
        print("證據不足，暫不評分。", err, file=sys.stderr)
        sys.exit(2)
