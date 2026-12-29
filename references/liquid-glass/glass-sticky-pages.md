# Glass Sticky Pages

The pinned pages each carry a slightly beveled edge as the next page scrolls across. The source’s stacking order and native scrolling are unchanged.

Import `GlassStickyPages` from `@/components/liquid-glass/glass-sticky-pages`. It retains the [source component’s API](../craft/sticky-pages.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-sticky-pages.preview.tsx) includes the required composition.

Material reference: [`glass-card`](./glass-card.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
