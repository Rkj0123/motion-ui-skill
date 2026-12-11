#!/usr/bin/env python3
"""Fast, dependency-free integrity gate for the Motion UI skill package."""

import json
import re
import sys
from pathlib import Path

from recategorize import EXPLICIT_CATEGORY_MAP, LIQUID_GLASS_SPECS, adaptation_specs


ROOT = Path(__file__).resolve().parent.parent
FORBIDDEN = ("b" + "eui", "starc" + "007/ui-components")


def require(condition, detail):
    if not condition:
        raise RuntimeError(f"Integrity check failed: {detail}")


def main() -> int:
    catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    categories = catalog.get("categories", [])
    components = catalog.get("components", {})

    category_slugs = [cat["slug"] for cat in categories]
    require(len(category_slugs) == 12, f"expected 12 categories, got {len(category_slugs)}")
    require(len(set(category_slugs)) == 12, "duplicate category slugs")
    expected_glass = {spec["slug"] for spec in LIQUID_GLASS_SPECS + adaptation_specs(components)}
    require(set(components) == set(EXPLICIT_CATEGORY_MAP) | expected_glass, "catalogue does not match component specifications")

    orphan_categories = sorted(
        {item.get("category") for item in components.values()} - set(category_slugs)
    )
    require(not orphan_categories, f"orphan categories: {orphan_categories}")

    actual_categories = {
        slug: sum(item.get("category") == slug for item in components.values())
        for slug in category_slugs
    }
    require({slug for slug, item in components.items() if item.get("category") == "liquid-glass"} == expected_glass, "liquid-glass membership")
    for slug, count in actual_categories.items():
        require(count > 0, f"empty category: {slug}")

    require((ROOT / "SKILL.md").is_file(), "SKILL.md")
    require((ROOT / "README.md").is_file(), "README.md")
    require((ROOT / "THIRD_PARTY_LICENSES.md").is_file(), "THIRD_PARTY_LICENSES.md")
    require((ROOT / "lib/styles.ts").is_file(), "lib/styles.ts")
    require((ROOT / "references/guides/style-presets.md").is_file(), "style guide")
    author_skill = ROOT / "skills/liquid-glass-author/SKILL.md"
    require(set((ROOT / "skills").rglob("SKILL.md")) == {author_skill}, "liquid-glass authoring entrypoint")
    require(not list((ROOT / ".agents").rglob("SKILL.md")), "nested skill entrypoint")

    listed = []
    for slug, item in components.items():
        listed.append(slug)
        for field in ("component_files", "util_files", "preview_files", "preview_util_files"):
            for relative in item.get(field, []):
                path = Path(relative)
                require(not path.is_absolute() and ".." not in path.parts, relative)
                require((ROOT / path).is_file(), relative)
        doc_path = Path(item["doc_path"])
        require(not doc_path.is_absolute() and ".." not in doc_path.parts, item["doc_path"])
        require((ROOT / doc_path).is_file(), item["doc_path"])

    text = "\n".join(
        path.read_text(encoding="utf-8", errors="ignore")
        for path in ROOT.rglob("*")
        if path.is_file()
        and not {".git", "node_modules", "__pycache__", "promo"}.intersection(path.parts)
        and path.suffix.lower() in {".md", ".json", ".ts", ".tsx", ".py", ".yaml", ".yml", ".html", ".js", ".css", ".txt"}
    ).lower()
    for name in ("README.md", "SKILL.md"):
        require(b"\r" not in (ROOT / name).read_bytes(), f"carriage return in {name}")
    for forbidden in FORBIDDEN:
        require(forbidden not in text, forbidden)

    content = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    rows = re.findall(
        r"^\| \*\*(.+?)\*\* \| `([^`]+)` \| .*? \| \[`[^`]+`\]\(([^)]+)\) \| \[Guide\]\(([^)]+)\) \|",
        content,
        re.M,
    )
    require(len(rows) == len(components), ("SKILL.md", len(rows)))
    require({slug for _, slug, _, _ in rows} == set(listed), "SKILL.md")
    for _, slug, primary, doc in rows:
        require((ROOT / primary).is_file(), primary)
        require((ROOT / doc).is_file(), doc)
        require(components[slug]["component_files"][0] == primary, (slug, primary))
        require(components[slug]["doc_path"] == doc, (slug, doc))

    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    require("https://blacknest.dev/motion/" in readme, "README live site")
    require("SKILL.md" in readme and "catalog.json" in readme, "README catalogue links")
    require(not re.search(r"\.(?:gif|mp4|webm|png)\b", readme, re.I), "README media embed")
    require(not re.search(r"<(?:img|video|source)\b", readme, re.I), "README media embed")
    motion_pin = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["devDependencies"]["motion"]
    require(motion_pin == "^13.1.0", motion_pin)
    require(f"motion@{motion_pin}" in readme, "README motion pin")
    require((ROOT / "agents/openai.yaml").is_file(), "agents/openai.yaml")
    require((ROOT / "references/codex-install.md").is_file(), "references/codex-install.md")
    require((ROOT / "prompts/install-motion-ui.md").is_file(), "prompts/install-motion-ui.md")
    require((ROOT / "scripts/test_release.py").is_file(), "scripts/test_release.py")
    require((ROOT / "evals/catalog_eval.py").is_file(), "evals/catalog_eval.py")
    summary = "/".join(f"{slug}:{actual_categories[slug]}" for slug in category_slugs)
    print(f"PASS: Motion UI skill integrity ({len(components)} components, {len(category_slugs)} categories: {summary})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
