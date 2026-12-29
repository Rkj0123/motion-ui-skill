---
title: "Glass Quantity Stepper"
verb: "Count"
description: "A glass register sits between the two original raised quantity keys."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-quantity-stepper-button.md"
license: "MIT"
---

# Glass Quantity Stepper

A glass register sits between the two original raised quantity keys. Pressing plus or minus pulses the live numeral; the original buttons still enforce the limits.

Install with `npx motion-ui-skill add glass-quantity-stepper-button` and import `GlassQuantityStepperButton` from `@/components/liquid-glass/glass-quantity-stepper-button`. The [source API](../../references/craft/quantity-stepper-button.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
