"use client";

import "./lanes/feedback/feedback-material.css";
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function GlassSpinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon data-feedback-optic="ink"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { GlassSpinner }

export default GlassSpinner;
