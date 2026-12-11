"use client";

import { type ComponentPropsWithRef } from "react";
import FileInput from "../craft/file-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/file-input";
export type GlassFileInputProps = ComponentPropsWithRef<typeof FileInput>;

export function GlassFileInput(props: GlassFileInputProps) {
  return <FileInput {...props}
      renderFileState={state => <InputFacet part="file-tray" material="tinted" finish={state === "error" ? "invalid" : state === "success" ? "good" : state === "loading" ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 4, width: "auto", height: 4, left: 12, right: 12 }} />} />;
}

export default GlassFileInput;
