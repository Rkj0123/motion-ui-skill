---
title: "Glass Prism Depth"
verb: "Prism"
category: "liquid-glass"
license: "MIT"
---

# Glass Prism Depth

A cyan edge lights the dark prism key from one side. Pressure moves through the outer control into the inner lens: the bevel tightens while the cyan rim flares.

```bash
npx motion-ui-skill add glass-prism-depth-button
```

```tsx
import { GlassPrismDepthButton } from "@/components/liquid-glass/glass-prism-depth-button";

<GlassPrismDepthButton>Continue</GlassPrismDepthButton>
```

The [source API](../../references/craft/prism-depth-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
