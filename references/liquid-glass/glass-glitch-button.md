---
title: "Glass Glitch Button"
verb: "Split"
category: "liquid-glass"
license: "MIT"
---

# Glass Glitch Button

The text retains its RGB copies, scanline option and selectable glitch trigger. When the source starts a glitch burst, dispersion widens along the glass edge and snaps back after the burst.

```bash
npx motion-ui-skill add glass-glitch-button
```

```tsx
import { GlassGlitchButton } from "@/components/liquid-glass/glass-glitch-button";

<GlassGlitchButton>Glitch</GlassGlitchButton>
```

The [source API](../../references/craft/glitch-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
