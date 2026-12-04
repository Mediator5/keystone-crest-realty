import nodemailer, { type Transporter } from "nodemailer";
import { site } from "./site";

export type InquiryType = "viewing" | "contact" | "valuation" | "newsletter";

/**
 * Each form goes to its own inbox. Set these in .env.local.
 * Anything left blank falls back to LEADS_TO_EMAIL.
 */
export function recipientsFor(type: InquiryType): string[] {
  const fallback = process.env.LEADS_TO_EMAIL || site.email;
  const map: Record<InquiryType, string | undefined> = {
    viewing: process.env.VIEWINGS_TO_EMAIL,
    contact: process.env.CONTACT_TO_EMAIL,
    valuation: process.env.VALUATIONS_TO_EMAIL,
    newsletter: process.env.NEWSLETTER_TO_EMAIL,
  };
  return (map[type] || fallback)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isEmailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendMail(opts: { to: string[]; cc?: string[]; replyTo?: string; subject: string; html: string; text: string }) {
  const from = process.env.MAIL_FROM || `${site.name} <${process.env.SMTP_USER}>`;
  return getTransporter().sendMail({
    from,
    to: opts.to.join(", "),
    cc: opts.cc?.length ? opts.cc.join(", ") : undefined,
    replyTo: opts.replyTo,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
  });
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** Branded email shell shared by team notifications and client confirmations. */
export function emailLayout(opts: { heading: string; intro: string; rows?: [string, string][]; cta?: { label: string; href: string }; footer?: string }) {
  const rows = (opts.rows || [])
    .filter(([, v]) => v && v.trim())
    .map(
      ([k, v]) => `<tr>
        <td style="padding:12px 16px;border-bottom:1px solid #EFE6DA;font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6B7686;width:34%;vertical-align:top">${escapeHtml(k)}</td>
        <td style="padding:12px 16px;border-bottom:1px solid #EFE6DA;font:15px/1.55 Arial,sans-serif;color:#0E1A2B;white-space:pre-wrap">${escapeHtml(v)}</td>
      </tr>`
    )
    .join("");
  const cta = opts.cta
    ? `<p style="margin:28px 0 0"><a href="${opts.cta.href}" style="display:inline-block;background:#C6A15B;color:#0E1A2B;padding:14px 26px;border-radius:999px;font:700 13px Arial,sans-serif;letter-spacing:.06em;text-decoration:none">${escapeHtml(opts.cta.label)}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#F8F4EE;padding:32px 12px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden">
    <tr><td style="background:#0E1A2B;padding:28px 32px">
      <div style="font:600 24px Georgia,serif;color:#F8F4EE">Keystone Crest</div>
      <div style="font:700 9px Arial,sans-serif;letter-spacing:.42em;color:#C6A15B;margin-top:6px">REALTY</div>
    </td></tr>
    <tr><td style="padding:32px">
      <h1 style="margin:0 0 12px;font:500 28px/1.2 Georgia,serif;color:#0E1A2B">${escapeHtml(opts.heading)}</h1>
      <p style="margin:0 0 24px;font:15px/1.6 Arial,sans-serif;color:#3b4656">${opts.intro}</p>
      ${rows ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #EFE6DA;border-radius:12px;border-collapse:separate">${rows}</table>` : ""}
      ${cta}
    </td></tr>
    <tr><td style="padding:20px 32px;background:#EFE6DA;font:12px/1.6 Arial,sans-serif;color:#6B7686">
      ${opts.footer || `${site.name} · ${site.hq.line1}, ${site.hq.line2} · ${site.phone}`}
    </td></tr>
  </table></body></html>`;
}
