---
title: "Glass Button"
verb: "Key"
category: "liquid-glass"
license: "MIT"
---

# Glass Button

The original motion button and link keep their variants, sizes, optional ripple and caller handlers. Pointer pressure flattens the key’s light while the original spring presses its shape; enabled ripples lift a second local reflection.

```bash
npx motion-ui-skill add glass-button-variant
```

```tsx
import { GlassButtonVariant } from "@/components/liquid-glass/glass-button-variant";

<GlassButtonVariant ripple>Run build</GlassButtonVariant>
```

The [source API](../../references/motion/button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
