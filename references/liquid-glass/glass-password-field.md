---
title: "Glass Password field"
verb: "Unveil"
description: "A glass privacy key distinguishes the revealed and concealed states of the password field."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-password-field.md"
license: "MIT"
---

# Glass Password field

A glass privacy key distinguishes the revealed and concealed states of the password field. Toggling changes the finish and the actual input type; the key receives only a boolean, not the password.

Install with `npx motion-ui-skill add glass-password-field` and import `GlassPasswordField` from `@/components/liquid-glass/glass-password-field`. The [source API](../../references/motion/password-field.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
