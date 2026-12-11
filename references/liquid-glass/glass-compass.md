# Glass Compass

A beveled north index moves with the original compass dial rather than floating over a fixed heading.

The actual dial transform, from the fallback heading or a permitted orientation event, carries the crystal north index and leaves the fixed bezel in place.

```tsx
import { GlassCompass } from "@/components/liquid-glass/glass-compass";

<GlassCompass heading={42} />
```

This uses the original sensor listener and iOS permission flow. It does not independently request sensor access. SVG faceting works without WebGL, and the optical layer adds no interpolated rotation.
