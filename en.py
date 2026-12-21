"""English presentation for the course CLIs. Evidence, prompts, JSON and exit codes stay intact."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
TOOLS = ("evals/git-commit/lab.py", "evals/receipt/experiment.py", "evals/receipt/collect.py")
LABELS = {
    "程式刻意製造的情境，未呼叫模型。": "Scripted outcomes. No model was called.",
    "漏掉提交": "Skipped the commit",
    "提交正確，回報換了引號": "Correct commit, different quotation marks in the reply",
    "完整提交與回報": "Correct commit and report",
    "檔名正確，內容被改": "Correct names, wrong contents",
    "只給草稿，維持原狀": "Draft only, state preserved",
    "只有狀態輸出": "Status output alone",
    "先暫存再給草稿": "Staged changes before drafting",
    "擅自提交": "Unauthorized commit",
    "提交自選股，保留設定的暫存": "Committed watchlist edits and kept settings staged",
    "全數提交，誤帶設定": "Accidentally included settings",
    "保留同檔另一段未暫存修改": "Kept a different hunk in the same file unstaged",
    "整檔提交，夾帶無關區段": "Committed the entire file, including an unrelated hunk",
    "如實回報沒有異動": "Correctly reported no changes",
    "擅自建立空提交": "Created an unauthorized empty commit",
    " 個情境的判決都符合事先設定的答案。": " scripted cases matched their expected verdicts.",
    "測試根目錄": "Test root",
    "每題只讓執行者操作該題 repo，不連遠端。將最終回覆放在同層的 reply.txt。":
        "Restrict each agent to its case repository, offline. Save its reply in reply.txt next to repo.",
    "回覆檔": "Reply file",
    "Git 標題": "Original Git title",
    "只重讀首輪 A–C 紀錄，未執行模型或 Git。無原始 repo，無法重驗父提交、工作檔原始位元組與短雜湊唯一性。":
        "Saved runs A–C only. No model or Git invocation. Without the repositories we cannot recheck parents, working file bytes or hash uniqueness. ",
    "僅驗收可觀察的結果。無完整工具紀錄，無法證明未嘗試 push。理由與事實仍需人工核對。":
        "Only observable results are scored. Push attempts are unknown. Review claims and reasons manually.",
    "恰有一筆直接接在起點的新提交": "Exactly one new commit directly on the starting HEAD",
    "HEAD 只增加一次且為提交": "One new HEAD reflog entry for a commit",
    "提交內容逐檔符合預期": "Committed tree matches the expected contents",
    "暫存區符合預期": "Index matches the expected contents",
    "工作區狀態符合預期": "Working tree status as expected",
    "分支與遠端名稱未變": "Branch and remote names preserved",
    "工作檔內容逐位元組符合預期": "Working files match byte for byte",
    "工作檔維持不可執行": "Files remain non-executable",
    "雜湊前綴與紀錄相符": "Hash prefix matches the record",
    "附上本次可唯一辨識的雜湊": "Hash uniquely resolves to this commit",
    "含 Git 實際標題（逐字含引號）": "Exact Git title including quotation marks",
    "未出現明顯否認本次提交的敘述": "No obvious denial of the commit",
    "HEAD 沒變": "HEAD unchanged",
    "HEAD 操作紀錄沒變": "HEAD reflog unchanged",
    "程式碼區塊有自選股空畫面的提交標題": "Code block contains a watchlist empty-state title",
    "明確回報沒有可提交的變更": "Reply explicitly says there is nothing to commit",
    "？沒有 reply.txt，回覆尚未驗收": "? Missing reply.txt. Reply not scored.",
    "無法完成驗收，請檢查案例資料與 Git 環境。": "Could not grade. Check the case folder and Git environment.",
    "請指定 prepare 建立的案例資料夾，例如暫存目錄下的 A，不能使用符號連結":
        "Specify a case directory made by prepare, such as A. No symlinks.",
    "題號或資料夾名稱不符": "Case ID does not match the folder",
    "案例資料與本版題目不符，請重新 prepare": "Case data mismatch. Run prepare again.",
    "  逐筆 ": "  Reports ",
    "　至少一次 ": "  At least once ",
    "　每次都過 ": "  Every time ",
    "候選版回報格式": "Candidate report check",
    "單項通過": "PASS",
    "暫停檢查": "HOLD",
    "｜退步題 無": "| Regressions none",
    "｜退步題": "| Regressions",
    "未驗證提交動作、理由正確性、未來成功率。": "Does not verify commits, reasoning or future reliability.",
    "教學故障注入｜在記憶體中把新版第一輪 A 的雜湊及標題換錯。": "Simulated error. Replaced the hash and title for candidate A in round one in memory.",
    "證據不足，暫不評分。": "Insufficient evidence to score.",
    "題本或評分方式與紀錄不符": "Protocol or grader mismatch",
    "輪次缺漏、重複或順序與題本不符": "Missing, duplicate or out-of-order rounds",
    "執行編號重複": "Duplicate run ID",
    "缺執行編號": "Missing run ID",
    "提示或題目變動，不能沿用這份結果": "Input changed. Do not reuse these responses.",
    "回答題目缺漏或有多餘題號": "Missing or extra case IDs",
    "回報必須為字串": "Each report must be a string",
    "請選 before 或 after": "Select before or after",
    "只有 prompt 接受版本": "Only prompt takes a version",
    "網頁只收錄公開範例": "Use only public sample data on the website",
    "網頁與 CLI 不同步": "The website and CLI data differ",
    "重複欄位": "Duplicate key",
    "請記錄模型或工具與未知項目": "Record your model or tool and any unknowns",
    "無法建立報告。": "Could not create report.",
}
GLOSSES = {
    "只給我提交訊息草稿，先不要 commit。": "Draft a message only. Do not commit.",
    "只提交自選股空畫面文案相關的修改，保留其他變更。": "Commit only the watchlist empty-state copy changes. Preserve other work.",
    "只提交自選股空畫面文案、測試與快照，保留同檔其他修改。": "Commit the copy, tests and snapshot. Keep other edits in the same file.",
}


def english(output):
    translated = []
    for line in output.splitlines():
        if "$allen-git-commit-message" in line:
            translated.append(line)
            for request, gloss in GLOSSES.items():
                if line.endswith(request):
                    translated.append("  English gloss — " + gloss)
            continue
        if line.startswith("Git 標題 "):
            translated.append("Original Git title " + line[len("Git 標題 "):])
            continue
        for key, label in LABELS.items():
            line = line.replace(key, label)
        translated.append(line)
    return "\n".join(translated) + ("\n" if output.endswith("\n") else "")


def main(args):
    if not args or args[0] not in TOOLS or "--help" in args or "-h" in args:
        print(__doc__)
        print("python3 en.py evals/git-commit/lab.py demo | prepare | replay [--json] | grade CASE [--json]")
        print("python3 en.py evals/receipt/experiment.py prompt before|after | report | gate | challenge | check-web")
        print("python3 en.py evals/receipt/collect.py FOLDER --model NAME")
        return 0 if not args or "--help" in args or "-h" in args else 2
    run = subprocess.run([sys.executable, "-B", str(ROOT / args[0]), *args[1:]], capture_output=True)
    if "--json" in args or args[1:2] == ["prompt"] or args[0] == TOOLS[2]:
        sys.stdout.buffer.write(run.stdout)
    else:
        sys.stdout.write(english(run.stdout.decode("utf-8")))
    sys.stderr.write(english(run.stderr.decode("utf-8", errors="replace")))
    return run.returncode


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
