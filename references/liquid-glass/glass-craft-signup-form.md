---
title: "Glass Craft Signup Form"
verb: "Register"
description: "The signup form and its submit key use separate glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-craft-signup-form.md"
license: "MIT"
---

# Glass Craft Signup Form

The signup form and its submit key use separate glass surfaces. A validation failure changes the panel finish; submitting lights the key without replacing the form, fields or live response.

Install with `npx motion-ui-skill add glass-craft-signup-form` and import `GlassCraftSignupForm` from `@/components/liquid-glass/glass-craft-signup-form`. The [source API](../../references/craft/craft-signup-form.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
