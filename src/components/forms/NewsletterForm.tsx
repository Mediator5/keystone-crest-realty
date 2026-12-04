"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Honeypot, useInquiry } from "./shared";

export default function NewsletterForm() {
  const { status, error, onSubmit } = useInquiry("newsletter");

  if (status === "success") {
    return (
      <p className="flex items-center gap-3 text-sm text-gold-soft" role="status">
        <Check size={18} /> You&apos;re on the list. Private previews will arrive in your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={(e) => onSubmit(e)} className="relative">
      <Honeypot />
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-5 transition-colors focus-within:border-gold">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
        />
        <button type="submit" disabled={status === "submitting"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition hover:bg-gold-soft" aria-label="Subscribe">
          {status === "submitting" ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
        </button>
      </div>
      {status === "error" && <p className="mt-2 text-xs text-rose">{error}</p>}
    </form>
  );
}
