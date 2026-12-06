---
title: "Glass Sweep"
verb: "Turn"
description: "A WebGL2 View Transition wave or colour band that sweeps across the screen as one state or route turns into the next."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-sweep.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# sweepPage (Turn)

> A page that turns behind a refracting wave of colour from a button, slider, or viewport edge.

## Install

```bash
npx motion-ui-skill add glass-sweep
```

## Dependencies

- `react`
- `react-dom` (when flushing synchronous state updates inside `change`)

## Use it for

- Major screen transitions: completing checkout, signing in, publishing, or entering an app.
- Async transitions where the page gathers while `work` settles before sweeping to `change`.

## Not for

- Everyday navigation links or tab switches.
- Local modal or accordion updates inside the same view.

## Usage

```tsx
"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { GlassButton } from "@/components/liquid-glass";
import { sweepFrom, sweepPage } from "@/components/liquid-glass/glass-sweep";

export function GlassSweepExample() {
  const [done, setDone] = useState(false);

  const handleTurn = (button: Element) => {
    const work = new Promise((resolve) => setTimeout(resolve, 250));
    const change = () => flushSync(() => setDone((prev) => !prev));
    if (!sweepPage({ ...sweepFrom(button, "center"), work, change })) {
      work.then(change);
    }
  };

  return (
    <GlassButton onClick={(e) => handleTurn(e.currentTarget)}>
      {done ? "Reset" : "Turn page"}
    </GlassButton>
  );
}
```

## API Reference

| API / Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `sweepPage(options)` | `(options: SweepOptions) => boolean` | — | Plays the gather + View Transition wave; returns `false` if unsupported or reduced motion. |
| `work` | `Promise<unknown>` | — | Promise awaited while the page leans in; rejecting aborts the transition. |
| `change` | `() => unknown` | — | Synchronous or short-lived DOM/route update executed inside the View Transition. |
| `from` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'center'` | `'top'` | Origin edge or `'center'` ring radiating from `at`. |
| `colors` | `readonly string[] \| null` | `null` | Four hex colours from wake back to front (`null` uses the kit palette). |
| `look` | `'wave' \| 'band'` | `'wave'` | Refracting distortion `wave` or flat cosine `band` fallback. |
| `at` | `{ x: number; y: number }` | — | Viewport focal point in CSS px (typically provided by `sweepFrom`). |
| `keep` / `under` | `Element` / `Element \| null` | `control` | Element kept live above the gather / clear of a `'center'` ring. |
| `tune` | `Partial<typeof SWEEP>` | — | Per-call timing and shader overrides (`gather`, `run`, `soft`, `dusk`, etc.). |
| `sweepFrom(control, from?)` | `(Element, SweepFrom?) => Pick<SweepOptions, ...>` | — | Computes `at`, `keep`, `under`, `span`, `above`, and `from` from a DOM control. |
| `pullPage(slider, from?)` | `(Element, SweepFrom?) => () => void` | — | Links a `role="slider"` drag to pre-gather the page before `sweepPage`. |
| `warmSweep(control?, from?)` | `(Element?, SweepFrom?) => () => void` | — | Pre-warms shaders and page snapshot before the first sweep. |

## Accessibility

- Immediately checks `prefers-reduced-motion`, WebGL2 availability, and `document.startViewTransition` support; returns `false` cleanly so callers can run `change` directly without visual effects.
- Any pointer press, scroll, or key press cancels an active View Transition immediately.
