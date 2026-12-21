"""在目前工作區讀取指定摘要，或在授權後新增一份私有摘要。"""

import argparse
import json
import os
from pathlib import Path
import re
import stat
import sys
import uuid


FOLDER = ".skill-coach"
LIMIT = 16384


def validate(raw):
    if len(raw) > LIMIT:
        raise ValueError("請縮短摘要。")
    data = json.loads(raw.decode("utf-8"))
    notes = ("已確認", "推測", "待確認")
    if not isinstance(data, dict) or set(data) != {"模式", "節奏", "目標", "下一題", *notes}:
        raise ValueError("只保留範本中的欄位。")
    if data["模式"] not in ("學習", "建立", "改良"):
        raise ValueError("只讀健檢或未知模式不能保存。")
    if data["節奏"] not in ("循序", "標準", "快速"):
        raise ValueError("請使用已知節奏。")
    for key in notes:
        if not isinstance(data[key], list):
            raise ValueError("三類筆記都應是清單。")
    for item in [data["目標"], data["下一題"], *(x for key in notes for x in data[key])]:
        if not isinstance(item, str) or not item.strip():
            raise ValueError("摘要內容應為非空白文字。")
    return json.dumps(data, ensure_ascii=False).encode("utf-8") + b"\n"


def private(fd, directory=False):
    info = os.fstat(fd)
    kind = stat.S_ISDIR if directory else stat.S_ISREG
    if (not kind(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077
            or (not directory and info.st_nlink != 1)):
        raise ValueError("需要本人擁有的私有目錄和檔案。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    save = commands.add_parser("save")
    save.add_argument("--consent", required=True, action="store_true",
                      help="使用者已同意保存本次去識別摘要")
    commands.add_parser("load").add_argument("name")
    args = parser.parse_args()
    if os.name != "posix":
        raise ValueError("此環境請使用對話摘要。")
    if args.action == "save":
        payload = validate(sys.stdin.buffer.read(LIMIT + 1))
        if len(payload) > LIMIT:
            raise ValueError("請縮短摘要。")
        name = uuid.uuid4().hex + ".json"
        Path(FOLDER).mkdir(mode=0o700, exist_ok=True)
    else:
        name = args.name
        if not re.fullmatch(r"[a-f0-9]{32}\.json", name):
            raise ValueError("只接受進度工具產生的檔名。")
    folder = os.open(FOLDER, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        private(folder, directory=True)
        if args.action == "save":
            flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW
            fd = os.open(name, flags, 0o600, dir_fd=folder)
            with os.fdopen(fd, "wb") as stream:
                stream.write(payload)
            print(Path(FOLDER) / name)
        else:
            fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=folder)
            with os.fdopen(fd, "rb") as stream:
                private(fd)
                sys.stdout.buffer.write(validate(stream.read(LIMIT + 1)))
    finally:
        os.close(folder)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RecursionError) as error:
        sys.exit("無法處理進度，請保留對話摘要。%s" % error)
