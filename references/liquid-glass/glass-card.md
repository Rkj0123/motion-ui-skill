---
title: "Glass Card"
verb: "Hold"
description: "A frosted liquid glass container whose rim bends content behind it while keeping foreground typography legible."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-card.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassCard (Hold)

> A card of glass that holds your content; its face frosts and tints the backdrop while its rim bends what slides behind.

## Install

```bash
npx motion-ui-skill add glass-card
```

## Dependencies

- `react`

## Use it for

- Compact content widgets over colour, imagery, or motion: weather cards, now-playing players, metrics.
- Surfaces where the background composition is part of the visual hierarchy.

## Not for

- Long-form reading or dense forms where translucent backdrops hurt legibility.
- Cards over flat, solid pages with nothing behind the rim to bend.
- Single clickable buttons: use `GlassButton`.

## Usage

```tsx
"use client";

import { GlassCard } from "@/components/liquid-glass";

export function GlassCardExample() {
  return (
    <GlassCard className="w-full max-w-xs p-5">
      <p className="text-xs font-semibold uppercase opacity-60">Now playing</p>
      <p className="mt-1 text-lg font-semibold">Slow Liquid</p>
    </GlassCard>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Card content. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear refracts and frosts the backdrop; tinted uses the card's CSS background. |
| `tint` | `number` | `0.85` / `0.62` | Clear glass tint opacity (`0.85` light, `0.62` dark by default). |
| `blur` | `number` | `3` | Backdrop blur radius in px (`0` keeps the refracted image sharp). |
| `live` | `boolean` | `false` | Repaints the backdrop every frame when content animates behind the card. |
| `optics` | `GlassOptics` | — | Low-level optical overrides (rim line, saturation, bend depth). |
| `className` | `string` | — | Sizing, padding, border radius (`rounded-*`), and background classes. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — | Standard `<div>` attributes (`role`, `aria-label`, `onClick`). |

## Accessibility

- Renders a semantic `<div>` with an `aria-hidden` glass canvas.
- Add `role="group"` and `aria-label` when the card represents a self-contained widget.
