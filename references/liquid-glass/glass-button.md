---
title: "Glass Button"
verb: "Press"
description: "A button made of WebGL2 liquid glass. Clear glass bends the page behind it; tinted glass takes your background colour."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-button.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassButton (Press)

> A button made of liquid glass. Swells under the pointer, bends the page behind it, and stretches along a drag.

## Install

```bash
npx motion-ui-skill add glass-button
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`
- `react-dom`

## Use it for

- One action: a call to action, a toolbar button, or a link styled like a button (`asChild`).
- Clear glass over imagery, grids, or colour where the optical bend shows.

## Not for

- An async action whose result should show on the button: use `GlassActionButton`.
- Choosing between options: use `GlassTabs`.
- Every button of a dense form: reserve liquid glass for primary actions.

## Usage

```tsx
"use client";

import { ArrowRight } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass";

export function GlassButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <GlassButton icon={<ArrowRight />}>Get started</GlassButton>
      <GlassButton material="tinted" className="bg-blue-600 text-white">
        Save
      </GlassButton>
    </div>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear bends the page; tinted uses the element's CSS background colour. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button height: 32, 40, 48, or 64 px. |
| `icon` | `ReactNode` | — | Optional icon element. |
| `iconPosition` | `'start' \| 'end'` | `'end'` | Side of the label where `icon` sits. |
| `tint` | `number` | `0.6` | Clear glass only: opacity of tint over the backdrop (`0` to `1`). |
| `pull` | `boolean` | `true` | Hold and drag: button follows and stretches toward the pointer. |
| `asChild` | `boolean` | `false` | Renders the glass onto the single child element (such as a router `<Link>`). |
| `tempo` | `'default' \| 'quick'` | `'default'` | Label swap timing (`quick` uses 250 ms transitions). |
| `className` | `string` | — | Additional Tailwind classes (`bg-*`, `rounded-*`, width). |
| `...rest` | `ButtonProps` | — | Standard `<button>` and UI SDK props (`onClick`, `disabled`, `pendingAnnouncement`, `focusableWhenDisabled`). |

## Accessibility

- Renders a semantic `<button>` (or preserves your own element with `asChild`).
- The WebGL2 canvas is `aria-hidden`; returning a Promise from `onClick` marks the button pending until settled.
- Icon-only buttons require an `aria-label`.
