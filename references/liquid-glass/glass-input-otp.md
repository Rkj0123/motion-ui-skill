---
title: "Glass Input Otp"
verb: "Enter"
description: "A glass inlay inside each composed OTP slot distinguishes current, empty and filled positions."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-input-otp.md"
license: "MIT"
---

# Glass Input Otp

A glass inlay inside each composed OTP slot distinguishes current, empty and filled positions. Typing, deleting or pasting moves the active inlay through the original OTP slots. Its material state never includes the entered digit.

Install with `npx motion-ui-skill add glass-input-otp` and import `GlassInputOtp` from `@/components/liquid-glass/glass-input-otp`. Compose it with `GlassInputOtpSlot` for the glass part. The [source API](../../references/craft/input-otp.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
