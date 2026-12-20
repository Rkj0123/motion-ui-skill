# Glass Cursor Follower

A small refracting lens tracks the pointer spring and disappears with the original cursor follower, never intercepting page events.

Import `GlassCursorFollower` from `@/components/liquid-glass/glass-cursor-follower`. It retains the [source component’s API](../craft/cursor-follower.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-cursor-follower.preview.tsx) includes the required composition.

Material reference: [`glass-card`](./glass-card.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
