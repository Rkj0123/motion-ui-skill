---
title: "Glass Text Field Input"
verb: "Focus"
description: "The native text input sits in a cut glass well, with its original label and validation messages outside."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-text-field-input.md"
license: "MIT"
---

# Glass Text Field Input

The native text input sits in a cut glass well, with its original label and validation messages outside. Focus illuminates the entire well; an invalid value changes its finish without remounting the input.

Install with `npx motion-ui-skill add glass-text-field-input` and import `GlassTextFieldInput` from `@/components/liquid-glass/glass-text-field-input`. The [source API](../../references/craft/text-field-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
