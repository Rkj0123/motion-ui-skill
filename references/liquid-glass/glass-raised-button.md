---
title: "Glass Raised Button"
verb: "Raise"
category: "liquid-glass"
license: "MIT"
---

# Glass Raised Button

The light lip, brand-color calculation and native raised-key sizes still apply. The inner bevel flattens under pressure while the original raised perimeter keeps its color-matched depth.

```bash
npx motion-ui-skill add glass-raised-button
```

```tsx
import { GlassRaisedButton } from "@/components/liquid-glass/glass-raised-button";

<GlassRaisedButton color="#9ecbad">Apply</GlassRaisedButton>
```

The [source API](../../references/motion/raised-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
