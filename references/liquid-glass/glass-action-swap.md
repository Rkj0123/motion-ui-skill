---
title: "Glass Action Swap"
verb: "Swap"
category: "liquid-glass"
license: "MIT"
---

# Glass Action Swap

Blur, roll and cascade slots stay in the original action button while its label and glyph change. Selecting a new slot changes the pigment of the same glass cap without replaying its layout.

```bash
npx motion-ui-skill add glass-action-swap
```

```tsx
import { GlassActionSwap } from "@/components/liquid-glass/glass-action-swap";

<GlassActionSwap items={[{id:"copy", label:"Copy"},{id:"done",label:"Copied"}]} />
```

The [source API](../../references/motion/action-swap.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
