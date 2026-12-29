---
title: "Glass OTP Input"
verb: "Track"
description: "One refractive cap follows the active passcode slot while every digit remains in native DOM."
category: "liquid-glass"
license: "MIT"
---

# Glass OTP Input

The six-cell default is one semantic input, not six competing focus targets. A single travelling cap follows the selected slot and changes pigment with success or error. The digits remain on top; paste, SMS autofill, masking, a partially empty middle slot and controlled/uncontrolled values use the original input implementation. With reduced motion the cap takes its new position directly. Without WebGL2 its tinted CSS bezel, status text, keyboard input and clear focus indicator remain available.

Install: `npx motion-ui-skill add glass-otp-input`.

```tsx
import { GlassOTPInput } from "@/components/liquid-glass/glass-otp-input";

<GlassOTPInput label="Verification code" length={4} mask onComplete={verify} />
```

The [original OTP Input guide](../motion/otp-input.md) describes the callback and validation contract. The optical layer is decorative; never encode validation status only in its color.
