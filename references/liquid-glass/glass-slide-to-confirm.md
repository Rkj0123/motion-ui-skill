---
title: "Glass Slide To Confirm"
verb: "Drag"
description: "A deliberate slide-to-confirm track whose glass thumb bends the fill and label and springs back if released early."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-slide-to-confirm.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassSlideToConfirm (Drag)

> Drag the glass thumb to the end to confirm one deliberate action; let go early and it springs back.

## Install

```bash
npx motion-ui-skill add glass-slide-to-confirm
```

## Dependencies

- `react`

## Use it for

- High-intent actions that a stray tap must not trigger: send money, authorize payment, unlock, start a shift.
- Mobile-first surfaces where a horizontal drag replaces a confirmation modal.

## Not for

- Easily undone actions: use `GlassButton`.
- Single-tap async actions: use `GlassActionButton`.
- Destructive consequences requiring detailed warning copy: use `GlassDialog` with `alert`.

## Usage

```tsx
"use client";

import { GlassSlideToConfirm } from "@/components/liquid-glass";

export function GlassSlideToConfirmExample() {
  return (
    <GlassSlideToConfirm
      pendingLabel="Sending"
      successLabel="Sent"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1000))}
    >
      Slide to send $240
    </GlassSlideToConfirm>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `string` | — | Instruction text in the track and the slider's accessible name. |
| `onConfirm` | `() => unknown` | — | Required. Runs once the thumb reaches the end; returning a Promise holds pending state. |
| `onConfirmError` | `(error: unknown) => void` | — | Called if `onConfirm` throws; springs the thumb back to start. |
| `pendingLabel` | `string` | — | Label shown beside the spinner while pending. |
| `successLabel` | `string` | — | Label shown beside the checkmark after confirmation. |
| `errorLabel` | `string` | — | Replaces the instruction after a failure until the next drag. |
| `threshold` | `number` | `0.9` | Track fraction (`0`–`1`) past which releasing confirms. |
| `resetAfter` | `number` | `0` | Milliseconds after success before resetting (`0` stays confirmed). |
| `hint` | `boolean` | `true` | Gently nudges the thumb until first interaction. |
| `shimmer` | `boolean` | `true` | Sweeps a light band across the resting instruction label. |
| `icon` | `ReactNode` | chevron | Custom icon rendered inside the thumb. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Track height: 40, 48, 56, or 96 px. |
| `fillClassName` | `string` | `'bg-[#3291FF] text-white'` | Fill and success text/background classes. |
| `fill` | `boolean` | `true` | `false` leaves the track bare until confirmed. |
| `mirror` | `boolean` | `false` | Held thumb rim mirrors colourful neighbours near the track. |
| `disabled` | `boolean` | `false` | Dims the track and ignores pointer/keyboard input. |
| `className` | `string` | — | Width and positioning classes. |

## Accessibility

- Exposes `role="slider"` with `aria-valuenow` tracking the drag progress.
- Supports arrow keys (tenths), Page Up/Down (quarters), Home, End (confirm), and holding Space or Enter to glide to completion.
- Preserves vertical page scrolling on touch devices and switches states cleanly under `prefers-reduced-motion`.
