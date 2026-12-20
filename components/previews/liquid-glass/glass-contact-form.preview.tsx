"use client";

import { GlassContactForm as ContactForm } from "../../liquid-glass/glass-contact-form";

export function GlassContactFormPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <ContactForm />
    </div>
  );
}