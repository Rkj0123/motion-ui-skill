---
title: "Glass Badge"
verb: "Flow"
description: "A small tinted glass drop with text flowing continuously beneath a refracting rim."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-badge.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassBadge (Flow)

> A small glass drop with text flowing through the lens.

## Install

```bash
npx motion-ui-skill add glass-badge
```

## Dependencies

- `react`

## Use it for

- One short label pinned to a card, tile, or tab corner: `New`, `Beta`, `Live`, `Pro`.

## Not for

- Numeric counts or status labels that must be scanned instantaneously while stationary.
- Many badges on the same viewport, where competing marquees distract.

## Usage

```tsx
"use client";

import { GlassBadge } from "@/components/liquid-glass";

export function GlassBadgeExample() {
  return (
    <div className="relative size-28 rounded-[30px] bg-[#0a84ff]">
      <GlassBadge
        className="absolute -top-2 -right-3 bg-amber-400 text-neutral-900"
        dotColor="#ffffff"
      >
        Pro
      </GlassBadge>
    </div>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `string` | — | Short text label repeated around the badge. |
| `dotColor` | `string` | `currentColor` | CSS colour of the separator dot between repeats. |
| `speed` | `number` | `0.4` | Resting scroll loops per second (accelerates on parent hover). |
| `tint` | `number` | `0.82` | Opacity of the badge background colour over the backdrop (`0` to `1`). |
| `className` | `string` | — | Positioning, background (`bg-*`), and text (`text-*`) classes. |

## Accessibility

- Announces the label text once to screen readers rather than as an infinite marquee.
- Stands still and centred when `prefers-reduced-motion` is enabled, and degrades to a CSS marquee without WebGL2.
