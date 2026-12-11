"use client";

import { GlassNewsletterForm as NewsletterForm } from "../../liquid-glass/glass-newsletter-form";

export function GlassNewsletterFormPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <NewsletterForm />
    </div>
  );
}