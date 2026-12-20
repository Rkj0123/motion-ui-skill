---
title: "Glass Chip"
verb: "Pin"
description: "A small glass pin carries the chip icon and indicates selection."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-chip.md"
license: "MIT"
---

# Glass Chip

A small glass pin carries the chip icon and indicates selection. Selecting the chip changes the optical pin; dismissing still uses the original nested button and does not trigger selection.

Install with `npx motion-ui-skill add glass-chip` and import `GlassChip` from `@/components/liquid-glass/glass-chip`. The [source API](../../references/motion/chip.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
