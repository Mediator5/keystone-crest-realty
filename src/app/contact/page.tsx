import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactTabs from "./ContactTabs";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { img, photos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us · Book a Private Viewing",
  description: "Book a private viewing or speak with a Keystone Crest advisor. Offices in Atlanta, Miami, Los Angeles and New York.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's talk about *home*"
        subtitle="Book a private viewing, ask about a listing or simply start a conversation. A real person will reply, usually within the hour."
        image={img(photos.interiorStair, 2400)}
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <Reveal><p className="eyebrow text-gold-deep">Reach us directly</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-5xl leading-[0.95] md:text-6xl">We&apos;re here <span className="italic text-gold-deep">seven days</span> a week</h2>
            </Reveal>
            <RevealGroup className="mt-10 space-y-5">
              <RevealItem>
                <a href={site.phoneHref} className="group flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-gold">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-deep transition group-hover:bg-gold group-hover:text-ink"><Phone size={19} /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist">Call</span>
                    <span className="font-display text-2xl">{site.phone}</span>
                  </span>
                </a>
              </RevealItem>
              <RevealItem>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-gold">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-deep transition group-hover:bg-gold group-hover:text-ink"><Mail size={19} /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist">Email</span>
                    <span className="font-display text-2xl">{site.email}</span>
                  </span>
                </a>
              </RevealItem>
              <RevealItem>
                <div className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-deep"><Clock size={19} /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist">Hours</span>
                    <span className="text-[15px] font-semibold">{site.hours}</span>
                  </span>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>

          <Reveal delay={0.15} className="rounded-[28px] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(14,26,43,0.35)] md:p-10">
            <Suspense fallback={<div className="min-h-[500px]" />}>
              <ContactTabs />
            </Suspense>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-x">
          <Reveal><p className="eyebrow text-gold-deep">Our offices</p></Reveal>
          <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.offices.map((o) => (
              <RevealItem key={o.city} className="rounded-[22px] bg-ivory p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">{o.label}</p>
                <h3 className="mt-3 text-4xl">{o.city}</h3>
                <p className="mt-4 flex items-start gap-2 text-sm text-ink/70"><MapPin size={15} className="mt-0.5 shrink-0 text-gold-deep" /> {o.address}</p>
                <a href={`tel:${o.phone.replace(/[^+\d]/g, "")}`} className="mt-2 flex items-center gap-2 text-sm font-semibold"><Phone size={14} className="text-gold-deep" /> {o.phone}</a>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 overflow-hidden rounded-[28px]">
            <iframe
              title="Keystone Crest Realty headquarters map"
              src="https://maps.google.com/maps?q=Buckhead%2C%20Atlanta%2C%20GA&z=13&output=embed"
              className="h-[420px] w-full grayscale-[60%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
