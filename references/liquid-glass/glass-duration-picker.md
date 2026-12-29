---
title: "Glass Duration Picker"
verb: "Set"
description: "The segmented duration editor has a glass edit/commit key set beside its native number segments."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-duration-picker.md"
license: "MIT"
---

# Glass Duration Picker

The segmented duration editor has a glass edit/commit key set beside its native number segments. Entering edit mode brightens the key; confirming uses the original hour/minute fields and commit handler.

Install with `npx motion-ui-skill add glass-duration-picker` and import `GlassDurationPicker` from `@/components/liquid-glass/glass-duration-picker`. The [source API](../../references/craft/duration-picker.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
