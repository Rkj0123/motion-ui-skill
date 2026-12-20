---
title: "Glass Transform Plus Frame"
verb: "Align"
category: "liquid-glass"
description: "The drafting crosses and inset pane keep their highlights aligned to the adjustable frame."
documentation: "references/liquid-glass/glass-transform-plus-frame.md"
license: "MIT"
---

# Glass Transform Plus Frame

The drafting crosses and inset pane keep their highlights aligned to the adjustable frame.

## Install

```sh
npx motion-ui-skill add glass-transform-plus-frame
```

## Usage

```tsx
import { GlassTransformPlusFrame, type GlassTransformPlusFrameProps } from "@/components/liquid-glass/glass-transform-plus-frame";

export function MediaPreview(props: GlassTransformPlusFrameProps) {
  return <GlassTransformPlusFrame {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Transform Plus Frame](../craft/transform-plus-frame.md).
