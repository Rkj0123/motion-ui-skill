---
title: "Glass Click Power-Up"
verb: "Charge"
category: "liquid-glass"
license: "MIT"
---

# Glass Click Power-Up

Four corner brackets arm around a panel and recoil on activation. The powered phase pushes the chosen accent into the rim; the native brackets settle outside the same physical panel.

```bash
npx motion-ui-skill add glass-click-powerup
```

```tsx
import { GlassClickPowerUp } from "@/components/liquid-glass/glass-click-powerup";

<GlassClickPowerUp>Power up</GlassClickPowerUp>
```

The [source API](../../references/craft/click-powerup.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
