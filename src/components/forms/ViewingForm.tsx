"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { CalendarCheck } from "lucide-react";
import { properties } from "@/lib/properties";
import { Consent, FormError, Honeypot, Input, Select, SubmitButton, SuccessPanel, Textarea, useInquiry, type Tone } from "./shared";

const slots = ["Morning", "Afternoon", "Evening"] as const;

export default function ViewingForm({
  propertySlug,
  tone = "light",
  compact = false,
}: {
  propertySlug?: string;
  tone?: Tone;
  compact?: boolean;
}) {
  const { status, error, onSubmit, reset } = useInquiry("viewing");
  const [slot, setSlot] = useState<(typeof slots)[number]>("Afternoon");
  const [mode, setMode] = useState<"In person" | "Video tour">("In person");
  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);

  if (status === "success") {
    return (
      <SuccessPanel
        tone={tone}
        title="Your viewing is requested"
        message="Thank you. A Keystone Crest advisor will confirm your time within two business hours. A copy of your request is on its way to your inbox."
        onReset={reset}
      />
    );
  }

  const chip = (active: boolean) =>
    clsx(
      "flex-1 rounded-full border px-3 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300",
      active
        ? "border-gold bg-gold text-ink"
        : tone === "light"
          ? "border-ink/12 text-ink/70 hover:border-gold"
          : "border-white/15 text-white/70 hover:border-gold"
    );

  return (
    <form onSubmit={(e) => onSubmit(e, { preferredTime: slot, viewingType: mode })} className="relative space-y-3.5" noValidate={false}>
      <Honeypot />
      {propertySlug ? (
        <input type="hidden" name="propertySlug" value={propertySlug} />
      ) : (
        <Select label="Property" name="propertySlug" tone={tone} defaultValue="">
          <option value="">Not sure yet, help me find one</option>
          {properties.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title} · {p.city}, {p.state}
            </option>
          ))}
        </Select>
      )}

      <div className="flex gap-2" role="radiogroup" aria-label="Viewing type">
        {(["In person", "Video tour"] as const).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={chip(mode === m)}>
            {m}
          </button>
        ))}
      </div>

      <div className={clsx("grid gap-3.5", !compact && "sm:grid-cols-2")}>
        <Input label="Full name" name="name" required autoComplete="name" tone={tone} />
        <Input label="Phone" name="phone" type="tel" required autoComplete="tel" tone={tone} />
      </div>
      <Input label="Email" name="email" type="email" required autoComplete="email" tone={tone} />
      <Input label="Preferred date" name="preferredDate" type="date" min={minDate} required tone={tone} />

      <div className="flex gap-2" role="radiogroup" aria-label="Preferred time">
        {slots.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={slot === s} onClick={() => setSlot(s)} className={chip(slot === s)}>
            {s}
          </button>
        ))}
      </div>

      {!compact && <Textarea label="Anything we should know? (optional)" name="message" tone={tone} rows={3} />}

      <label className={clsx("flex items-start gap-3 text-sm", tone === "light" ? "text-ink/75" : "text-white/75")}>
        <input type="checkbox" name="financing" value="yes" className="mt-1 h-4 w-4 accent-[#C6A15B]" />
        Introduce me to a private-banking mortgage advisor
      </label>

      <FormError status={status} error={error} />
      <SubmitButton status={status}>
        <CalendarCheck size={18} /> Request My Private Viewing
      </SubmitButton>
      <Consent tone={tone} />
    </form>
  );
}
