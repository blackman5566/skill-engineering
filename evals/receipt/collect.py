"""Assemble six verbatim JSON responses from a local experiment."""
import argparse
import json
from pathlib import Path
import sys
import experiment as exp


def collect(root, model):
    if not model.strip():
        raise ValueError("請記錄模型或工具與未知項目")
    policy = exp.read(exp.PROTOCOL)
    runs = []
    for i, order in enumerate(policy["rounds"], 1):
        for variant in order:
            name = f"r{len(runs)+1:02}"
            answers = exp.read(root / (name + ".json"))
            runs.append(dict(id=name, round=i, variant=variant,
                             input_sha256=exp.digest(exp.prompt(policy, variant)), answers=answers))
    result = dict(protocol=policy["name"], grader=exp.RULE, method="使用者依題本順序提供回覆，未獨立驗證模型身分或送出的提示。",
                  model=model, runs=runs)
    exp.score(policy, result)
    return result


def main():
    p = argparse.ArgumentParser(description="讀取 r01.json 到 r06.json，新增 report.json。")
    p.add_argument("folder", type=Path)
    p.add_argument("--model", required=True)
    args = p.parse_args()
    data = collect(args.folder, args.model)
    dest = args.folder / "report.json"
    with dest.open("x", encoding="utf-8") as stream:
        json.dump(data, stream, indent=2, ensure_ascii=False)
        stream.write("\n")
    print(dest)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, TypeError, OSError) as err:
        print("無法建立報告。", err, file=sys.stderr)
        sys.exit(2)
