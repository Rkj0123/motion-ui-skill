---
title: "Glass Apple iPad"
verb: "Frame"
category: "liquid-glass"
description: "The tablet screen and camera carry separate reflective edges as the frame is cropped or resized."
documentation: "references/liquid-glass/glass-ipad.md"
license: "MIT"
---

# Glass Apple iPad

The tablet screen and camera carry separate reflective edges as the frame is cropped or resized.

## Install

```sh
npx motion-ui-skill add glass-ipad
```

## Usage

```tsx
import { GlassIpad, type GlassIpadProps } from "@/components/liquid-glass/glass-ipad";

export function MediaPreview(props: GlassIpadProps) {
  return <GlassIpad {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple iPad](../craft/ipad.md).
