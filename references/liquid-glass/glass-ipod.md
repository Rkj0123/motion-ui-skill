---
title: "Glass Apple iPod"
verb: "Cue"
category: "liquid-glass"
description: "Pointer movement across the click wheel and display picks out concentric polished rims."
documentation: "references/liquid-glass/glass-ipod.md"
license: "MIT"
---

# Glass Apple iPod

Pointer movement across the click wheel and display picks out concentric polished rims.

## Install

```sh
npx motion-ui-skill add glass-ipod
```

## Usage

```tsx
import { GlassIpod, type GlassIpodProps } from "@/components/liquid-glass/glass-ipod";

export function MediaPreview(props: GlassIpodProps) {
  return <GlassIpod {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple iPod](../craft/ipod.md).
