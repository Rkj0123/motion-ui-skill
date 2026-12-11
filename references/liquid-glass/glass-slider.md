---
title: "Glass Slider"
verb: "Track"
description: "The slider’s selected span forms a glass reservoir between its original thumb positions."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-slider.md"
license: "MIT"
---

# Glass Slider

The slider’s selected span forms a glass reservoir between its original thumb positions. Dragging or using the keyboard changes the actual clipped fill, including two-thumb ranges, while its responsive readouts remain native.

Install with `npx motion-ui-skill add glass-slider` and import `GlassSlider` from `@/components/liquid-glass/glass-slider`. The [source API](../../references/motion/slider.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
