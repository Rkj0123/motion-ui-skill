---
title: "Glass Forgot Password Form"
verb: "Reset"
description: "The forgot password form and its submit key use separate glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-forgot-password-form.md"
license: "MIT"
---

# Glass Forgot Password Form

The forgot password form and its submit key use separate glass surfaces. A validation failure changes the panel finish; submitting lights the key without replacing the form, fields or live response.

Install with `npx motion-ui-skill add glass-forgot-password-form` and import `GlassForgotPasswordForm` from `@/components/liquid-glass/glass-forgot-password-form`. The [source API](../../references/craft/forgot-password-form.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
