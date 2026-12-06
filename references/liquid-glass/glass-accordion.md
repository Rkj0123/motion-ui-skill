---
title: "Glass Accordion"
verb: "Part"
description: "Glass pills that morph into cards or a stack of glass tiles that part smoothly to reveal each section."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-accordion.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassAccordion (Part)

> Pills that open into cards or glass tiles that part to let one section open.

## Install

```bash
npx motion-ui-skill add glass-accordion
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Feature walkthroughs or sequential highlights (`variant="pills"`) with optional step controls.
- FAQs, settings groups, or collapsible details (`variant="tiles"`).

## Not for

- Switching active views where one panel must always stay selected: use `GlassTabs`.
- Command menus or form pickers: use `GlassMenu` or `GlassSelect`.
- Essential copy that users should never have to click to read.

## Usage

```tsx
"use client";

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";

export function GlassAccordionExample() {
  return (
    <GlassAccordion variant="tiles" defaultValue={["optics"]}>
      <GlassAccordionItem value="optics">
        <GlassAccordionTrigger>How does the glass bend?</GlassAccordionTrigger>
        <GlassAccordionContent>
          WebGL2 samples the DOM beneath each tile and refracts it along the rim.
        </GlassAccordionContent>
      </GlassAccordionItem>
    </GlassAccordion>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'pills' \| 'tiles'` | `'pills'` | Morphing pill-to-card list or parting FAQ tiles. |
| `value` / `defaultValue` / `onValueChange` | `string[]` / `string[]` / `(value: string[]) => void` | — | Controlled or uncontrolled list of open item values. |
| `multiple` | `boolean` | `false` | Allows multiple items to remain open simultaneously. |
| `collapsible` | `boolean` | `true` | Allows closing the currently open item. |
| `disabled` | `boolean` | `false` | Disables interaction across the accordion (or single `GlassAccordionItem`). |
| `bounce` | `boolean` | `true` | Tiles variant: overshoots height slightly on spring settle. |
| `tempo` | `'default' \| 'quick'` | `'default'` | Opening/spring speed (`quick` targets 250–300 ms). |
| `tint` / `blur` / `optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Glass surface tint, blur radius, and optical overrides. |
| `keepMounted` / `hiddenUntilFound` | `boolean` | `false` | Keeps closed panels mounted and discoverable via browser Find. |
| `controller` | `AccordionController` | — | External controller from `createAccordionController()`. |

## Accessibility

- Each trigger is a `<button>` inside a heading (`h3`) with `aria-expanded` and `aria-controls`.
- Supports keyboard navigation, Escape closure in pills mode, and instant resizing under `prefers-reduced-motion`.
