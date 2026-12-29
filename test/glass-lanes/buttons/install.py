"""Install each buttons-lane leaf in isolation and verify its local import closure."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import re
import subprocess
import sys

root = Path(__file__).resolve().parents[3]
catalog = json.loads((root / "catalog.json").read_text())["components"]
rows = json.loads((root / "data/liquid-glass-lanes/buttons.json").read_text())
pattern = re.compile(r"""(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["']([^"'\n]+)["']""")
issues = []
for source, row in rows.items():
    slug = row["slug"]
    entry = catalog.get(slug)
    if not entry:
        issues.append(f"{slug}: not yet in generated catalogue")
        continue
    with TemporaryDirectory(prefix="glass-button-install-") as directory:
        dest = Path(directory)
        command = [sys.executable, "scripts/install-component.py", slug, "--dest", directory, "--with-previews"]
        completed = subprocess.run(command, cwd=root, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        assert completed.returncode == 0, completed.stdout
        files = [p for p in dest.rglob("*") if p.is_file()]
        expected = set(entry["component_files"] + entry["util_files"] + entry["preview_files"])
        missing = [p for p in expected if not (dest / p).is_file()]
        if missing:
            issues.append(f"{slug}: missing declared files {missing}")
        for f in files:
            if f.suffix not in (".ts", ".tsx", ".js", ".mjs", ".jsx"):
                continue
            for req in pattern.findall(f.read_text()):
                if req.startswith("@/"):
                    base = dest / req[2:]
                elif req.startswith("."):
                    base = f.parent / req
                else:
                    continue
                candidates = [base, *(Path(str(base) + ext) for ext in (".ts", ".tsx", ".js", ".json", ".css")),
                              *(base / name for name in ("index.ts", "index.tsx", "index.js"))]
                if not any(p.is_file() for p in candidates):
                    issues.append(f"{slug}: {f.relative_to(dest)} -> {req}")
if issues:
    raise AssertionError("\n".join(issues))
print(f"PASS: {len(rows)} separately installed Buttons & Actions leaves and previews; all local imports resolve from the empty consumer.")
