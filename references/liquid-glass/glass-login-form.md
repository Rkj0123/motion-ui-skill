---
title: "Glass Login Form"
verb: "Sign in"
description: "The login form and its submit key use separate glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-login-form.md"
license: "MIT"
---

# Glass Login Form

The login form and its submit key use separate glass surfaces. A validation failure changes the panel finish; submitting lights the key without replacing the form, fields or live response.

Install with `npx motion-ui-skill add glass-login-form` and import `GlassLoginForm` from `@/components/liquid-glass/glass-login-form`. The [source API](../../references/craft/login-form.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
