"use client";

import { type ComponentPropsWithRef } from "react";
import { FileDropzone } from "../motion/file-dropzone";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/file-dropzone";
export type GlassFileDropzoneProps = ComponentPropsWithRef<typeof FileDropzone>;

export function GlassFileDropzone(props: GlassFileDropzoneProps) {
  return <FileDropzone {...props}
      renderDropSurface={state => <InputFacet part="drop-table" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassFileDropzone;
