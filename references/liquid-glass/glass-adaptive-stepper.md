---
title: "Glass Adaptive Stepper"
verb: "Reflow"
description: "The changing width of the adaptive stepper is followed by a glass register beneath the rolling value."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-adaptive-stepper.md"
license: "MIT"
---

# Glass Adaptive Stepper

The changing width of the adaptive stepper is followed by a glass register beneath the rolling value. Stepping or pressing against a limit moves the original adaptive cells and pulses the readout.

Install with `npx motion-ui-skill add glass-adaptive-stepper` and import `GlassAdaptiveStepper` from `@/components/liquid-glass/glass-adaptive-stepper`. Compose it with `GlassAdaptiveStepperValue` for the glass part. The [source API](../../references/motion/adaptive-stepper.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
