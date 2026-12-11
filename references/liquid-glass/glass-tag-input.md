---
title: "Glass Tag input"
verb: "Pick"
description: "An active tag gets a glass face while its remove button and editable text remain separate."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-tag-input.md"
license: "MIT"
---

# Glass Tag input

An active tag gets a glass face while its remove button and editable text remain separate. Keyboard selection or pointing at a token highlights that tag; adding and removing follow the source’s own chip logic.

Install with `npx motion-ui-skill add glass-tag-input` and import `GlassTagInput` from `@/components/liquid-glass/glass-tag-input`. The [source API](../../references/motion/tag-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
