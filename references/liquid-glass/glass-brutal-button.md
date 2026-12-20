---
title: "Glass Brutal Button"
verb: "Strike"
category: "liquid-glass"
license: "MIT"
---

# Glass Brutal Button

The hard-cornered CTA keeps its color, border and moving offset shadow. Pressing moves the original rectangular key while its crisp optical outline contracts.

```bash
npx motion-ui-skill add glass-brutal-button
```

```tsx
import { GlassBrutalButton } from "@/components/liquid-glass/glass-brutal-button";

<GlassBrutalButton color="#cdeaba" textColor="#17341d">Print</GlassBrutalButton>
```

The [source API](../../references/craft/brutal-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
