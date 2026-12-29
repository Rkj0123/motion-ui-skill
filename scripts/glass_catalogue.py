"""Glass install closures and source-registration integrity for the authoring CLI."""
from __future__ import annotations

import json
import re
import shutil
import subprocess
from collections import deque
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODULE_EXTS = (".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts", ".cts", ".d.ts", ".json", ".css")
SCRIPT_EXTS = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts", ".cts"}
ROOTS = ("components", "lib", "registry", "icons", "src/previews")
NATIVE_CONVERSIONS = {"glass-tilt-card": "tilt-card", "glass-animated-badge": "animated-badge"}
ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


@lru_cache(None)
def _syntax_graph():
    # Installed skills have no node_modules. Developers use the TS AST; source-only
    # consumers retain the dependency-free checker used by the release installer.
    node = shutil.which("node")
    if not node or not (ROOT / "node_modules/typescript").is_dir():
        return None
    inputs = [p for p in ROOTS if (ROOT / p).is_dir()]
    proc = subprocess.run([node, str(ROOT / "scripts/glass-module-graph.mjs"), *inputs],
                          cwd=ROOT, check=True, capture_output=True, text=True)
    return json.loads(proc.stdout)


@lru_cache(None)
def _imports(rel: str):
    graph = _syntax_graph()
    if graph is not None and rel in graph:
        return graph[rel]
    p = ROOT / rel
    if p.suffix not in SCRIPT_EXTS | {".css", ".scss"}:
        return []
    text = p.read_text(encoding="utf-8")
    if p.suffix in {".css", ".scss"}:
        text = re.sub(r"/\*[\s\S]*?\*/", "", text)
        return re.findall(r"""@import\s+(?:url\(\s*)?['"]([^'"]+)['"]""", text) + re.findall(
            r"""url\(\s*["']?((?:\./|\.\./|@/)[^\s'")]+)""", text)
    stmts = re.compile(r"""(?:^|\n)\s*(?:import|export)\s+(?:type\s+)?(?:[\w*{}\s,]+\s+from\s+)?['"]([^'"]+)['"]""")
    calls = re.compile(r"""\b(?:import|require)\(\s*['"]([^'"]+)['"]\s*\)""")
    url = re.compile(r"""\bnew\s+URL\(\s*['"]([^'"]+)['"]\s*,\s*import\.meta\.url""")
    return stmts.findall(text) + calls.findall(text) + url.findall(text)


def resolve_file(base_file: Path, specifier: str) -> Path:
    spec = re.split(r"[?#]", specifier, maxsplit=1)[0]
    raw = (base_file.parent / spec).resolve()
    root = ROOT.resolve()
    raw.relative_to(root)  # Refuse imports that escape the distributed package.
    choices = [raw, *(Path(f"{raw}{s}") for s in MODULE_EXTS),
               *((raw / ("index" + s)) for s in MODULE_EXTS)]
    if raw.suffix in {".js", ".mjs", ".cjs"}:
        choices += [raw.with_suffix(s) for s in (".ts", ".tsx", ".mts", ".cts")]
    for p in choices:
        if p.is_file():
            return p.resolve().relative_to(root)
    raise FileNotFoundError(f"Unresolved project import {specifier!r} in {base_file.relative_to(root)}")


@lru_cache(None)
def closure(entry_rel: str):
    files = dict.fromkeys([entry_rel])
    queue = deque([entry_rel])
    packages = set()
    while queue:
        rel = queue.popleft()
        for spec in _imports(rel):
            if spec.startswith((".", "@/")):
                target = (resolve_file(ROOT / "catalog.json", spec[2:]) if spec.startswith("@/")
                          else resolve_file(ROOT / rel, spec)).as_posix()
                if target not in files:
                    files[target] = None
                    queue.append(target)
            elif not spec.startswith(("#", "/", "http:", "https:", "data:", "node:", "blob:")):
                packages.add("/".join(spec.split("/")[:2]) if spec.startswith("@") else spec.split("/")[0])
    if "@ui-sdk/react" in packages:
        packages.add("@ui-sdk/core")
    if not packages:
        packages.add("react")
    return list(files)[1:], sorted(packages)


def composition_specs(existing, originals, native_specs):
    legacy = json.loads((ROOT / "data/liquid-glass-adaptations.json").read_text(encoding="utf-8"))
    reserved = {spec["slug"] for spec in native_specs}
    seen_slugs = reserved | set(originals)
    seen_sources = set(NATIVE_CONVERSIONS.values())
    seen_exports = set()
    out = []

    def add(source, recipe, lane=None):
        if source not in originals or source not in existing:
            raise ValueError(f"Unknown Liquid Glass source: {source}")
        if lane is not None and lane != originals[source]:
            raise ValueError(f"{source!r} belongs to {originals[source]!r}, not {lane!r}")
        slug = recipe.get("slug", "glass-" + source)
        if not ID_RE.fullmatch(slug) or not slug.startswith("glass-") or slug in seen_slugs or source in seen_sources:
            raise ValueError(f"Duplicate/invalid Liquid Glass mapping: {source!r} -> {slug!r}")
        if lane is not None:
            exp = recipe.get("export", "")
            if not re.fullmatch(r"Glass[A-Z0-9]\w*", exp) or exp in seen_exports:
                raise ValueError(f"Missing, invalid or duplicate public export {exp!r} for {slug}")
            if recipe.get("reference") not in reserved or not str(recipe.get("response", "")).strip():
                raise ValueError(f"Missing named material reference or interaction response for {slug}")
            seen_exports.add(exp)
        for field in ("description", "verb"):
            if not recipe.get(field): raise ValueError(f"Missing {field} for {slug}")
        spec = {**recipe, "slug": slug, "source_slug": source,
                "entry": f"components/liquid-glass/{slug}.tsx", "name": recipe.get("name", f"Glass {existing[source]['name']}")}
        out.append(spec)
        seen_slugs.add(slug)
        seen_sources.add(source)

    for source, recipe in legacy.items():
        add(source, recipe)
    for path in sorted((ROOT / "data/liquid-glass-lanes").glob("*.json")):
        for source, recipe in json.loads(path.read_text(encoding="utf-8")).items():
            add(source, recipe, lane=path.stem)
    return out


def generated_barrel(specs):
    lines = ["// Generated by scripts/recategorize.py; import an individual leaf for installation."]
    for spec in sorted((s for s in specs if "export" in s), key=lambda s: s["slug"]):
        name = spec["export"]
        text = (ROOT / spec["entry"]).read_text(encoding="utf-8")
        prop = spec.get("props_export", name + "Props")
        names = list(spec.get("additional_exports", []))
        if any(not re.fullmatch(r"(?:type )?Glass[A-Za-z0-9_]+", n) for n in names):
            raise ValueError(f"Invalid explicit named export on {spec['slug']}")
        if re.search(r"\b(?:type|interface)\s+" + re.escape(prop) + r"\b", text):
            names.insert(0, "type " + prop)
        lines.append(f'export {{ {", ".join([name, *dict.fromkeys(names)])} }} from "./{spec["slug"]}";')
    return "\n".join(lines) + "\n"
