---
title: "Glass Highlight Button"
verb: "Trace"
category: "liquid-glass"
license: "MIT"
---

# Glass Highlight Button

A thin highlight travels the original button perimeter and the click emits its native ripple. A new ripple raises the rim reflection; the lit perimeter remains visible above it.

```bash
npx motion-ui-skill add glass-highlight-button
```

```tsx
import { GlassHighlightButton } from "@/components/liquid-glass/glass-highlight-button";

<GlassHighlightButton>Illuminate</GlassHighlightButton>
```

The [source API](../../references/craft/highlight-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
