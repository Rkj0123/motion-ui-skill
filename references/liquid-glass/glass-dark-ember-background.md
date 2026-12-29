# Glass Dark Ember

A round glass lens gathers the surrounding color of Dark Ember and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassDarkEmberBackground } from "@/components/liquid-glass/glass-dark-ember-background";

<GlassDarkEmberBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassDarkEmberBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
