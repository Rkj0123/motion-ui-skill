---
title: "Glass Torque Dial"
verb: "Turn"
description: "The dial’s rotating index is a narrow glass marker set into its real knob."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-torque-dial.md"
license: "MIT"
---

# Glass Torque Dial

The dial’s rotating index is a narrow glass marker set into its real knob. Dragging changes the index finish while the original value sets its angle; keyboard and scroll remain native.

Install with `npx motion-ui-skill add glass-torque-dial` and import `GlassTorqueDial` from `@/components/liquid-glass/glass-torque-dial`. The [source API](../../references/craft/torque-dial.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
