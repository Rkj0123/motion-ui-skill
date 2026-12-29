---
title: "Glass Morphing Button"
verb: "Signal"
category: "liquid-glass"
license: "MIT"
---

# Glass Morphing Button

The controlled action label, icons and spinner still follow the supplied status. The active status switches the lens from indigo to green or rose with a narrower pending bevel.

```bash
npx motion-ui-skill add glass-morphing-button
```

```tsx
import { GlassMorphingButton } from "@/components/liquid-glass/glass-morphing-button";

<GlassMorphingButton status="idle" idleText="Save draft" />
```

The [source API](../../references/motion/morphing-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
