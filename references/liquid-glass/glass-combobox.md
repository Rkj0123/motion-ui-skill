---
title: "Glass Combobox"
verb: "Open"
description: "The source combobox pairs a glass disclosure key with a refracting list panel."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-combobox.md"
license: "MIT"
---

# Glass Combobox

The source combobox pairs a glass disclosure key with a refracting list panel. Opening the list lights its disclosure and reveals a beveled surface under the options; selection and keyboard focus remain with the source.

Install with `npx motion-ui-skill add glass-combobox` and import `GlassCombobox` from `@/components/liquid-glass/glass-combobox`. Compose it with `GlassComboboxTrigger` for the glass part. The [source API](../../references/motion/combobox.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
