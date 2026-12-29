---
title: "Glass Hold to Delete"
verb: "Wipe"
category: "liquid-glass"
license: "MIT"
---

# Glass Hold to Delete

The original timed rose wipe still governs deletion and early release. Holding firms the rim above the wipe; cancellation softens it, and reaching the hold duration lights the terminal cap.

```bash
npx motion-ui-skill add glass-hold-to-delete-button
```

```tsx
import { GlassHoldToDeleteButton } from "@/components/liquid-glass/glass-hold-to-delete-button";

<GlassHoldToDeleteButton />
```

The [source API](../../references/craft/hold-to-delete-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
