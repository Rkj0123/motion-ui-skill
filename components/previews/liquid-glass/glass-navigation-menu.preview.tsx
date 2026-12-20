"use client";

import { useState } from "react";
import { GlassNavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/liquid-glass/glass-navigation-menu";

export function GlassNavigationMenuPreview() {
  const [section, setSection] = useState("Survey notebook");
  return <div className="relative w-full min-w-0 max-w-md space-y-5 rounded-2xl border border-border bg-card p-3 text-card-foreground">
    <GlassNavigationMenu aria-label="Notebook sections" viewport={false}>
      <NavigationMenuList>
        {Object.entries({ Atlas: ["River crossings", "Ridge lines"], Fieldwork: ["Waypoints", "Specimens"] }).map(([tab, sections]) => <NavigationMenuItem key={tab}>
          <NavigationMenuTrigger>{tab}</NavigationMenuTrigger>
          <NavigationMenuContent className="z-10 w-40 rounded-lg bg-popover p-1 text-popover-foreground">
            {sections.map(label => <NavigationMenuLink key={label} asChild>
              <button type="button" className="block w-full rounded-md px-2 py-2 text-left text-sm focus-visible:outline" onClick={() => setSection(label)}>{label}</button>
            </NavigationMenuLink>)}
          </NavigationMenuContent>
        </NavigationMenuItem>)}
      </NavigationMenuList>
    </GlassNavigationMenu>
    <p aria-live="polite" className="border-t border-border px-1 pt-3 font-serif text-2xl">{section}</p>
  </div>;
}
export default GlassNavigationMenuPreview;
