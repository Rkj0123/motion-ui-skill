// Liquid Glass — glass components (React 19 + Tailwind CSS v4), drawn by one dependency-free engine.
// GlassButton and GlassTabs take their behaviour from UI SDK (@ui-sdk/core, @ui-sdk/react).
// Copy the whole `liquid-glass/` folder, or install with the shadcn CLI (see README).
//
//   GlassButton        press   — swells under the pointer, bends the page behind it
//   GlassActionButton  merge   — its arrow is a droplet that melts in when pressed, and stays
//   GlassTabs          travel  — the selection travels as a magnifying lens
//   GlassBadge         flow    — text flows through the glass
//   GlassSlideToConfirm drag  — drag the glass thumb to the end to confirm
//   GlassCard          hold    — a card of glass: holds your content, its rim bends what slides behind
//   GlassButtonGroup   share   — related actions share one body of glass
export { GlassButton, type GlassButtonProps, type GlassButtonSize } from './glass-button'
export { GlassActionButton, type GlassActionButtonProps, type GlassActionState, type GlassActionSweep } from './glass-action-button'
export { GlassTabs, type GlassTabsProps, type GlassTabOption } from './glass-tabs'
export { GlassBadge, type GlassBadgeProps } from './glass-badge'
export { GlassSlideToConfirm, type GlassSlideToConfirmProps, type GlassSlideState, type GlassSlideSize } from './glass-slide-to-confirm'
export { GlassCard, type GlassCardProps } from './glass-card'
export { GlassTiltCard, type GlassTiltCardProps } from './glass-tilt-card'
export { GlassAnimatedBadge, type GlassAnimatedBadgeProps } from './glass-animated-badge'
export {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
  type GlassButtonGroupProps,
  type GlassButtonGroupItemProps,
  type GlassButtonGroupSize,
  type GlassButtonGroupOrientation,
} from './glass-button-group'
// Building blocks: GlassLens puts the travelling lens on your own tabs (Radix Tabs, a radiogroup).
export { GlassLens, type GlassLensProps } from './glass-lens'
// GlassPopup makes a popup (a select's list, a menu, a popover) one body with the control that opens it: on a neck (`stretch`), over the control (`morph`) or grown out of it (`grow`).
export { GlassPopupAnchor, GlassPopupSurface, GlassPopupText, useGlassPopup, type GlassPopup, type GlassPopupFrom, type GlassPopupOpening } from './glass-popup'
// The page's tempo: `default` (each motion at the time it was made with) or `quick` (Emil Kowalski's timings); a component's `tempo` prop overrides it.
export { setGlassTempo, glassTempo, QUICK, type GlassTempo } from './engine'
export { GlassLayer, GlassStyles, GlassSwap, GlassReveal, GLASS_REVEAL, followGlass, GLASS_CSS, useGlassTempo, type GlassLayerProps, type GlassMaterial, type GlassDroplet, type GlassOptics } from './glass-layer'

export { GlassArcBandsBackground, type GlassArcBandsBackgroundProps } from "./glass-arc-bands-background";
export { GlassAuroraBackground, type GlassAuroraBackgroundProps } from "./glass-aurora-background";
export { GlassCherryPetalBackground, type GlassCherryPetalBackgroundProps } from "./glass-cherry-petal-background";
export { GlassCoralGlowBackground, type GlassCoralGlowBackgroundProps } from "./glass-coral-glow-background";
export { GlassDarkArcBandsBackground, type GlassDarkArcBandsBackgroundProps } from "./glass-dark-arc-bands-background";
export { GlassDarkAuroraBackground, type GlassDarkAuroraBackgroundProps } from "./glass-dark-aurora-background";
export { GlassDarkCarbonSpotlightBackground, type GlassDarkCarbonSpotlightBackgroundProps } from "./glass-dark-carbon-spotlight-background";
export { GlassDarkEmberBackground, type GlassDarkEmberBackgroundProps } from "./glass-dark-ember-background";
export { GlassDarkInkFieldBackground, type GlassDarkInkFieldBackgroundProps } from "./glass-dark-ink-field-background";
export { GlassDarkMidnightMeshBackground, type GlassDarkMidnightMeshBackgroundProps } from "./glass-dark-midnight-mesh-background";
export { GlassDarkRoseNoirBackground, type GlassDarkRoseNoirBackgroundProps } from "./glass-dark-rose-noir-background";
export { GlassDarkTealDepthBackground, type GlassDarkTealDepthBackgroundProps } from "./glass-dark-teal-depth-background";
export { GlassDiagonalBoxPattern, type GlassDiagonalBoxPatternProps } from "./glass-diagonal-box-pattern";
export { GlassDotGridPattern, type GlassDotGridPatternProps } from "./glass-dot-grid-pattern";
export { GlassFineGrainPattern, type GlassFineGrainPatternProps } from "./glass-fine-grain-pattern";
export { GlassFrostMeshBackground, type GlassFrostMeshBackgroundProps } from "./glass-frost-mesh-background";
export { GlassGraphPaperPattern, type GlassGraphPaperPatternProps } from "./glass-graph-paper-pattern";
export { GlassHalftonePopBackground, type GlassHalftonePopBackgroundProps } from "./glass-halftone-pop-background";
export { GlassHoneyEmberBackground, type GlassHoneyEmberBackgroundProps } from "./glass-honey-ember-background";
export { GlassInkWashBackground, type GlassInkWashBackgroundProps } from "./glass-ink-wash-background";
export { GlassLineGridPattern, type GlassLineGridPatternProps } from "./glass-line-grid-pattern";
export { GlassLinenWeaveBackground, type GlassLinenWeaveBackgroundProps } from "./glass-linen-weave-background";
export { GlassMintLagoonBackground, type GlassMintLagoonBackgroundProps } from "./glass-mint-lagoon-background";
export { GlassPaperFoldBackground, type GlassPaperFoldBackgroundProps } from "./glass-paper-fold-background";
export { GlassRainPrismBackground, type GlassRainPrismBackgroundProps } from "./glass-rain-prism-background";
export { GlassReverseDiagonalBoxPattern, type GlassReverseDiagonalBoxPatternProps } from "./glass-reverse-diagonal-box-pattern";
export { GlassSandDriftBackground, type GlassSandDriftBackgroundProps } from "./glass-sand-drift-background";
export { GlassSoftSpotlightBackground, type GlassSoftSpotlightBackgroundProps } from "./glass-soft-spotlight-background";
export { GlassSunriseHorizonBackground, type GlassSunriseHorizonBackgroundProps } from "./glass-sunrise-horizon-background";
export { GlassSunsetBloomBackground, type GlassSunsetBloomBackgroundProps } from "./glass-sunset-bloom-background";
export { GlassTerrazzoFragmentBackground, type GlassTerrazzoFragmentBackgroundProps } from "./glass-terrazzo-fragment-background";
export { GlassTropicalTideBackground, type GlassTropicalTideBackgroundProps } from "./glass-tropical-tide-background";

export * from "./catalogue-exports";
