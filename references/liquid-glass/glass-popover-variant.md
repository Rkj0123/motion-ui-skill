# Glass Anchored Popover

A lens anchors the trigger while the content surface appears through the original goo-shaped clip; both follow the current open state.

Import `GlassPopoverVariant` from `@/components/liquid-glass/glass-popover-variant`. It retains the [source component’s API](../motion/popover.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-popover-variant.preview.tsx) includes the required composition.

Material reference: [`glass-popover`](./glass-popover.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
