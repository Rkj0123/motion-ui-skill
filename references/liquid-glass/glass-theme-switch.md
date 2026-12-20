---
title: "Glass Theme switcher"
verb: "Turn"
category: "liquid-glass"
license: "MIT"
---

# Glass Theme switcher

The controlled appearance switch keeps its theme callback and clockwise icon change. Changing appearance shifts amber glass toward moon-blue as the native sun and moon make their turn.

```bash
npx motion-ui-skill add glass-theme-switch
```

```tsx
import { GlassThemeSwitch } from "@/components/liquid-glass/glass-theme-switch";

<GlassThemeSwitch theme="light" onThemeChange={() => {}} />
```

The [source API](../../references/motion/theme-switch.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
