# Glass Shooting Stars

A telescope objective follows a summoned shooting star’s launch point and briefly swells around that part of the night sky.

Click or tap launches the source meteor and places the glass objective over its origin; Enter or Space on the focused sky launches at center.

```tsx
import { GlassShootingStars } from "@/components/liquid-glass/glass-shooting-stars";

<GlassShootingStars starCount={90} interval={2500} tabIndex={0} aria-label="Launch a shooting star" />
```

The native sky still draws its stars, nebula, parallax, trails and optional embers. The objective ignores clicks when clickToSpawn is false or the sky is paused. Reduced motion suppresses launches. Foreground children remain above the decorative lens.
