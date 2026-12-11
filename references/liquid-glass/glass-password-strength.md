---
title: "Glass Password strength"
verb: "Gauge"
description: "A single glass cap tracks the leading filled segment of the original rules-based strength meter."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-password-strength.md"
license: "MIT"
---

# Glass Password strength

A single glass cap tracks the leading filled segment of the original rules-based strength meter. Typing moves the glass cap to the new strength level; only the numeric score reaches the glass.

Install with `npx motion-ui-skill add glass-password-strength` and import `GlassPasswordStrength` from `@/components/liquid-glass/glass-password-strength`. The [source API](../../references/motion/password-strength.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
