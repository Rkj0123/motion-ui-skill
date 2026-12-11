---
title: "Glass Action button"
verb: "Settle"
category: "liquid-glass"
license: "MIT"
---

# Glass Action button

A toolbar action retains its pending state, status label and repeat-press guard. The existing key tightens while pending and turns green only when the action succeeds.

```bash
npx motion-ui-skill add glass-action-button-variant
```

```tsx
import { GlassActionButtonVariant } from "@/components/liquid-glass/glass-action-button-variant";

<GlassActionButtonVariant label="Save changes" onAction={async () => {}} />
```

The [source API](../../references/motion/action-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
