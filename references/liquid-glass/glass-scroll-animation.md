# Glass Scroll Animation

A small lens tracks the shared scroll progress for native or smoothed scrolling, in the page or a contained scroller.

Import `GlassScrollAnimation` from `@/components/liquid-glass/glass-scroll-animation`. It retains the [source component’s API](../motion/scroll-animation.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-scroll-animation.preview.tsx) includes the required composition.

Material reference: [`glass-tabs`](./glass-tabs.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
