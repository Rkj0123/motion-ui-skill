---
title: "Glass Signature pad"
verb: "Ink"
description: "The active ink choice on the signature toolbar has a glass seal."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-signature-pad.md"
license: "MIT"
---

# Glass Signature pad

The active ink choice on the signature toolbar has a glass seal. Choosing an ink moves the seal between the native swatches, leaving strokes, undo, replay and export in the original pad.

Install with `npx motion-ui-skill add glass-signature-pad` and import `GlassSignaturePad` from `@/components/liquid-glass/glass-signature-pad`. The [source API](../../references/motion/signature-pad.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
