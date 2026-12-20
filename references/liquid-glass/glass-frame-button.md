---
title: "Glass Frame Button"
verb: "Frame"
category: "liquid-glass"
license: "MIT"
---

# Glass Frame Button

The crosshair corners and the button/link variants keep their original reticle motion. Pressing the framed surface thins the center bevel; the source corners continue to move around its fixed center.

```bash
npx motion-ui-skill add glass-frame-button
```

```tsx
import { GlassFrameButton } from "@/components/liquid-glass/glass-frame-button";

<GlassFrameButton>Inspect</GlassFrameButton>
```

The [source API](../../references/craft/frame-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
