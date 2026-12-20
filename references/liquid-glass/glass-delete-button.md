---
title: "Glass Delete Button"
verb: "Ask"
category: "liquid-glass"
license: "MIT"
---

# Glass Delete Button

The native delete trigger asks for confirmation inline instead of opening a separate dialog. Opening the confirmation warms its glass; the confirming action has a separate pressure-responsive cap.

```bash
npx motion-ui-skill add glass-delete-button
```

```tsx
import { GlassDeleteButton } from "@/components/liquid-glass/glass-delete-button";

<GlassDeleteButton />
```

The [source API](../../references/craft/delete-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
