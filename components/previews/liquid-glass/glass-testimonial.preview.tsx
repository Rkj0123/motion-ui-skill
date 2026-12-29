"use client";

import { GlassTestimonial as TestimonialCard } from "@/components/liquid-glass/glass-testimonial";

export function GlassTestimonialPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <TestimonialCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassTestimonialPreview;
