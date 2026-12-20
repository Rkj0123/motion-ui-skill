# Glass Swipeable List

Dragging moves the glass row itself to expose the original action rail; the row’s edge changes when a side is committed.

Import `GlassSwipeableList` from `@/components/liquid-glass/glass-swipeable-list`. It retains the [source component’s API](../blocks/swipeable-list.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-swipeable-list.preview.tsx) includes the required composition.

Material reference: [`glass-slide-to-confirm`](./glass-slide-to-confirm.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
