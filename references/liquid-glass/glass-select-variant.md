---
title: "Glass Select"
verb: "Open"
description: "The source select pairs a glass disclosure key with a refracting list panel."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-select-variant.md"
license: "MIT"
---

# Glass Select

The source select pairs a glass disclosure key with a refracting list panel. Opening the list lights its disclosure and reveals a beveled surface under the options; selection and keyboard focus remain with the source.

Install with `npx motion-ui-skill add glass-select-variant` and import `GlassSelectVariant` from `@/components/liquid-glass/glass-select-variant`. Compose it with `GlassSelectVariantTrigger` for the glass part. The [source API](../../references/motion/select.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
