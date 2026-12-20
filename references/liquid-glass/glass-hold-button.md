---
title: "Glass Hold Button"
verb: "Hold"
category: "liquid-glass"
license: "MIT"
---

# Glass Hold Button

A cancellable hold grows a fill under the label and preserves the shake on abort. While held, the glass narrows its bevel; completion turns it green, whereas abort relaxes it to its neutral face.

```bash
npx motion-ui-skill add glass-hold-button
```

```tsx
import { GlassHoldButton } from "@/components/liquid-glass/glass-hold-button";

<GlassHoldButton duration={800} />
```

The [source API](../../references/craft/hold-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
