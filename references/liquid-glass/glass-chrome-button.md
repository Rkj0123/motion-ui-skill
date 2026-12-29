---
title: "Glass Chrome Button"
verb: "Polish"
category: "liquid-glass"
license: "MIT"
---

# Glass Chrome Button

The live chrome ring and its CSS fallback keep running independently of the inner face. Pressing tightens the central glass bevel against the flowing metal ring without replacing its shader.

```bash
npx motion-ui-skill add glass-chrome-button
```

```tsx
import { GlassChromeButton } from "@/components/liquid-glass/glass-chrome-button";

<GlassChromeButton>Chrome</GlassChromeButton>
```

The [source API](../../references/craft/chrome-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
