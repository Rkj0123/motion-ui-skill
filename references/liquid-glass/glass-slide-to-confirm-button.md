---
title: "Glass Slide to Confirm"
verb: "Commit"
category: "liquid-glass"
license: "MIT"
---

# Glass Slide to Confirm

The movable thumb still resets on early release and commits at the far end of the track. The thumb itself clears and bends more deeply as the drag advances, then takes on a mint pigment at lock.

```bash
npx motion-ui-skill add glass-slide-to-confirm-button
```

```tsx
import { GlassSlideToConfirmButton } from "@/components/liquid-glass/glass-slide-to-confirm-button";

<GlassSlideToConfirmButton onConfirm={() => {}} />
```

The [source API](../../references/craft/slide-to-confirm-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
