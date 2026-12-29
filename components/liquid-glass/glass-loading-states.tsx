"use client";

import { AgentProgress } from "./lanes/agents/loading-states/agent-progress";
export {
  AgentProgress,
  type AgentProgressProps,
} from "@/components/liquid-glass/lanes/agents/loading-states/agent-progress";
export {
  ReasoningText,
  type ReasoningTextProps,
  type ReasoningTextVariant,
} from "@/components/liquid-glass/lanes/agents/loading-states/reasoning-text";
export {
  ThinkingShimmer,
  type ThinkingShimmerProps,
} from "@/components/liquid-glass/lanes/agents/loading-states/thinking-shimmer";

export { AgentProgress as GlassLoadingStates };
export type GlassLoadingStatesProps = import("react").ComponentProps<typeof AgentProgress>;
