"use client";

import { Check, Eye, EyeOff } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type InputHTMLAttributes } from "react";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";
import { GlassLayer, GlassSwap } from "./glass-layer";

export interface GlassPasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChange?: (value: string, isValid: boolean) => void;
  showStrengthMeter?: boolean;
  showCriteria?: boolean;
}

const criteria = [
  { text: "At least 8 characters", test: (s: string) => s.length >= 8 },
  { text: "Contains at least one number", test: (s: string) => /\d/.test(s) },
  { text: "Contains an uppercase letter", test: (s: string) => /[A-Z]/.test(s) },
  { text: "Contains a special symbol", test: (s: string) => /[^A-Za-z0-9]/.test(s) },
];
const strength = ["Empty", "Weak", "Fair", "Good", "Strong"];
const pigment = ["bg-slate-500", "bg-rose-500", "bg-amber-500", "bg-sky-500", "bg-emerald-500"];

export function GlassPasswordInput({
  value, defaultValue, onChange, showStrengthMeter = true, showCriteria = true,
  className, disabled, "aria-describedby": describedBy, ...props
}: GlassPasswordInputProps) {
  const [internal, setInternal] = useState(String(defaultValue ?? ""));
  const [visible, setVisible] = useState(false);
  const password = value ?? internal;
  const passed = criteria.map(c => c.test(password));
  const score = passed.filter(Boolean).length;
  const reduce = useReducedMotion();
  const id = useId();
  const meterVisible = showStrengthMeter && !!password;
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2.5", className)}>
      <div data-glass-host="" className="relative flex items-center rounded-2xl border border-white/25 bg-card px-1.5 py-1 text-foreground shadow-inner focus-within:ring-2 focus-within:ring-ring">
        <GlassLayer material="tinted" pull={false} swell={false} />
        <input {...props} disabled={disabled} type={visible ? "text" : "password"} value={password}
          aria-describedby={[describedBy, meterVisible ? id : undefined].filter(Boolean).join(" ") || undefined}
          className="relative min-w-0 flex-1 bg-transparent px-2 py-1.5 text-base text-foreground outline-none placeholder:text-muted-foreground"
          onChange={event => {
            const next = event.target.value;
            if (value === undefined) setInternal(next);
            onChange?.(next, criteria.every(c => c.test(next)));
          }} />
        <button data-glass-host="" type="button" disabled={disabled} aria-pressed={visible}
          aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(v => !v)}
          className={cn("relative grid size-9 shrink-0 place-items-center rounded-xl border border-white/25 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40",
            visible ? "bg-sky-400/35" : score === criteria.length ? "bg-emerald-500/25" : "bg-muted")}>
          <GlassLayer material="tinted" pull={false} swell={!reduce} pulse={score} />
          <GlassSwap>{visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</GlassSwap>
        </button>
      </div>
      {meterVisible && (
        <div>
          <div aria-hidden="true" className="relative h-2 overflow-hidden rounded-full bg-muted shadow-inner">
            <motion.div className="absolute inset-0 origin-left"
              initial={false} animate={{ scaleX: score / criteria.length }} transition={reduce ? { duration: 0 } : SPRING_LAYOUT}>
              <span data-strength-fill={score} className={cn("block size-full rounded-full", pigment[score])}
                style={{backgroundImage:"linear-gradient(180deg,#ffffff70,transparent 45%,#10233533)",boxShadow:"inset 0 -1px 1px #172b4438"}} />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
              {[0, 1, 2].map(index => <span key={index} className="border-r-2 border-background" />)}
            </div>
          </div>
          <div id={id} role="status" className="mt-1.5 flex justify-between gap-2 text-xs text-muted-foreground">
            <span>Password strength</span><span className="font-semibold text-foreground">{strength[score]}</span>
          </div>
        </div>
      )}
      {showCriteria && !!password && score < criteria.length && (
        <ul className="grid gap-1.5 text-xs text-muted-foreground">
          {criteria.map((criterion, i) => (
            <li key={criterion.text} className="flex items-center gap-2">
              <span aria-hidden="true" className={cn("grid size-3.5 place-items-center rounded-full border border-current/25 shadow-inner", passed[i] && "bg-emerald-500/25 text-foreground")}>
                {passed[i] && <Check className="size-2.5" />}
              </span>
              <span className="sr-only">{passed[i] ? "Met: " : "Required: "}</span>{criterion.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default GlassPasswordInput;
