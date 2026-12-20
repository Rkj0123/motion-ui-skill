---
title: "Glass Mention input"
verb: "Mention"
description: "The editor and its people/channel suggestions have separate, readable glass surfaces."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-mention-input.md"
license: "MIT"
---

# Glass Mention input

The editor and its people/channel suggestions have separate, readable glass surfaces. Focus lights the writing well; an open mention list grows a beveled suggestion panel without moving the real textarea or caret.

Install with `npx motion-ui-skill add glass-mention-input` and import `GlassMentionInput` from `@/components/liquid-glass/glass-mention-input`. The [source API](../../references/motion/mention-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
