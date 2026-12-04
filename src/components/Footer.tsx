import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import NewsletterForm from "./forms/NewsletterForm";
import { Reveal } from "./motion";
import { site } from "@/lib/site";
import { properties } from "@/lib/properties";

const socialIcons: Record<string, ReactNode> = {
  instagram: (
    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5.5-3a1 1 0 100 2 1 1 0 000-2z" />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z" />
  ),
  facebook: <path d="M14 8V6.2c0-.8.5-1.2 1.2-1.2H17V2h-2.6C11.6 2 10.5 3.8 10.5 6.3V8H8v3h2.5v11H14V11h2.6l.4-3z" />,
  youtube: (
    <path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.75 15.02V8.98L15.5 12z" />
  ),
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-midnight text-white/80">
      <div className="container-x grid gap-14 border-b border-white/10 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" className="text-white">
            <Logo />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{site.description}</p>
          <div className="mt-8 flex gap-3">
            {Object.entries(site.socials).map(([k, href]) => (
              <a
                key={k}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={k}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:bg-gold hover:text-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  {socialIcons[k]}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Explore</h4>
          <ul className="mt-6 space-y-3 text-sm">
            {[{ href: "/", label: "Home" }, ...site.nav, { href: "/contact?inquiry=viewing", label: "Book a Viewing" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Featured homes</h4>
          <ul className="mt-6 space-y-3 text-sm">
            {properties.filter((p) => p.featured).slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/properties/${p.slug}`} className="link-underline hover:text-white">{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Private previews</h4>
          <p className="mt-6 text-sm leading-relaxed text-white/60">
            Be the first to see new and off-market listings, plus our quarterly luxury market report.
          </p>
          <div className="mt-5">
            <NewsletterForm />
          </div>
          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {site.hq.line1}, {site.hq.line2}</li>
            <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-white"><Phone size={16} className="text-gold" /> {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white"><Mail size={16} className="text-gold" /> {site.email}</a></li>
          </ul>
        </div>
      </div>

      <Reveal y={80} className="container-x overflow-hidden pt-10">
        <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[15.5vw] leading-[0.8] text-white/[0.06] xl:text-[13.5rem]">
          Keystone Crest
        </p>
      </Reveal>

      <div className="container-x flex flex-col gap-3 pt-8 pb-24 md:pb-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <p>© {year} {site.name}. All rights reserved. Licensed real estate brokerage.</p>
        <p className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M12 3L2 10h3v10h14V10h3L12 3zm-3 11h6v2H9v-2zm0-3h6v2H9v-2z" /></svg>
          Equal Housing Opportunity · Information deemed reliable but not guaranteed.
        </p>
      </div>
    </footer>
  );
}
