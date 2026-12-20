# Glass Tooltip

The focused or hovered trigger and its portalled tooltip use independent optics, keeping delayed dismissal and measured placement intact.

Import `GlassTooltip` from `@/components/liquid-glass/glass-tooltip`. It retains the [source component’s API](../motion/tooltip.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-tooltip.preview.tsx) includes the required composition.

Material reference: [`glass-popover`](./glass-popover.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
