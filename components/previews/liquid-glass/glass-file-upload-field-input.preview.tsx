"use client";

import { GlassFileUploadFieldInput as FileUploadFieldInput } from "../../liquid-glass/glass-file-upload-field-input";

export function GlassFileUploadFieldInputPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <FileUploadFieldInput />
    </div>
  );
}