---
title: "Glass Cinder Latch"
verb: "Latch"
category: "liquid-glass"
license: "MIT"
---

# Glass Cinder Latch

A charcoal key holds an ember-lit groove across its face. Pressing brightens the copper edge and thins the dark bevel, leaving the groove and label aligned.

```bash
npx motion-ui-skill add glass-cinder-latch-button
```

```tsx
import { GlassCinderLatchButton } from "@/components/liquid-glass/glass-cinder-latch-button";

<GlassCinderLatchButton>Unlock</GlassCinderLatchButton>
```

The [source API](../../references/craft/cinder-latch-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
