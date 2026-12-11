---
title: "Glass Troll Button"
verb: "Yield"
category: "liquid-glass"
license: "MIT"
---

# Glass Troll Button

The playful button still dodges until its stamina runs out. While it dodges the lens stays taut; its surrender state rounds the bevel and softens the charcoal pigment.

```bash
npx motion-ui-skill add glass-troll-button
```

```tsx
import { GlassTrollButton } from "@/components/liquid-glass/glass-troll-button";

<GlassTrollButton giveUpAfter={3} />
```

The [source API](../../references/craft/troll-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
