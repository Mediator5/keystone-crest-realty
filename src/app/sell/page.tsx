import type { Metadata } from "next";
import { Camera, Globe2, LineChart, Lock, Users, Video } from "lucide-react";
import PageHero from "@/components/PageHero";
import ValuationForm from "@/components/forms/ValuationForm";
import Testimonials from "@/components/sections/Testimonials";
import { Counter, ParallaxImage, Reveal, RevealGroup, RevealItem, SplitText } from "@/components/motion";
import { img, photos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Your Luxury Home · Free Valuation",
  description: "Request a free, confidential valuation of your luxury home. Keystone Crest sellers achieve 101.6% of list price and sell 23 days faster than the market average.",
};

const pillars = [
  { icon: LineChart, t: "Precision pricing", d: "Private and public sales data, reviewed by a senior advisor, not an algorithm." },
  { icon: Camera, t: "Editorial photography", d: "Architectural photographers and stylists who know how to make light do the work." },
  { icon: Video, t: "Cinematic home films", d: "A short film for every listing, cut for web, social and private screenings." },
  { icon: Globe2, t: "Global reach", d: "Placement with international partners and luxury publications in 40+ countries." },
  { icon: Users, t: "Qualified buyers", d: "A private database of pre-approved buyers actively looking right now." },
  { icon: Lock, t: "Total discretion", d: "Off-market and quiet-listing options with vetted, NDA-signed viewings." },
];

export default function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="Sell with Keystone Crest"
        title="Sell for *more,* with less stress"
        subtitle="From pricing strategy to the final signature, we handle every detail with care, creativity and quiet confidence."
        image={img(photos.heroAlt, 2400)}
        crumbs={[{ href: "/sell", label: "Sell" }]}
      >
        <Reveal delay={1}>
          <a href="#valuation" className="btn-gold mt-9">Get my free valuation</a>
        </Reveal>
      </PageHero>

      <section className="bg-ivory py-20">
        <div className="container-x">
          <RevealGroup className="grid grid-cols-2 gap-10 border-b border-ink/10 pb-16 md:grid-cols-4">
            {[
              { v: 101.6, s: "%", d: 1, l: "Of list price achieved" },
              { v: 23, s: " days", l: "Faster than average" },
              { v: 94, s: "%", l: "Sold in the first 60 days" },
              { v: 40, s: "+", l: "Countries reached" },
            ].map((s) => (
              <RevealItem key={s.l}>
                <Counter value={s.v} suffix={s.s} decimals={s.d} className="font-display text-6xl md:text-7xl" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-mist">{s.l}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-ivory pb-28">
        <div className="container-x">
          <div className="max-w-3xl">
            <Reveal><p className="eyebrow text-gold-deep">Our marketing</p></Reveal>
            <SplitText text="Every home deserves a *standing ovation*" className="mt-5 text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-deep" />
          </div>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, t, d }) => (
              <RevealItem key={t} className="group rounded-[24px] border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_30px_60px_-30px_rgba(14,26,43,0.3)]">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-sand text-gold-deep transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-3xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="valuation" className="scroll-mt-20 bg-ink py-28 text-white md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-start">
          <div>
            <Reveal><p className="eyebrow text-gold-soft">Free & confidential</p></Reveal>
            <SplitText text="Request your *home valuation*" className="mt-5 text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-soft" />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4 text-white/75">
                <li>✦ A senior advisor reviews your home personally</li>
                <li>✦ Private sales data you won&apos;t find online</li>
                <li>✦ A pricing and marketing plan within 24 hours</li>
                <li>✦ No obligation, no pressure</li>
              </ul>
            </Reveal>
            <Reveal delay={0.25}>
              <ParallaxImage src={img(photos.whiteCoupleBoxes, 1400)} alt="Happy homeowners in their new home" className="mt-12 aspect-[16/10] rounded-[24px]" sizes="45vw" />
            </Reveal>
            <p className="mt-6 text-sm text-white/60">
              Rather talk now? Call <a href={site.phoneHref} className="font-semibold text-gold-soft">{site.phone}</a>
            </p>
          </div>
          <Reveal delay={0.2} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur md:p-10">
            <ValuationForm tone="dark" />
          </Reveal>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
