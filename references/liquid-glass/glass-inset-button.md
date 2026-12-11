---
title: "Glass Recessed Inset"
verb: "Recess"
category: "liquid-glass"
license: "MIT"
---

# Glass Recessed Inset

A recessed pane sits low inside its light or dark native surround. Pressing darkens the inner wall rather than lifting the whole key toward the pointer.

```bash
npx motion-ui-skill add glass-inset-button
```

```tsx
import { GlassInsetButton } from "@/components/liquid-glass/glass-inset-button";

<GlassInsetButton variant="light">Engage</GlassInsetButton>
```

The [source API](../../references/craft/inset-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
