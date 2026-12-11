---
title: "Glass Reveal Button"
verb: "Unveil"
category: "liquid-glass"
license: "MIT"
---

# Glass Reveal Button

The eye chip uncovers the sample only on the configured hold or toggle. The eye’s recessed glass clears and picks up green when the secret is revealed; the value itself remains crisp DOM text.

```bash
npx motion-ui-skill add glass-reveal-button
```

```tsx
import { GlassRevealButton } from "@/components/liquid-glass/glass-reveal-button";

<GlassRevealButton secret="ROOM 204" revealMode="hold" />
```

The [source API](../../references/craft/reveal-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
