---
title: "Glass Toaster"
verb: "Arrive"
description: "Stacked liquid glass toast notifications whose arrival gently pulls the page before settling into an expandable pile."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-toaster.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassToaster (Arrive)

> News that arrives on the page: toasts emerge from a subtle page gather, stack cleanly, and expand into a clearable list.

## Install

```bash
npx motion-ui-skill add glass-toaster
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`
- `react-dom`

## Use it for

- Transient feedback or single-step recovery: saved, copied, sent, archived with Undo.
- Async progress updates via `toast.promise(...)` that transition in place from loading to result.

## Not for

- Blocking decisions that require confirmation: use `GlassDialog` with `alert`.
- Inline form validation errors that need to stay visible beside an input.

## Usage

```tsx
"use client";

import { GlassButton } from "@/components/liquid-glass";
import {
  createToaster,
  GlassToaster,
} from "@/components/liquid-glass/glass-toast";

const demoToast = createToaster();

export function GlassToasterExample() {
  return (
    <div>
      <GlassButton onClick={() => demoToast.success("Changes saved")}>
        Notify
      </GlassButton>
      <GlassToaster toaster={demoToast} side="bottom" align="end" />
    </div>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `toaster` | `Toaster` | global | Isolated queue created by `createToaster()`. |
| `side` / `align` | `'top' \| 'bottom'` / `'start' \| 'center' \| 'end'` | `'top'` / `'end'` | Viewport corner or edge where the stack anchors. |
| `gather` | `boolean` | `true` | Pulls the page subtly toward the arriving toast (`false` disables gather). |
| `maxVisible` / `expanded` | `number` / `boolean` | `3` / `false` | Maximum stacked toasts visible at once and whether the list stays expanded. |
| `title` / `labels` | `ReactNode` / `{ less?: string; clear?: string }` | — | Header title and button labels when the stack is expanded. |
| `offset` | `number` | `16` | Viewport edge offset in px. |
| `shortcut` / `aria-label` | `string \| null` / `string` | `'F6'` / `'Notifications'` | Keyboard shortcut to focus the toast region and landmark name. |
| `tint` / `blur` / `optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Glass tint opacity, blur radius, and optical overrides. |
| `children` | `(toast, item) => ReactNode` | — | Custom renderer using `GlassToast`, `GlassToastTitle`, `GlassToastDescription`, `GlassToastAction`, and `GlassToastClose`. |

## Accessibility

- Uses polite and assertive ARIA live announcements (`toast.error` interrupts immediately) without stealing focus.
- `F6` moves focus to and from the stack; pauses auto-dismiss timers while hovered, focused, or hidden.
- Disables gather and swipe transitions gracefully under `prefers-reduced-motion`.
