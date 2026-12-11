---
title: "Glass Get Pro Button"
verb: "Halo"
category: "liquid-glass"
license: "MIT"
---

# Glass Get Pro Button

The CTA keeps its original chromatic halo and rotating conic border. The inner glass cap compresses and brightens under the existing halo when the CTA is pressed.

```bash
npx motion-ui-skill add glass-get-pro-button
```

```tsx
import { GlassGetProButton } from "@/components/liquid-glass/glass-get-pro-button";

<GlassGetProButton>Upgrade</GlassGetProButton>
```

The [source API](../../references/motion/get-pro-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
