---
title: "Glass Multi Select"
verb: "Open"
description: "The source multi-select pairs a glass disclosure key with a refracting list panel."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-multi-select.md"
license: "MIT"
---

# Glass Multi Select

The source multi-select pairs a glass disclosure key with a refracting list panel. Opening the list lights its disclosure and reveals a beveled surface under the options; selection and keyboard focus remain with the source.

Install with `npx motion-ui-skill add glass-multi-select` and import `GlassMultiSelect` from `@/components/liquid-glass/glass-multi-select`. Compose it with `GlassMultiSelectTrigger` for the glass part. The [source API](../../references/motion/multi-select.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
