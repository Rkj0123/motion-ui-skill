---
title: "Glass Phone Field Input"
verb: "Prefix"
description: "A glass prefix separates the international dialing code from the editable number."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-phone-field-input.md"
license: "MIT"
---

# Glass Phone Field Input

A glass prefix separates the international dialing code from the editable number. Changing the dial code pulses the stamp. Country formatting and the original change event are not intercepted.

Install with `npx motion-ui-skill add glass-phone-field-input` and import `GlassPhoneFieldInput` from `@/components/liquid-glass/glass-phone-field-input`. The [source API](../../references/craft/phone-field-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
