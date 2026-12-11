"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { FileUploadFieldInput } from "../inputs/file-upload-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/file-upload-field-input";
export type GlassFileUploadFieldInputProps = ComponentPropsWithoutRef<typeof FileUploadFieldInput>;

export const GlassFileUploadFieldInput = forwardRef<ComponentRef<typeof FileUploadFieldInput>, GlassFileUploadFieldInputProps>(function GlassFileUploadFieldInput(props, ref) {
  return <FileUploadFieldInput {...props} ref={ref}
      renderDropBadge={(state, content) => <InputFacet part="drop-badge" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit" }}>{content}</InputFacet>} />;
});

export default GlassFileUploadFieldInput;
