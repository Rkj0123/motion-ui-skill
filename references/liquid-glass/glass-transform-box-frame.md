---
title: "Glass Transform Box Frame"
verb: "Transform"
category: "liquid-glass"
description: "Four glass handles and the media pane follow the authored box dimensions and corner colors."
documentation: "references/liquid-glass/glass-transform-box-frame.md"
license: "MIT"
---

# Glass Transform Box Frame

Four glass handles and the media pane follow the authored box dimensions and corner colors.

## Install

```sh
npx motion-ui-skill add glass-transform-box-frame
```

## Usage

```tsx
import { GlassTransformBoxFrame, type GlassTransformBoxFrameProps } from "@/components/liquid-glass/glass-transform-box-frame";

export function MediaPreview(props: GlassTransformBoxFrameProps) {
  return <GlassTransformBoxFrame {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Transform Box Frame](../craft/transform-box-frame.md).
