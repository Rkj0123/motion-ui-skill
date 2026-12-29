---
title: "Glass Phone Input"
verb: "Dial"
description: "A beveled country-code chip sits alongside the country flag and the native telephone field."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-phone-input.md"
license: "MIT"
---

# Glass Phone Input

A beveled country-code chip sits alongside the country flag and the native telephone field. Choosing a country changes the code and pulses that chip without sampling the phone number.

Install with `npx motion-ui-skill add glass-phone-input` and import `GlassPhoneInput` from `@/components/liquid-glass/glass-phone-input`. The [source API](../../references/motion/phone-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
