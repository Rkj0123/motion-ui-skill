---
title: "Glass Hold to confirm"
verb: "Confirm"
category: "liquid-glass"
license: "MIT"
---

# Glass Hold to confirm

Short holds abort; the native fill and key handling still determine confirmation. An ongoing hold firms the edge and confirmation tints the glass green without changing the target geometry.

```bash
npx motion-ui-skill add glass-hold-to-confirm
```

```tsx
import { GlassHoldToConfirm } from "@/components/liquid-glass/glass-hold-to-confirm";

<GlassHoldToConfirm label="Hold to confirm" onConfirm={() => {}} />
```

The [source API](../../references/motion/hold-to-confirm.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
