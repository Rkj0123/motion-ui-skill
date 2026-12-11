---
title: "Glass Split button"
verb: "Divide"
category: "liquid-glass"
license: "MIT"
---

# Glass Split button

The primary action and its adjacent dropdown keep distinct controls and the original focus model. Pressing the smaller cap sharpens the divider; opening the native portal materializes a separately frosted list.

```bash
npx motion-ui-skill add glass-split-button
```

```tsx
import { GlassSplitButton } from "@/components/liquid-glass/glass-split-button";

<GlassSplitButton label="Publish" actions={[{label:"Save draft"}]} />
```

The [source API](../../references/motion/split-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-dropdown-menu.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
