---
title: "Glass Color Picker"
verb: "Sample"
description: "The trigger holds the selected pigment in a polished glass sample."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-color-picker.md"
license: "MIT"
---

# Glass Color Picker

The trigger holds the selected pigment in a polished glass sample. Choosing a preset or entering a hex color recolors the sample itself; the swatch and text controls remain independent.

Install with `npx motion-ui-skill add glass-color-picker` and import `GlassColorPicker` from `@/components/liquid-glass/glass-color-picker`. The [source API](../../references/motion/color-picker.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
