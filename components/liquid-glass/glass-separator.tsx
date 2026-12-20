"use client"

import { NavigationMaterial } from "./lanes/navigation/material";

import { navigationChildren } from "./lanes/navigation/slot";

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root data-glass-host="" data-nav-optic="edge"
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      )}
      {...props}>{navigationChildren(props.children, <NavigationMaterial kind="edge" signal={orientation} tinted />, props.asChild)}</SeparatorPrimitive.Root>
  )
}

export { Separator }

export default Separator;

export { Separator as GlassSeparator };
