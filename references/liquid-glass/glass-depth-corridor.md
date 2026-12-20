# Glass Depth Corridor

A layered perspective carousel brings the selected plate into clear focus while neighboring plates recede into frost.

Next, previous, a layer control or an arrow key moves the focal plane: the arriving plate resolves an optical bezel and its neighbors recede and frost.

```tsx
import { GlassDepthCorridor } from "@/components/liquid-glass/glass-depth-corridor";

<GlassDepthCorridor layers={[{ id: "coast", title: "Coast", content: "Shore notes" }, { id: "ridge", title: "Ridge", content: "Trail notes" }]} />
```

The active index can be controlled or left internal. Keyboard arrows operate on the focused region; buttons have names, and inactive content cannot receive focus. Reduced motion removes interpolation and parallax. Only the front plate allocates a glass layer.
