import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

const emptyElements = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);

/** Keep native void controls valid when a cloned trigger accepts any element. */
export function decorateNavigationTrigger<P>(child: ReactElement<P>, layer: ReactNode): ReactElement<P> {
  if (typeof child.type === "string" && emptyElements.has(child.type)) return child;
  return cloneElement(child, undefined, <>{layer}{(child.props as {children?: ReactNode}).children}</>);
}

/** Radix Slot must receive its one original element, not a fragment or a second child. */
export function navigationChildren(children: ReactNode, layer: ReactNode, asChild?: boolean) {
  if (!asChild) return <>{layer}{children}</>;
  if (!isValidElement(children)) return children;
  return decorateNavigationTrigger(children, layer);
}
