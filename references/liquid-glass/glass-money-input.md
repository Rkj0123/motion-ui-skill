---
title: "Glass Money input"
verb: "Price"
description: "A glass amount bed holds the source currency formatter, with a matching beveled currency menu."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-money-input.md"
license: "MIT"
---

# Glass Money input

A glass amount bed holds the source currency formatter, with a matching beveled currency menu. Focus and validation change the bed’s finish, and opening the original currency switcher reveals its pane without sampling entered amounts.

Install with `npx motion-ui-skill add glass-money-input` and import `GlassMoneyInput` from `@/components/liquid-glass/glass-money-input`. The [source API](../../references/motion/money-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
