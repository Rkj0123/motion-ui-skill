---
title: "Glass Morphing Icon"
verb: "Crossfade"
category: "liquid-glass"
license: "MIT"
---

# Glass Morphing Icon

Two source icon slots still rotate and crossfade around the same center. The same active flag that switches icons changes the small cap from cool grey to green.

```bash
npx motion-ui-skill add glass-morphing-icon
```

```tsx
import { GlassMorphingIcon } from "@/components/liquid-glass/glass-morphing-icon";

<GlassMorphingIcon from={<span>+</span>} to={<span>✓</span>} active={false} />
```

The [source API](../../references/craft/morphing-icon.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
