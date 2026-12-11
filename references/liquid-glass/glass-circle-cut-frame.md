---
title: "Glass Circle Cut Frame"
verb: "Cut"
category: "liquid-glass"
description: "The image sits below a polished inner edge while the original perforations define the outer frame."
documentation: "references/liquid-glass/glass-circle-cut-frame.md"
license: "MIT"
---

# Glass Circle Cut Frame

The image sits below a polished inner edge while the original perforations define the outer frame.

## Install

```sh
npx motion-ui-skill add glass-circle-cut-frame
```

## Usage

```tsx
import { GlassCircleCutFrame, type GlassCircleCutFrameProps } from "@/components/liquid-glass/glass-circle-cut-frame";

export function MediaPreview(props: GlassCircleCutFrameProps) {
  return <GlassCircleCutFrame {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Circle Cut Frame](../craft/circle-cut-frame.md).
