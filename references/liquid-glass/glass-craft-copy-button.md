---
title: "Glass Tactile Copy Button"
verb: "Stamp"
category: "liquid-glass"
license: "MIT"
---

# Glass Tactile Copy Button

The square copy key accepts a value and swaps both icons and labels on success. The source clipboard result switches on a narrow bright rim around its check; the reset clears the mark.

```bash
npx motion-ui-skill add glass-craft-copy-button
```

```tsx
import { GlassCraftCopyButton } from "@/components/liquid-glass/glass-craft-copy-button";

<GlassCraftCopyButton value="pnpm dev" label="Copy command" />
```

The [source API](../../references/craft/craft-copy-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
