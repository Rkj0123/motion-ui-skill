"use client";

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";

const COLS = 13;
const ROWS = 11;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

const questions = [
  {
    value: "refraction",
    question: "How does the glass bend the page?",
    answer:
      "A WebGL2 layer snapshots the DOM behind each surface and refracts it through a smooth height profile at the rim.",
  },
  {
    value: "fallback",
    question: "What happens without WebGL2?",
    answer:
      "Every component falls back to layered CSS backdrop-blur and translucent borders with no layout shift.",
  },
  {
    value: "motion",
    question: "Does it respect reduced motion?",
    answer:
      "Springs settle immediately and sweeps turn directly when prefers-reduced-motion is active.",
  },
];

export function GlassAccordionPreview() {
  return (
    <div className="relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl items-center justify-center px-3 py-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
      >
        <div className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span
              key={i}
              className="relative size-10"
              style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-black/15 dark:bg-white/15" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/15 dark:bg-white/15" />
            </span>
          ))}
        </div>
      </div>

      <GlassAccordion
        variant="tiles"
        defaultValue={["refraction"]}
        className="w-full max-w-md"
      >
        {questions.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.answer}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  );
}

export default GlassAccordionPreview;
