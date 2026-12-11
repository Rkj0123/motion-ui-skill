# Glass Smooth Scroll

A small lens reports page progress without intercepting native wheel or touch input; reduced motion leaves the source’s native scrolling path in place.

Import `GlassSmoothScroll` from `@/components/liquid-glass/glass-smooth-scroll`. It retains the [source component’s API](../craft/smooth-scroll.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-smooth-scroll.preview.tsx) includes the required composition.

Material reference: [`glass-tabs`](./glass-tabs.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
