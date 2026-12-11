---
title: "Glass Command Button"
verb: "Strike"
category: "liquid-glass"
license: "MIT"
---

# Glass Command Button

The mechanical shortcut and its modifier badges remain functional from the keyboard. Held modifiers gather a highlight; firing the shortcut snaps a bright reflection across the dark key.

```bash
npx motion-ui-skill add glass-command-button
```

```tsx
import { GlassCommandButton } from "@/components/liquid-glass/glass-command-button";

<GlassCommandButton shortcut="mod+k">Command</GlassCommandButton>
```

The [source API](../../references/craft/command-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
