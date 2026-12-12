#!/usr/bin/env python3
"""Fail if any Markdown link points to a file or folder that does not exist.
Usage: python3 tools/check_links.py [root]   (skips node_modules, .git, archive/)"""
import os, re, sys
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
skip = {"node_modules", ".git", "archive", "packs"}
link = re.compile(r"\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
bad = 0
for d, dirs, files in os.walk(root):
    dirs[:] = [x for x in dirs if x not in skip]
    for f in files:
        if not f.endswith(".md"): continue
        p = os.path.join(d, f)
        in_code = False
        for n, line in enumerate(open(p, encoding="utf8"), 1):
            if line.lstrip().startswith("```"): in_code = not in_code
            if in_code: continue
            for m in link.finditer(re.sub(r"`[^`]*`", "", line)):
                t = m.group(1).split("#")[0]
                if not t or re.match(r"^[a-z][a-z0-9+.-]*:", t): continue
                if not os.path.exists(os.path.normpath(os.path.join(d, t))):
                    print(f"{os.path.relpath(p, root)}:{n}: missing {m.group(1)}"); bad += 1
print("broken links:", bad)
sys.exit(1 if bad else 0)
