---
title: "Glass Liquid Ripple Button"
verb: "Ripple"
category: "liquid-glass"
license: "MIT"
---

# Glass Liquid Ripple Button

A press makes a ripple at the actual pointer position above the original wave reservoir. A fresh ripple raises the glass edge around the touch; the background waves stay separate from the DOM label.

```bash
npx motion-ui-skill add glass-liquid-ripple-button
```

```tsx
import { GlassLiquidRippleButton } from "@/components/liquid-glass/glass-liquid-ripple-button";

<GlassLiquidRippleButton variant="primary">Ripple</GlassLiquidRippleButton>
```

The [source API](../../references/motion/liquid-ripple-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
