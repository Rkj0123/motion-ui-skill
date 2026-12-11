---
title: "Glass Radio Group"
verb: "Seat"
description: "A small glass bead seats in the selected radio ring."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-radio.md"
license: "MIT"
---

# Glass Radio Group

A small glass bead seats in the selected radio ring. Selecting an item moves the optical indicator without replacing any labelled radio.

Install with `npx motion-ui-skill add glass-radio` and import `GlassRadio` from `@/components/liquid-glass/glass-radio`. Compose it with `GlassRadioItem` for the glass part. The [source API](../../references/motion/radio.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
