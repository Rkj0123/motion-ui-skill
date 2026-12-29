---
title: "Glass Wheel Picker"
verb: "Roll"
description: "A beveled index runs across the selected band of the rotating wheel."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-wheel-picker.md"
license: "MIT"
---

# Glass Wheel Picker

A beveled index runs across the selected band of the rotating wheel. Each new selected row pulses the index; both the 3-D drum and reduced-motion snap list use the same slot.

Install with `npx motion-ui-skill add glass-wheel-picker` and import `GlassWheelPicker` from `@/components/liquid-glass/glass-wheel-picker`. The [source API](../../references/motion/wheel-picker.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
