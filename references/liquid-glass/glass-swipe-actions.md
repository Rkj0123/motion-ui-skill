# Glass Swipe actions

A glass row peels aside to uncover the original actions. The revealed action glyph retains its own lens during a full-width commit.

Import `GlassSwipeActions` from `@/components/liquid-glass/glass-swipe-actions`. It retains the [source component’s API](../motion/swipe-actions.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-swipe-actions.preview.tsx) includes the required composition.

Material reference: [`glass-slide-to-confirm`](./glass-slide-to-confirm.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
