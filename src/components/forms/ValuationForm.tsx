"use client";

import { TrendingUp } from "lucide-react";
import { Consent, FormError, Honeypot, Input, Select, SubmitButton, SuccessPanel, Textarea, useInquiry, type Tone } from "./shared";

export default function ValuationForm({ tone = "light", compact = false }: { tone?: Tone; compact?: boolean }) {
  const { status, error, onSubmit, reset } = useInquiry("valuation");

  if (status === "success") {
    return (
      <SuccessPanel
        tone={tone}
        title="Valuation requested"
        message="Thank you. A senior advisor is preparing your confidential market valuation and will contact you within one business day."
        onReset={reset}
      />
    );
  }

  return (
    <form onSubmit={(e) => onSubmit(e)} className="relative space-y-3.5">
      <Honeypot />
      <Input label="Property address" name="address" required autoComplete="street-address" tone={tone} />
      {!compact && (
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Input label="City & state" name="city" required tone={tone} />
          <Select label="Property type" name="propertyType" tone={tone} defaultValue="Single-family home">
            <option>Single-family home</option>
            <option>Estate</option>
            <option>Condo / Penthouse</option>
            <option>Townhouse</option>
            <option>Waterfront</option>
            <option>Land / Vineyard</option>
          </Select>
        </div>
      )}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Input label="Full name" name="name" required autoComplete="name" tone={tone} />
        <Input label="Phone" name="phone" type="tel" required autoComplete="tel" tone={tone} />
      </div>
      <Input label="Email" name="email" type="email" required autoComplete="email" tone={tone} />
      {!compact && (
        <>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Select label="Bedrooms" name="beds" tone={tone} defaultValue="4">
              {["1", "2", "3", "4", "5", "6", "7+"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </Select>
            <Select label="When are you looking to sell?" name="timeline" tone={tone} defaultValue="Within 3 months">
              <option>As soon as possible</option>
              <option>Within 3 months</option>
              <option>3 – 6 months</option>
              <option>6 – 12 months</option>
              <option>Just curious about value</option>
            </Select>
          </div>
          <Textarea label="Recent upgrades or notes (optional)" name="message" tone={tone} rows={3} />
        </>
      )}
      <FormError status={status} error={error} />
      <SubmitButton status={status}>
        <TrendingUp size={18} /> Get My Free Valuation
      </SubmitButton>
      <Consent tone={tone} />
    </form>
  );
}
