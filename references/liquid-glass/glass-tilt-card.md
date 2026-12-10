---
title: "Glass Tilt Card"
verb: "Tilt"
description: "A beveled glass pane that tilts toward the pointer and catches light along its rim."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-tilt-card.md"
license: "MIT"
---

# Glass Tilt Card

Place the pane across an edge in the artwork. Its bezel bends a narrow band of that edge while a light frost softens the center. As the pointer moves, the pane tips and its leading rim catches a narrow reflection. The type stays on the pane. Leaving or cancelling the gesture lets the bevel and the reflection settle together.

## Install

```bash
npx motion-ui-skill add glass-tilt-card
```

## Usage

```tsx
import { GlassTiltCard } from "@/components/liquid-glass/glass-tilt-card";

export function SleeveNotes() {
  return (
    <GlassTiltCard max={12} className="w-64 max-w-full p-5">
      <h3>After Hours</h3>
      <p>Mara Vale</p>
    </GlassTiltCard>
  );
}
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `children` | Required | Native foreground content, including links. |
| `max` | `12` | End-to-end travel in degrees on each axis. At the default, each edge gives six degrees of tilt. |
| `glare` | `true` | Moves a soft reflection and an edge glint with the pointer. Disable it to keep the fixed bevel while tilting. |
| `className` | Optional | Sizes, pads and rounds the glass face. |

The resting CSS surface remains readable without WebGL2. Touch and reduced motion show the pane at rest. This component adds no tab stop of its own.
