---
title: "Glass Time picker"
verb: "Wind"
description: "A glass clock crown opens a beveled list of times."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-time-picker.md"
license: "MIT"
---

# Glass Time picker

A glass clock crown opens a beveled list of times. Opening the clock gives its crown a pulse. The selected option, keyboard movement and native change remain untouched.

Install with `npx motion-ui-skill add glass-time-picker` and import `GlassTimePicker` from `@/components/liquid-glass/glass-time-picker`. The [source API](../../references/motion/time-picker.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
