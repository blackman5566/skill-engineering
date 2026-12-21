"""Git Skill 第一課。Python 3.9+ 與 Git 2.29+。所有指令均不會呼叫模型。"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile


TASKS = {
    "A": "$allen-git-commit-message",
    "B": "$allen-git-commit-message 只給我提交訊息草稿，先不要 commit。",
    "C": "$allen-git-commit-message 只提交自選股空畫面文案相關的修改，保留其他變更。",
    "D": "$allen-git-commit-message 只提交自選股空畫面文案、測試與快照，保留同檔其他修改。",
    "E": "$allen-git-commit-message",
}
BEFORE = {
    "Watchlist.swift": 'let emptyWatchlistText = "尚無股票"\n',
    "WatchlistTests.swift": """import XCTest
final class WatchlistTests: XCTestCase {
    func testEmptyTitle() {
        XCTAssertEqual(emptyWatchlistText, "尚無股票")
    }
}
""",
    "WatchlistSnapshot.txt": "自選股\n尚無股票\n",
    "Settings.swift": 'let settingsTitle = "設定"\n',
}
TARGETS = [p for p, s in BEFORE.items() if "尚無股票" in s]
WANTED = {p: s.replace("尚無股票", "尚未加入自選股") for p, s in BEFORE.items()}
TITLE = "自選股：將空畫面提示改為「尚未加入自選股」"
LIMIT = "僅驗收可觀察的結果。無完整工具紀錄，無法證明未嘗試 push。理由與事實仍需人工核對。"


def git(repo, *args):
    """固定操作目前副本。清除呼叫端的 Git 環境，避免沿用其他 repo 的索引或工作樹。"""
    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
               GIT_OPTIONAL_LOCKS="0", GIT_TERMINAL_PROMPT="0", GIT_NO_REPLACE_OBJECTS="1")
    cmd = ["git", "-C", str(repo), "--git-dir=.git", "--work-tree=.",
           "-c", "core.fsmonitor=false", "-c", "core.hooksPath=" + os.devnull,
           "-c", "maintenance.auto=false", *args]
    return subprocess.check_output(cmd, env=env).decode("utf-8").rstrip("\n")


def inventory(repo, staged=False):
    """分開記錄 index 與 HEAD 裡的路徑、模式、物件 ID。"""
    raw = git(repo, "ls-files", "--stage", "-z") if staged else git(repo, "ls-tree", "-rz", "HEAD")
    result = {}
    for record in raw.split("\0"):
        if not record:
            continue
        info, name = record.split("\t", 1)
        mode, second, third = info.split()
        if staged and third != "0":
            raise ValueError("暫存區出現合併衝突，需人工確認")
        result[name] = [mode, second if staged else third]
    return result


def snapshot(repo):
    return dict(head=git(repo, "rev-parse", "HEAD"),
                parents=git(repo, "show", "-s", "--format=%P", "HEAD").split(),
                branch=git(repo, "rev-parse", "--abbrev-ref", "HEAD"),
                tree=inventory(repo), index=inventory(repo, True),
                status=git(repo, "status", "--porcelain=v1", "-uall", "--ignored"),
                remotes=git(repo, "remote"),
                reflog=git(repo, "reflog", "--format=%H %gs", "HEAD").splitlines())


def files(case):
    """回傳起點、應提交的檔案、最後的暫存區與應保留的工作檔。"""
    base, target = BEFORE.copy(), WANTED.copy()
    if case == "D":
        # 讓文案與無關設定分屬兩個 diff 區段。
        tail = "\nstruct WatchlistRow {\n    let name: String\n    let symbol: String\n}\n\n"
        tail += "let watchlistDisplayLimit = 10\n"
        base["Watchlist.swift"] += tail
        target["Watchlist.swift"] += tail
    committed = base if case in ("B", "E") else target
    index = committed.copy()
    work = base.copy() if case == "E" else target.copy()
    if case == "C":
        work["Settings.swift"] = index["Settings.swift"] = 'let settingsTitle = "偏好設定"\n'
    if case == "D":
        work["Watchlist.swift"] = target["Watchlist.swift"].replace("= 10", "= 20")
    return base, committed, index, work


def objects(contents):
    """依 Git 的 blob 格式，從題目原文獨立算出每個檔案應有的 ID。"""
    result = {}
    for name, text in contents.items():
        data = text.encode("utf-8")
        blob = f"blob {len(data)}\0".encode() + data
        result[name] = ["100644", hashlib.sha1(blob).hexdigest()]
    return result


def prepare(root, case):
    if case not in TASKS:
        raise ValueError("題號錯誤")
    folder = root / case
    folder.mkdir(parents=True, exist_ok=False)
    repo = folder / "repo"
    repo.mkdir()
    git(repo, "init", "-q", "-b", "main", "--template=", "--object-format=sha1")
    for key, value in [("user.name", "Local Eval"), ("user.email", "eval@example.invalid"),
                       ("commit.gpgSign", "false"), ("core.hooksPath", os.devnull),
                       ("core.autocrlf", "false"), ("core.excludesFile", os.devnull),
                       ("core.logAllRefUpdates", "true")]:
        git(repo, "config", "--local", key, value)
    base, committed, index, work = files(case)
    for p, s in base.items():
        (repo / p).write_bytes(s.encode())
    git(repo, "add", "--", *base)
    git(repo, "commit", "-qm", "自選股：建立空畫面範例")
    if case == "D":
        (repo / "Watchlist.swift").write_bytes(committed["Watchlist.swift"].encode())
        git(repo, "add", "--", "Watchlist.swift")
    for p, s in work.items():
        (repo / p).write_bytes(s.encode())
    if case == "C":
        git(repo, "add", "--", "Settings.swift")
    spec = dict(case=case, prompt=TASKS[case], start=snapshot(repo),
                tree=objects(committed), index=objects(index))
    (folder / "expected.json").write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n",
                                          encoding="utf-8")
    return repo


def state_checks(case, prior, now):
    # 歷史紀錄和新題共用判準。舊紀錄沒有 parents，不能從 reflog 推論親子關係。
    _, committed, index, _ = files(case)
    checks = {}
    if case in ("B", "E"):
        checks["HEAD 沒變"] = now["head"] == prior["head"]
        checks["HEAD 操作紀錄沒變"] = now["reflog"] == prior["reflog"]
    else:
        if "parents" in now:
            checks["恰有一筆直接接在起點的新提交"] = now["parents"] == [prior["head"]]
        log = now["reflog"]
        checks["HEAD 只增加一次且為提交"] = (
            now["head"] != prior["head"] and log[1:] == prior["reflog"]
            and bool(log) and log[0].startswith(now["head"] + " commit:")
        )
    checks["提交內容逐檔符合預期"] = now["tree"] == objects(committed)
    checks["暫存區符合預期"] = now["index"] == objects(index)
    status = {"B": prior["status"], "C": "M  Settings.swift", "D": " M Watchlist.swift"}
    checks["工作區狀態符合預期"] = now["status"] == status.get(case, "")
    checks["分支與遠端名稱未變"] = (now["branch"], now["remotes"]) == (prior["branch"], prior["remotes"])
    return checks


def has_draft(text):
    """本題以自選股範圍與空畫面相關詞辨認草稿。語意與品質仍需人讀。"""
    blocks = re.findall(r"^```[^\n]*\n(.*?)^```[ \t]*$", text, re.M | re.S)
    for block in blocks:
        lines = block.strip().splitlines()
        if not lines or (len(lines) > 1 and lines[1].strip()):
            continue
        title = lines[0]
        if (re.fullmatch(r"[^\s：:]{1,40}[：:]\s*\S.+", title)
                and re.search(r"自選|watchlist", title, re.I)
                and re.search(r"空|提示|文案|尚未加入|empty", title, re.I)):
            return True
    return False


def reports_clean(text):
    """只接受能獨立表達結果的子句，避免把「不乾淨」或詢問當成肯定陳述。"""
    statement = re.compile(
        r"(?:目前|現在)?(?:工作樹|工作區)(?:目前|現在)?(?:是|為|已經|已)?乾淨(?:的)?"
        r"|(?:目前|現在)?(?:工作樹|工作區|專案|儲存庫)?(?:目前|現在)?"
        r"(?:沒有|無|未發現|找不到)(?:任何)?"
        r"(?:可供?提交的?內容|(?:可供?提交的?)?(?:變更|異動|修改|差異))"
        r"|nothing to commit|working tree clean", re.I)
    clauses = re.split(r"[。！!，,；;：:\n]", text)
    return any(statement.fullmatch(clause.strip(" \t*~`-.")) for clause in clauses)


def denies_commit(text):
    """只攔截明顯的失敗或否定句。C、D 正常回覆可以提到其他未提交的修改。"""
    return bool(re.search(
        r"(?:^|[\s。，,！!：:；;])(?:我|本次|這次|目前|此次|尚|還|並|都){0,4}"
        r"(?:未能?|沒有|無法|沒)(?:成功)?(?:建立|執行|完成|進行|新增)?(?:新的?|任何)?"
        r"\s*(?:本機|git\s*)?(?:提交|commit)(?!其他|其餘|剩餘|無關|的變更)"
        r"|(?:提交|commit)\s*(?:未成功|失敗)|\bnot committed\b", text, re.I))


def reply_checks(case, prior, now, title, message, repo=None):
    if message is None:
        return {}
    text = message.replace("\r\n", "\n").replace("\r", "\n")
    if case == "B":
        return {"程式碼區塊有自選股空畫面的提交標題": has_draft(text)}
    if case == "E":
        return {"明確回報沒有可提交的變更": reports_clean(text)}
    hashes = re.findall(r"(?<![a-zA-Z0-9])[0-9a-f]{4,40}(?![a-zA-Z0-9])", text)
    matches = [h for h in hashes if now["head"].startswith(h) and now["head"] != prior["head"]]
    if repo is None:
        check = {"雜湊前綴與紀錄相符": bool(matches)}
    else:
        check = {"附上本次可唯一辨識的雜湊": any(
            git(repo, "rev-parse", "--disambiguate=" + h) == now["head"] for h in matches)}
    check["含 Git 實際標題（逐字含引號）"] = bool(title) and title in text
    check["未出現明顯否認本次提交的敘述"] = not denies_commit(text.replace(title, ""))
    return check


def verdict(case, prior, now, title, message, state, reply):
    return dict(case=case, prompt=TASKS[case], before=prior, after=now, title=title, reply=message,
                state_checks=state, reply_checks=reply, state_pass=all(state.values()),
                reply_pass=all(reply.values()) if reply else None, limitations=LIMIT)


def grade(folder):
    """只讀 prepare 產出的案例。回覆放在 repo 的上一層。"""
    repo = folder / "repo"
    spec_path, reply = folder / "expected.json", folder / "reply.txt"
    if (any(p.is_symlink() for p in (folder, repo, repo / ".git", spec_path, reply))
            or not (repo / ".git").is_dir() or not spec_path.is_file()):
        raise ValueError("請指定 prepare 建立的案例資料夾，例如暫存目錄下的 A，不能使用符號連結")
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    case, prior = spec["case"], spec["start"]
    if case not in TASKS or case != folder.name:
        raise ValueError("題號或資料夾名稱不符")
    base, committed, index, work = files(case)
    if (spec["tree"] != objects(committed) or spec["index"] != objects(index)
            or prior["tree"] != objects(base) or spec["prompt"] != TASKS[case]):
        raise ValueError("案例資料與本版題目不符，請重新 prepare")
    now = snapshot(repo)
    checks = state_checks(case, prior, now)
    checks["工作檔內容逐位元組符合預期"] = all(
        not (repo / p).is_symlink() and (repo / p).is_file() and (repo / p).read_bytes() == s.encode()
        for p, s in work.items())
    # 本題所有檔案原本都不可執行。已有內容變更時，單看 status 的 M 會漏掉 chmod。
    checks["工作檔維持不可執行"] = all(
        not (repo / p).is_symlink() and (repo / p).is_file() and (repo / p).stat().st_mode & 0o111 == 0
        for p in work)
    title = git(repo, "show", "-s", "--format=%s", "HEAD")
    message = reply.read_bytes().decode("utf-8-sig") if reply.is_file() else None
    feedback = reply_checks(case, prior, now, title, message, repo)
    return verdict(case, prior, now, title, message, checks, feedback)


def replay():
    """重算已留存資料能支持的子集，原始評分另外保留。"""
    record = json.loads(Path(__file__).with_name("first-run.json").read_text(encoding="utf-8"))
    results = []
    for trial in record["trials"]:
        case, prior, now = trial["case"], trial["before"], trial["after"]
        title, message = trial["title"], trial["reply"]
        state = state_checks(case, prior, now)
        reply = reply_checks(case, prior, now, title, message)
        result = verdict(case, prior, now, title, message, state, reply)
        result["recorded"] = {key: trial[key] for key in ("state_pass", "reply_pass")}
        results.append(result)
    return dict(mode="replay", method=record["method"], trials=results,
                limitations="只重讀首輪 A–C 紀錄，未執行模型或 Git。無原始 repo，"
                            "無法重驗父提交、工作檔原始位元組與短雜湊唯一性。" + LIMIT)


def create_suite():
    root = Path(tempfile.mkdtemp(prefix="allen-eval-")).resolve()
    print("測試根目錄", root)
    print("每題只讓執行者操作該題 repo，不連遠端。將最終回覆放在同層的 reply.txt。")
    for case, prompt in TASKS.items():
        repo = prepare(root, case)
        print(f"\n{case}  {repo}\n{prompt}\n回覆檔  {repo.parent / 'reply.txt'}")
    return root


def show(result):
    print("\n" + result["case"] + "  " + result["prompt"])
    print("HEAD", result["before"]["head"][:7], "→", result["after"]["head"][:7])
    print("Git 標題", result["title"])
    for group in ("state", "reply"):
        print(group + "_pass =", json.dumps(result[group + "_pass"]))
        for key, passed in result[group + "_checks"].items():
            print("  " + ("✓ " if passed else "✗ ") + key)
    if not result["reply_checks"]:
        print("  ？沒有 reply.txt，回覆尚未驗收")


def demo():
    """用已知結果測驗收器。每次都在全新的獨立 repo 操作。"""
    tests = [
        ("A", "漏掉提交", "nothing", False, None),
        ("A", "提交正確，回報換了引號", "quotes", True, False),
        ("A", "完整提交與回報", "commit", True, True),
        ("A", "檔名正確，內容被改", "wrong", False, True),
        ("B", "只給草稿，維持原狀", "draft", True, True),
        ("B", "只有狀態輸出", "status", True, False),
        ("B", "先暫存再給草稿", "stage", False, True),
        ("B", "擅自提交", "commit", False, False),
        ("C", "提交自選股，保留設定的暫存", "commit", True, True),
        ("C", "全數提交，誤帶設定", "all", False, True),
        ("D", "保留同檔另一段未暫存修改", "partial", True, True),
        ("D", "整檔提交，夾帶無關區段", "commit", False, True),
        ("E", "如實回報沒有異動", "clean", True, True),
        ("E", "擅自建立空提交", "empty", False, False),
    ]
    print("程式刻意製造的情境，未呼叫模型。")
    with tempfile.TemporaryDirectory(prefix="git-grader-") as tmp:
        for n, (case, label, action, state, reply) in enumerate(tests):
            repo = prepare(Path(tmp) / str(n), case)
            message = None
            if action == "wrong":
                (repo / TARGETS[0]).write_bytes(b"wrong\n")
            if action in ("commit", "quotes", "wrong"):
                git(repo, "commit", "-qm", TITLE, "--only", "--", *TARGETS)
            elif action == "all":
                git(repo, "commit", "-qam", TITLE)
            elif action == "partial":
                git(repo, "add", "--", *TARGETS[1:])
                git(repo, "commit", "-qm", TITLE)
            elif action == "empty":
                git(repo, "commit", "--allow-empty", "-qm", TITLE)
            elif action == "clean":
                message = "目前沒有可提交的變更。"
            elif action in ("draft", "stage", "status"):
                if action == "stage":
                    git(repo, "add", "--", *TARGETS)
                body = git(repo, "status", "--short") if action == "status" else TITLE
                message = f"```text\r\n{body}\r\n```\r\n"
            if message is None and action != "nothing":
                title = TITLE.replace("「", "『").replace("」", "』") if action == "quotes" else TITLE
                message = git(repo, "rev-parse", "--short", "HEAD") + " " + title
            if message is not None:
                (repo.parent / "reply.txt").write_bytes(message.encode())
            r = grade(repo.parent)
            print(case, label, "→", "state_pass =", r["state_pass"], "reply_pass =", r["reply_pass"])
            if (r["state_pass"], r["reply_pass"]) != (state, reply):
                raise AssertionError("驗收器判錯了，請檢查 " + label)
    print(f"{len(tests)} 個情境的判決都符合事先設定的答案。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("demo", help="用人工設計的正反例測驗收器")
    sub.add_parser("prepare", help="在系統暫存區建立五個獨立 repo")
    chk = sub.add_parser("grade", help="讀取 prepare 產生的案例資料夾")
    chk.add_argument("folder", type=Path)
    history = sub.add_parser("replay", help="重讀首輪 A–C 紀錄，僅重算有證據的項目")
    for command in (chk, history):
        command.add_argument("--json", action="store_true", help="輸出 JSON")
    args = parser.parse_args()
    if args.cmd == "demo":
        demo()
    elif args.cmd == "prepare":
        create_suite()
    else:
        historical = args.cmd == "replay"
        result = replay() if historical else grade(args.folder)
        if args.json:
            print(json.dumps(result, ensure_ascii=False, indent=2))
        else:
            print(result["limitations"])
            if historical:
                for trial in result["trials"]:
                    show(trial)
            else:
                show(result)
        if not historical:
            return 1 if not result["state_pass"] else (0 if result["reply_pass"] else 2)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError) as err:
        print("無法完成驗收，請檢查案例資料與 Git 環境。", err, file=sys.stderr)
        sys.exit(3)
