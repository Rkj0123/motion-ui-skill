"use client";
import { useId,type ReactNode } from "react";
import { InkFacet } from "./ink-facet";
import styles from "./ink-facet.module.css";
export function TypeSpecimen({title,actions,children}:{title:string;actions?:ReactNode;children:ReactNode}){
  const id=useId();
  return <section data-ink-stage="" aria-labelledby={id} className="relative isolate mx-auto w-full min-w-0 max-w-lg rounded-2xl border border-border bg-background p-3 text-foreground sm:p-5">
    <h3 className="mb-2 text-xs font-medium text-muted-foreground" id={id}>{title}</h3>
    <div className="relative isolate grid min-h-20 min-w-0 items-center break-words py-2">
      <span aria-hidden="true" className={styles.registrationLine} data-line="cyan"/>
      <span aria-hidden="true" className={styles.registrationLine} data-line="ochre"/>
      {children}
    </div>
    {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
  </section>;
}
export function TypeKey({children,onClick,pressed}:{children:ReactNode;onClick:()=>void;pressed?:boolean}){
  return <button type="button" aria-pressed={pressed} onClick={onClick} data-motion-ink-site="relative"
    className="relative isolate rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2">
    <InkFacet part="specimen-key" cut="seal" engaged={pressed} response={pressed}/>{children}</button>
}
