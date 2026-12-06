---
title: "Glass Range Slider"
verb: "Slide"
description: "A range slider whose frosted pill thumb opens into a wide clear refracting lens while held or dragged."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-range-slider.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# RangeSlider (Slide)

> A range slider with a liquid glass thumb that opens into a wide refracting lens while held.

## Install

```bash
npx motion-ui-skill add glass-range-slider
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Picking a continuous numeric value: volume, brightness, opacity, playback scrubbing.

## Not for

- Exact numeric entry where typing is faster: use a numeric text input.
- Deliberate action confirmation: use `GlassSlideToConfirm`.

## Usage

```tsx
"use client";

import { useState } from "react";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";

export function GlassRangeSliderExample() {
  const [brightness, setBrightness] = useState(50);
  return (
    <RangeSlider
      label="Brightness"
      value={brightness}
      onChange={setBrightness}
      startIcon="moon"
      endIcon="sun"
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `number` | `50` | Controlled numeric value. |
| `onChange` | `(value: number) => void` | — | Fired when the slider value changes. |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Range bounds and step increment. |
| `label` | `string` | `'Volume'` | Visible and accessible field label (`""` hides it). |
| `name` | `string` | — | Form submission field name. |
| `showValue` | `boolean` | `true` | Displays the current numeric value next to the label. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Track height: 8, 12, 18, or 26 px. |
| `startIcon` / `endIcon` | `IconName \| 'none'` | `'none'` | Built-in icons at either end of the track. |
| `color` | `string` | `'#3291FF'` | Filled track colour (hex, `rgb()`, or named colour). |
| `theme` | `'light' \| 'dark'` | — | Overrides inherited page theme (`data-theme` / `.dark`). |
| `restFrost` | `number` | `1` | Thumb appearance at rest (`1` frosted white pill, `0` clear glass). |
| `refraction` | `number` | `37` | Optical refraction strength. |
| `dispersion` / `rimIntensity` / `magnification` | `number` | `0.12` / `0.55` / `0` | Chromatic fringing, rim highlight, and lens zoom. |
| `motionStretch` / `motionSmoothing` | `number` | `3` / `30` | Velocity-driven squash/stretch and spring stiffness. |
| `pressSpeed` / `pressBounce` | `number` | `16` / `0.4` | Spring speed and bounce for opening/closing the lens. |

## Accessibility

- Built on UI SDK's slider primitive with native range keyboard controls (Arrow keys, Home, End, Page Up/Down).
- Labelled by `label` and skips spring animations when `prefers-reduced-motion` is active.
