---
title: "Glass Newsletter Form"
verb: "Subscribe"
description: "The newsletter form and its submit key use separate glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-newsletter-form.md"
license: "MIT"
---

# Glass Newsletter Form

The newsletter form and its submit key use separate glass surfaces. A validation failure changes the panel finish; submitting lights the key without replacing the form, fields or live response.

Install with `npx motion-ui-skill add glass-newsletter-form` and import `GlassNewsletterForm` from `@/components/liquid-glass/glass-newsletter-form`. The [source API](../../references/craft/newsletter-form.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
