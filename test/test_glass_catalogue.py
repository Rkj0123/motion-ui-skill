"""Fast integrity tests for current source-to-glass registrations."""
import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from glass_catalogue import NATIVE_CONVERSIONS, closure, resolve_file
from glass_coverage import ledger
from recategorize import LIQUID_GLASS_SPECS

def load_installer():
    spec = importlib.util.spec_from_file_location("motion_installer", ROOT / "scripts/install-component.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

class GlassCatalogueTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))

    def test_one_to_one_source_identity(self):
        rows = ledger(self.catalog)
        self.assertEqual(len(rows), len({r["source"] for r in rows}))
        lookup = {r["source"]:r["glass"] for r in rows}
        self.assertEqual({s:lookup[s] for s in NATIVE_CONVERSIONS.values()}, {s:g for g,s in NATIVE_CONVERSIONS.items()})
        self.assertIn("credit-card-glass", lookup)  # already-glassy originals are still original entries

    def test_every_original_has_an_independent_catalogue_entry(self):
        rows = ledger(self.catalog)
        self.assertEqual([row["source"] for row in rows if row["glass"] is None], [])
        entries = self.catalog["components"]
        labels = [entry["name"] for entry in entries.values()]
        self.assertEqual(len(labels), len(set(labels)))

        native_paths = set()
        for spec in LIQUID_GLASS_SPECS:
            entry = entries[spec["slug"]]
            native_paths.update(entry["component_files"] + entry["util_files"])
        for row in rows:
            if row["glass"] in NATIVE_CONVERSIONS:
                continue
            self.assertTrue(native_paths.isdisjoint(entries[row["glass"]]["component_files"]), row["glass"])

    def test_directory_and_jsx_resolution(self):
        self.assertEqual(resolve_file(ROOT / "catalog.json","components/motion/button").as_posix(), "components/motion/button/index.tsx")
        self.assertEqual(resolve_file(ROOT / "catalog.json","lib/effects/shared/webgl-surface").suffix, ".jsx")
        for source in ["button","checkbox","art-gallery"]:
            entry = self.catalog["components"][source]["component_files"][0]
            helpers, deps = closure(entry)
            self.assertTrue(deps)
            self.assertTrue(all((ROOT / k).is_file() for k in helpers))

    def test_glass_sources_and_preview_deps_are_local_or_declared(self):
        for v in self.catalog["components"].values():
            if not v.get("source_slug"): continue
            with self.subTest(v["slug"]):
                component = v["component_files"][0]
                files, packages = closure(component)
                self.assertEqual(set(files),set(v["util_files"]))
                self.assertEqual(set(packages),set(v["dependencies"]))
                pfiles, ppackages = closure(v["preview_files"][0])
                self.assertEqual(set(pfiles)-set(files)-{component},set(v.get("preview_util_files",[])))
                self.assertEqual(set(ppackages)-set(packages),set(v.get("preview_dependencies",[])))

    def test_real_consumer_install_is_self_contained(self):
        import contextlib, io
        inst=load_installer()
        cases=["glass-tilt-card","glass-animated-badge","glass-dot-grid-pattern"]
        for k in cases:
            with self.subTest(k), tempfile.TemporaryDirectory() as directory, contextlib.redirect_stdout(io.StringIO()):
                v=self.catalog["components"][k]
                inst.install_component(self.catalog,k,directory,include_previews=True)
                need={*v["component_files"],*v["util_files"],*v["preview_files"],*v.get("preview_util_files",[])}
                actual={p.relative_to(directory).as_posix() for p in Path(directory).rglob("*") if p.is_file()}
                self.assertEqual(actual,need)

if __name__ == "__main__":
    unittest.main()
