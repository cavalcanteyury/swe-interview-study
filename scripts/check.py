#!/usr/bin/env python3
"""Check the repository structure.

* Every internal (relative) link in a .md file points to a file that exists.
* Every technical topic has the required sections, in order, and a lesson request.

Usage: python3 scripts/check.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"\]\(([^)\s]+)\)")
TECHNICAL_SECTIONS = [
    "## By the end, you can",
    "## Before you start",
    "## What to master",
    "## Practice questions",
    "## Learn it with an interactive lesson",
]
GENERAL_SECTIONS = ["## By the end, you can", "## Before you start"]
TECHNICAL_GROUPS = {"system-design", "fundamentals", "ai-assisted"}


def markdown_files():
    for path in sorted(ROOT.rglob("*.md")):
        parts = path.relative_to(ROOT).parts
        if ".claude" in parts:
            continue  # the skill is a third-party copy and is not checked here
        if "node_modules" in parts:
            continue  # installed packages (npm install), not repository content
        yield path


def main() -> int:
    errors = []
    for path in markdown_files():
        text = path.read_text(encoding="utf-8")
        without_code = re.sub(r"```.*?```", "", text, flags=re.S)
        for target in LINK.findall(without_code):
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            file_part = target.split("#", 1)[0]
            if file_part and not (path.parent / file_part).resolve().exists():
                errors.append(f"{path.relative_to(ROOT)}: broken link -> {target}")

    for path in sorted((ROOT / "topics").glob("*/*.md")):
        text = path.read_text(encoding="utf-8")
        required = TECHNICAL_SECTIONS if path.parent.name in TECHNICAL_GROUPS else GENERAL_SECTIONS
        positions = []
        for section in required:
            index = text.find(section)
            if index < 0:
                errors.append(f"{path.relative_to(ROOT)}: missing section '{section}'")
            positions.append(index)
        present = [p for p in positions if p >= 0]
        if present != sorted(present):
            errors.append(f"{path.relative_to(ROOT)}: sections out of order")
        if path.parent.name in TECHNICAL_GROUPS and "/aula-interativa English." not in text:
            errors.append(f"{path.relative_to(ROOT)}: missing the interactive-lesson request")

    if errors:
        print("Problems found:")
        for error in errors:
            print("  -", error)
        return 1
    print("OK: links and topic structure checked.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
