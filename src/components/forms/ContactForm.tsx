"use client";

import { Send } from "lucide-react";
import { Consent, FormError, Honeypot, Input, Select, SubmitButton, SuccessPanel, Textarea, useInquiry, type Tone } from "./shared";

export default function ContactForm({ tone = "light" }: { tone?: Tone }) {
  const { status, error, onSubmit, reset } = useInquiry("contact");

  if (status === "success") {
    return (
      <SuccessPanel
        tone={tone}
        title="Message received"
        message="Thank you for reaching out. The right advisor for your inquiry will be in touch within one business day, often much sooner."
        onReset={reset}
      />
    );
  }

  return (
    <form onSubmit={(e) => onSubmit(e)} className="relative space-y-3.5">
      <Honeypot />
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Input label="Full name" name="name" required autoComplete="name" tone={tone} />
        <Input label="Email" name="email" type="email" required autoComplete="email" tone={tone} />
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Input label="Phone" name="phone" type="tel" autoComplete="tel" tone={tone} />
        <Select label="I'm interested in" name="interest" required tone={tone} defaultValue="Buying">
          <option>Buying</option>
          <option>Selling</option>
          <option>Buying and selling</option>
          <option>Relocation</option>
          <option>Investment property</option>
          <option>Something else</option>
        </Select>
      </div>
      <Select label="Budget" name="budget" tone={tone} defaultValue="">
        <option value="">Prefer not to say</option>
        <option>Under $2M</option>
        <option>$2M – $5M</option>
        <option>$5M – $10M</option>
        <option>$10M – $20M</option>
        <option>$20M+</option>
      </Select>
      <Textarea label="How can we help?" name="message" required tone={tone} rows={5} />
      <FormError status={status} error={error} />
      <SubmitButton status={status}>
        <Send size={17} /> Send Message
      </SubmitButton>
      <Consent tone={tone} />
    </form>
  );
}
