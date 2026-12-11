# Glass Speed Warp

Stars bend around the center of a convex observation window, with a separated blue edge at higher warp speeds.

The source depth projection feeds a radial lens; velocity increases its center magnification and a faint spectral offset follows streaks inside the aperture.

```tsx
import { GlassSpeedWarp } from "@/components/liquid-glass/glass-speed-warp";

<GlassSpeedWarp speed={16} starCount={480} />
```

The original speed, star count, pause and children props are preserved. A single 2D pass projects stars and applies refraction; no WebGL or extra framebuffer is required. Pause and reduced motion retain a still field. The frame loop stops offscreen and in a hidden document.
