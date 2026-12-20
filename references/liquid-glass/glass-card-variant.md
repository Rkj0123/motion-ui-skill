# Glass Quick-Look Card

A narrow binding lens opens into a wider, frosted spine as the source card grows into its quick-look dialog.

Opening the native title trigger increases the spine width, frost and optical bend. Escape or the native close button thins it on the return journey.

```tsx
import { GlassCardVariant } from "@/components/liquid-glass/glass-card-variant";

<GlassCardVariant title="Field notes" description="Along the coast." details={<p>Trail notes</p>} />
```

Keeps the original Card’s media, action, avatar, meta, status, children and quick-look slots, controlled and uncontrolled state, portal and keyboard focus restoration. Without a details slot the closed binding remains visible. This variant does not replace GlassCard.
