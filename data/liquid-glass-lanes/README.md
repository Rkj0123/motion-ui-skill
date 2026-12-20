# Source adaptations

Each JSON file is named for an original, non-glass catalogue category. Its object keys are the original source slugs (one conversion per original). Never reuse the slug of an existing glass primitive when a source differs in API or behavior. Register each entry only when its leaf, preview and guide exist.

```json
{
  "bookmark-save-button": {
    "slug": "glass-bookmark-save-button",
    "export": "GlassBookmarkSaveButton",
    "verb": "Mark",
    "description": "An amber-tinted lens marks the saved article and clears on a second press.",
    "reference": "glass-button",
    "response": "Saving warms the refractive bevel to amber and fills the bookmark; unsaving clears both without changing width."
  }
}
```

The named component export must exist in `components/liquid-glass/<slug>.tsx`. Its matching props type is re-exported when declared; use `props_export` or `additional_exports` for other public types and compound parts. Keep the original source's meaningful exports and slots available to consumers. Put the maintained demo in `components/previews/liquid-glass` and the guide in `references/liquid-glass`, using the same slug. The original 32 background conversions remain in `data/liquid-glass-adaptations.json`; do not register them twice.

```sh
python3 scripts/recategorize.py --write
python3 scripts/build_docs.py
python3 scripts/recategorize.py --check
python3 scripts/verify_skill.py
python3 scripts/glass_coverage.py
```

The last command measures registration, not verified design quality. Add `--json` for all mappings or `--require-complete` to fail on missing originals. Keep runtime tests and optical reviews alongside the source fixture for each lane. See [authoring guidance](../../skills/liquid-glass-author/SKILL.md) and the [preview contract](../../references/component-preview-contract.md).
