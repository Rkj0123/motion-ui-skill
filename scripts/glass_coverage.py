#!/usr/bin/env python3
"""Inventory source-linked Liquid Glass entries. Registration is not visual acceptance."""
import argparse
import json
from pathlib import Path

from recategorize import EXPLICIT_CATEGORY_MAP, LIQUID_GLASS_SPECS, adaptation_specs

ROOT = Path(__file__).resolve().parent.parent


def ledger(catalog):
    entries = catalog["components"]
    mapping = {}
    owned = set()
    for slug, entry in entries.items():
        source = entry.get("source_slug")
        if not source:
            continue
        if entry["category"] != "liquid-glass" or source not in EXPLICIT_CATEGORY_MAP:
            raise ValueError(f"Invalid source claim: {slug}: {source}")
        if source in mapping or slug in owned:
            raise ValueError(f"Duplicate source claim: {slug}: {source}")
        mapping[source] = slug
        owned.add(slug)
    expected_sources = {s for s,v in entries.items() if v["category"] != "liquid-glass"}
    if expected_sources != set(EXPLICIT_CATEGORY_MAP):
        raise ValueError("Original source set drifted from EXPLICIT_CATEGORY_MAP")
    expected_glass = {s["slug"] for s in [*LIQUID_GLASS_SPECS, *adaptation_specs(entries)]}
    if {s for s,v in entries.items() if v["category"] == "liquid-glass"} != expected_glass:
        raise ValueError("The generated catalogue and registered glass entries differ; regenerate before measuring.")
    return [{"source":s,"category":EXPLICIT_CATEGORY_MAP[s],"glass":mapping.get(s)} for s in sorted(expected_sources)]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--require-complete", action="store_true", help="Fail when even one original lacks a registered variant.")
    args = parser.parse_args()
    rows = ledger(json.loads((ROOT/"catalog.json").read_text(encoding="utf-8")))
    if args.json:
        print(json.dumps(rows, indent=2))
    else:
        for cat in sorted({r["category"] for r in rows}):
            subset = [r for r in rows if r["category"] == cat]
            print(f"{cat:13s} {sum(bool(r['glass']) for r in subset):3}/{len(subset):3}")
        print(f"{sum(bool(r['glass']) for r in rows)}/{len(rows)} original entries linked; installation, behavior and optical QA are separate.")
    if args.require_complete and any(r["glass"] is None for r in rows):
        raise SystemExit(1)
