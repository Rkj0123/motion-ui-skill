"use client";

import { cloneElement, isValidElement, type ReactNode } from "react";

/** Keep the one child Radix Slot expects. The child's own ref, events, text and ARIA stay intact. */
export function withFace(children: ReactNode, asChild: boolean | undefined, face: ReactNode) {
  if (asChild && isValidElement<{ children?: ReactNode }>(children)) {
    return cloneElement(children, undefined, face, children.props.children);
  }
  return <>{face}{children}</>;
}
