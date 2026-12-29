---
title: "Glass Number Field"
verb: "Step"
description: "Separate glass controls flank a rolling numeric readout."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-number-field.md"
license: "MIT"
---

# Glass Number Field

Separate glass controls flank a rolling numeric readout. A tap or hold steps the value within the supplied bounds. The directional numeral settles inside its own tinted display.

Arrow Up and Arrow Down work from the group. The native buttons also support keyboard activation. A controlled value remains owned by the caller; min, max, step, prefix and suffix follow the base stepper.

Install with `npx motion-ui-skill add glass-number-field` and import `GlassNumberField` from `@/components/liquid-glass/glass-number-field`. See [Number Field](../../references/motion/number-field.md) for the underlying control API.
