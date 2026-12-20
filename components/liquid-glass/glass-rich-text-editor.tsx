"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { RichTextEditor } from "../motion/rich-text-editor";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/rich-text-editor";
export type GlassRichTextEditorProps = ComponentPropsWithoutRef<typeof RichTextEditor>;

export const GlassRichTextEditor = forwardRef<ComponentRef<typeof RichTextEditor>, GlassRichTextEditorProps>(function GlassRichTextEditor(props, ref) {
  return <RichTextEditor {...props} ref={ref}
      renderToolbarSurface={state => <InputFacet part="formatting-tray" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />}
      renderCommandSurface={state => <InputFacet part="slash-tray" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />}
      renderEditorStatus={state => <InputFacet part="editor-baseline" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 8, bottom: 1, width: "auto", height: 3 }} />} />;
});

export default GlassRichTextEditor;
