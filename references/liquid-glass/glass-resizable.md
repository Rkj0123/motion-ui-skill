# Glass Resizable

The Radix-style resize handle receives a thin refracting seam, with a second small grip only when requested; keyboard sizing remains on the primitive.

Import `GlassResizable` from `@/components/liquid-glass/glass-resizable`. It retains the [source component’s API](../motion/resizable.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-resizable.preview.tsx) includes the required composition.

Material reference: [`glass-slide-to-confirm`](./glass-slide-to-confirm.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
