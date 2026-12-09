---
title: "Glass Tilt Card"
verb: "Tilt"
description: "A frosted reading pane that tilts toward a mouse pointer with a moving highlight."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-tilt-card.md"
license: "MIT"
---

# Glass Tilt Card

A frosted pane turns about two axes while the pointer travels over it. The same spring that turns the pane positions its highlight. Leaving the pane returns it to rest. Place it across a background with a visible edge so the rim has detail to refract.

## Install

```bash
npx motion-ui-skill add glass-tilt-card
```

## Usage

```tsx
import { GlassTiltCard } from "@/components/liquid-glass/glass-tilt-card";

export function SummitPass() {
  return (
    <GlassTiltCard max={12} className="w-64 max-w-full p-5">
      <h3>Mont Blanc</h3>
      <p>Western Alps</p>
    </GlassTiltCard>
  );
}
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `children` | Required | Native foreground content, including links. |
| `max` | `12` | End-to-end travel in degrees on each axis. At the default, each edge gives six degrees of tilt. |
| `glare` | `true` | Draws a pointer-tracked reflection above the glass and beneath the content. |
| `className` | Optional | Sizes, pads and rounds the glass face. |

The resting CSS surface remains readable without WebGL2. Touch and reduced motion show the pane at rest. This component adds no tab stop of its own.
