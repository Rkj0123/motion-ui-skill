---
title: "Glass Sticky Note Polaroid Frame"
verb: "Pin"
category: "liquid-glass"
description: "The snapshot and tilted sticky note reflect at different edges while retaining their original overlap."
documentation: "references/liquid-glass/glass-sticky-note-polaroid-frame.md"
license: "MIT"
---

# Glass Sticky Note Polaroid Frame

The snapshot and tilted sticky note reflect at different edges while retaining their original overlap.

## Install

```sh
npx motion-ui-skill add glass-sticky-note-polaroid-frame
```

## Usage

```tsx
import { GlassStickyNotePolaroidFrame, type GlassStickyNotePolaroidFrameProps } from "@/components/liquid-glass/glass-sticky-note-polaroid-frame";

export function MediaPreview(props: GlassStickyNotePolaroidFrameProps) {
  return <GlassStickyNotePolaroidFrame {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Sticky Note Polaroid Frame](../craft/sticky-note-polaroid-frame.md).
