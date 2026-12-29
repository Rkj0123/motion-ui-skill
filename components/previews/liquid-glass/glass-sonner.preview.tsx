"use client";

import { useEffect, useId, useRef } from "react";
import { toast } from "sonner";
import { GlassSonner } from "../../liquid-glass/glass-sonner";

export function GlassSonnerPreview() {
  const toasterId = useId();
  const id = useRef<string | number>(undefined);
  useEffect(() => () => { if (id.current !== undefined) toast.dismiss(id.current); }, []);
  return (
    <div className="relative isolate grid min-h-52 w-full place-items-center overflow-hidden rounded-2xl bg-background [transform:translateZ(0)]">
      <button type="button" data-feedback-optic="key" className="rounded-full bg-slate-700 px-4 py-2 text-sm text-white"
        onClick={() => { id.current = toast.success("Changes saved", { id: toasterId + "-saved", toasterId }); }}>
        Save changes
      </button>
      <GlassSonner id={toasterId} position="bottom-center" closeButton />
    </div>
  );
}
export default GlassSonnerPreview;
