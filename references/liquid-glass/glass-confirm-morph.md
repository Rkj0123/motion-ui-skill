---
title: "Glass Confirm morph"
verb: "Morph"
category: "liquid-glass"
license: "MIT"
---

# Glass Confirm morph

Inline confirmation, pending, countdown, undo and error stay on the source state machine. The continuously sized glass shell follows the active face and changes pigment on confirmation, undo or failure.

```bash
npx motion-ui-skill add glass-confirm-morph
```

```tsx
import { GlassConfirmMorph } from "@/components/liquid-glass/glass-confirm-morph";

<GlassConfirmMorph label="Confirm changes" />
```

The [source API](../../references/motion/confirm-morph.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
