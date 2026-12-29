import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

export function withMark(children: ReactNode, mark: ReactNode, asChild?: boolean): ReactNode {
  if (!asChild) return <>{mark}{children}</>;
  const child = Children.only(children);
  if (!isValidElement(child)) return child;
  const element = child as ReactElement<{children?: ReactNode}>;
  if (typeof element.type === "string" && /^(input|img|br|hr|area|base|col|embed|link|meta|source|track|wbr)$/.test(element.type)) return element;
  return cloneElement(element, {}, <>{mark}{element.props.children}</>);
}
