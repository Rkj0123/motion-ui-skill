---
title: "Glass Hard Shadow Polaroid Frame"
verb: "Mount"
category: "liquid-glass"
description: "The print’s inset glass and hard outer edge share the geometry of its adjustable shadow."
documentation: "references/liquid-glass/glass-hard-shadow-polaroid-frame.md"
license: "MIT"
---

# Glass Hard Shadow Polaroid Frame

The print’s inset glass and hard outer edge share the geometry of its adjustable shadow.

## Install

```sh
npx motion-ui-skill add glass-hard-shadow-polaroid-frame
```

## Usage

```tsx
import { GlassHardShadowPolaroidFrame, type GlassHardShadowPolaroidFrameProps } from "@/components/liquid-glass/glass-hard-shadow-polaroid-frame";

export function MediaPreview(props: GlassHardShadowPolaroidFrameProps) {
  return <GlassHardShadowPolaroidFrame {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Hard Shadow Polaroid Frame](../craft/hard-shadow-polaroid-frame.md).
