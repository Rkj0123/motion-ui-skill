---
title: "Glass Thruster Button"
verb: "Thrust"
category: "liquid-glass"
license: "MIT"
---

# Glass Thruster Button

The source nozzle and vapor simulation still move the physical button toward the pointer. Pressure compresses the flight control’s bezel while the existing craft spring owns every pixel of travel.

```bash
npx motion-ui-skill add glass-thruster-button
```

```tsx
import { GlassThrusterButton } from "@/components/liquid-glass/glass-thruster-button";

<GlassThrusterButton>Lift off</GlassThrusterButton>
```

The [source API](../../references/craft/thruster-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
