---
title: "Glass Password Input"
verb: "Gauge"
description: "A glass password well and reveal key frame a segmented strength gauge."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-password-input.md"
license: "MIT"
---

# Glass Password Input

A glass password well and reveal key frame a segmented strength gauge. Typing advances the polished gauge and pulses the persistent reveal key only when the score changes. The key toggles the original input type.

The strength fill is CSS, not a newly mounted GPU canvas. Only the shell and reveal key use the glass renderer; password text never enters a backdrop. The callback and local criteria remain unchanged.

Install with `npx motion-ui-skill add glass-password-input` and import `GlassPasswordInput` from `@/components/liquid-glass/glass-password-input`. See [Password Input](../../references/motion/password-input.md) for the underlying control API.
