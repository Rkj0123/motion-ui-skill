"use client";

import { type ComponentPropsWithRef } from "react";
import { ShortcutRecorder } from "../motion/shortcut-recorder";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/shortcut-recorder";
export type GlassShortcutRecorderProps = ComponentPropsWithRef<typeof ShortcutRecorder>;

export function GlassShortcutRecorder(props: GlassShortcutRecorderProps) {
  return <ShortcutRecorder {...props}
      renderCaptureRail={state => <InputFacet part="key-capture" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 7, bottom: 1, width: "auto", height: state ? 4 : 2 }} />} />;
}

export default GlassShortcutRecorder;
