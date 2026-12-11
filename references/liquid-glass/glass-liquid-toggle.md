---
title: "Glass Liquid Toggle"
verb: "Flow"
description: "The original SVG blob now moves across a recessed glass track."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-liquid-toggle.md"
license: "MIT"
---

# Glass Liquid Toggle

The original SVG blob now moves across a recessed glass track. Selecting On or Off changes the track’s optical finish while the fluid path and accessible switch retain their existing behavior.

Install with `npx motion-ui-skill add glass-liquid-toggle` and import `GlassLiquidToggle` from `@/components/liquid-glass/glass-liquid-toggle`. The [source API](../../references/craft/liquid-toggle.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
