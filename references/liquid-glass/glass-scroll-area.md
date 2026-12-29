# Glass Scroll area

The actual scrollbar thumb is a small beveled lens; it travels and scales with the measured scroll position without taking over the viewport.

Import `GlassScrollArea` from `@/components/liquid-glass/glass-scroll-area`. It retains the [source component’s API](../motion/scroll-area.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-scroll-area.preview.tsx) includes the required composition.

Material reference: [`glass-slide-to-confirm`](./glass-slide-to-confirm.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
