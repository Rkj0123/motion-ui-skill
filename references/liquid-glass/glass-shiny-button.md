---
title: "Glass Shiny Button"
verb: "Sweep"
category: "liquid-glass"
license: "MIT"
---

# Glass Shiny Button

A glint still crosses the original glossy control on hover. Depressing the face narrows its specular bevel beneath the traveling glint; the text stays fixed.

```bash
npx motion-ui-skill add glass-shiny-button
```

```tsx
import { GlassShinyButton } from "@/components/liquid-glass/glass-shiny-button";

<GlassShinyButton>Polish</GlassShinyButton>
```

The [source API](../../references/craft/shiny-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
