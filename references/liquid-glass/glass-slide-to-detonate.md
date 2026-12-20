---
title: "Glass Slide to Detonate"
verb: "Arm"
category: "liquid-glass"
license: "MIT"
---

# Glass Slide to Detonate

The native lock handle and burning-fuse animation keep the safety threshold and cancellation. Arming the handle shifts its bevel to amber; the completed slider returns a green glass end state.

```bash
npx motion-ui-skill add glass-slide-to-detonate
```

```tsx
import { GlassSlideToDetonate } from "@/components/liquid-glass/glass-slide-to-detonate";

<GlassSlideToDetonate>Slide to launch</GlassSlideToDetonate>
```

The [source API](../../references/craft/slide-to-detonate.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
