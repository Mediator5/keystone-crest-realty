"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Check, Loader2 } from "lucide-react";
import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

export type Tone = "light" | "dark";
export type Status = "idle" | "submitting" | "success" | "error";

/** Posts a form to /api/inquiry and tracks status. */
export function useInquiry(type: "viewing" | "contact" | "valuation" | "newsletter") {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>, extra: Record<string, unknown> = {}) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, unknown> = { type, ...extra };
    new FormData(form).forEach((v, k) => {
      data[k] = typeof v === "string" ? v : "";
    });
    data.pageUrl = window.location.href;
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again or call us directly.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return { status, error, onSubmit, reset: () => setStatus("idle") };
}

const base = (tone: Tone) =>
  clsx(
    "peer w-full rounded-xl border px-4 pb-2.5 pt-6 text-[15px] outline-none transition-all duration-300 placeholder:text-transparent",
    tone === "light"
      ? "border-ink/12 bg-white text-ink focus:border-gold focus:ring-4 focus:ring-gold/15"
      : "border-white/15 bg-white/5 text-white focus:border-gold focus:bg-white/10 focus:ring-4 focus:ring-gold/15"
  );

const labelCls = (tone: Tone) =>
  clsx(
    "pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors peer-focus:text-gold",
    tone === "light" ? "text-mist" : "text-white/55"
  );

export function Input({ label, tone = "light", className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; tone?: Tone }) {
  return (
    <label className={clsx("relative block", className)}>
      <input {...props} placeholder={props.placeholder ?? label} className={base(tone)} />
      <span className={labelCls(tone)}>
        {label}
        {props.required && <span className="text-gold"> *</span>}
      </span>
    </label>
  );
}

export function Select({
  label,
  tone = "light",
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; tone?: Tone; children: ReactNode }) {
  return (
    <label className={clsx("relative block", className)}>
      <select {...props} className={clsx(base(tone), "appearance-none pr-10", tone === "dark" && "[&>option]:text-ink")}>
        {children}
      </select>
      <span className={labelCls(tone)}>
        {label}
        {props.required && <span className="text-gold"> *</span>}
      </span>
      <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 opacity-50" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    </label>
  );
}

export function Textarea({ label, tone = "light", className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; tone?: Tone }) {
  return (
    <label className={clsx("relative block", className)}>
      <textarea {...props} rows={props.rows ?? 4} placeholder={label} className={clsx(base(tone), "resize-none")} />
      <span className={labelCls(tone)}>{label}</span>
    </label>
  );
}

/** Hidden field bots fill in; humans never see it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ status, children, className }: { status: Status; children: ReactNode; className?: string }) {
  return (
    <button type="submit" disabled={status === "submitting"} className={clsx("btn-gold w-full disabled:opacity-70", className)}>
      {status === "submitting" ? (
        <>
          <Loader2 size={18} className="animate-spin" /> Sending…
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormError({ status, error }: { status: Status; error: string }) {
  return (
    <AnimatePresence>
      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="rounded-lg bg-rosewood/10 px-4 py-3 text-sm text-rosewood"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function SuccessPanel({ title, message, tone = "light", onReset }: { title: string; message: string; tone?: Tone; onReset?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center py-8 text-center"
      role="status"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-gold text-ink"
      >
        <Check size={30} strokeWidth={2.5} />
      </motion.span>
      <h3 className="mt-6 font-display text-3xl">{title}</h3>
      <p className={clsx("mt-3 max-w-sm text-sm leading-relaxed", tone === "light" ? "text-mist" : "text-white/70")}>{message}</p>
      {onReset && (
        <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-gold underline-offset-4 hover:underline">
          Send another request
        </button>
      )}
    </motion.div>
  );
}

export function Consent({ tone = "light" }: { tone?: Tone }) {
  return (
    <p className={clsx("text-xs leading-relaxed", tone === "light" ? "text-mist" : "text-white/50")}>
      By submitting, you agree to be contacted by Keystone Crest Realty about your inquiry. We never share your details.
    </p>
  );
}
