---
title: "Glass Circular Orbit"
verb: "Orbit"
category: "liquid-glass"
description: "Each photograph carries its own small glass perimeter through the orbital transform."
documentation: "references/liquid-glass/glass-circular-orbit.md"
license: "MIT"
---

# Glass Circular Orbit

Each photograph carries its own small glass perimeter through the orbital transform.

## Install

```sh
npx motion-ui-skill add glass-circular-orbit
```

## Usage

```tsx
import { GlassCircularOrbit, type GlassCircularOrbitProps } from "@/components/liquid-glass/glass-circular-orbit";

export function MediaPreview(props: GlassCircularOrbitProps) {
  return <GlassCircularOrbit {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Circular Orbit](../craft/circular-orbit.md).
