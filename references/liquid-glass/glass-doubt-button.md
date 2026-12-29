---
title: "Glass Doubt Button"
verb: "Escalate"
category: "liquid-glass"
license: "MIT"
---

# Glass Doubt Button

The original escalating prompts still gate the final callback. Each confirmation advances the inner rim with the visible progress mark; the final successful step turns the glass green.

```bash
npx motion-ui-skill add glass-doubt-button
```

```tsx
import { GlassDoubtButton } from "@/components/liquid-glass/glass-doubt-button";

<GlassDoubtButton label="Archive note" confirmations={["Archive it?", "Final check"]} />
```

The [source API](../../references/craft/doubt-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
