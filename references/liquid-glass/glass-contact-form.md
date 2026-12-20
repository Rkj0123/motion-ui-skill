---
title: "Glass Contact Form"
verb: "Send"
description: "The contact form and its submit key use separate glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-contact-form.md"
license: "MIT"
---

# Glass Contact Form

The contact form and its submit key use separate glass surfaces. A validation failure changes the panel finish; submitting lights the key without replacing the form, fields or live response.

Install with `npx motion-ui-skill add glass-contact-form` and import `GlassContactForm` from `@/components/liquid-glass/glass-contact-form`. The [source API](../../references/craft/contact-form.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
