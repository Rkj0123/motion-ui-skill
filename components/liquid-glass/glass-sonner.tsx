"use client";

import "./lanes/feedback/feedback-material.css";
import { cn } from "../../lib/utils";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

export type GlassSonnerProps = ToasterProps;

const GlassSonner = ({ ...props }: GlassSonnerProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      {...props}
      theme={props.theme ?? theme as GlassSonnerProps["theme"]}
      className={cn("toaster group", props.className)}
      toastOptions={{ ...props.toastOptions, classNames: { ...props.toastOptions?.classNames,
        toast: cn("glass-feedback-sonner", props.toastOptions?.classNames?.toast),
        actionButton: cn("glass-feedback-sonner-action", props.toastOptions?.classNames?.actionButton),
        cancelButton: cn("glass-feedback-sonner-action", props.toastOptions?.classNames?.cancelButton),
      } }}
      icons={{
        success: <CircleCheckIcon data-feedback-optic="ink" className="size-4" />,
        info: <InfoIcon data-feedback-optic="ink" className="size-4" />,
        warning: <TriangleAlertIcon data-feedback-optic="ink" className="size-4" />,
        error: <OctagonXIcon data-feedback-optic="ink" className="size-4" />,
        loading: <Loader2Icon data-feedback-optic="ink" className="size-4 animate-spin" />,
        ...props.icons,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
          ...props.style,
        } as React.CSSProperties
      }
    />
  )
}

export { GlassSonner }

export default GlassSonner;
