import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gem, KeyRound, ShieldCheck, Sparkles } from "lucide-react";
import Hero from "@/components/sections/Hero";
import Collections from "@/components/sections/Collections";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import PropertyCard from "@/components/PropertyCard";
import ValuationForm from "@/components/forms/ValuationForm";
import { Counter, Magnetic, Marquee, ParallaxImage, Reveal, RevealGroup, RevealItem, ScrollText, SplitText } from "@/components/motion";
import { agents, properties } from "@/lib/properties";
import { img, photos, site } from "@/lib/site";

export default function HomePage() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Markets ticker */}
      <section className="border-b border-ink/10 bg-ivory py-10 text-ink/80">
        <Marquee items={site.markets} />
      </section>

      {/* Intro statement */}
      <section className="relative bg-ivory py-28 md:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-gold-deep">A boutique agency, by design</p>
            </Reveal>
            <ScrollText
              className="mt-8 font-display text-4xl leading-[1.15] md:text-[3.4rem]"
              text="We represent a small number of exceptional homes and the people who love them. No volume targets, no pressure, just honest advice, beautiful marketing and an address book that opens doors others can't."
            />
            <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-6">
              <Magnetic>
                <Link href="/about" className="btn-ink">
                  Our story <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
              <Link href="/properties" className="link-underline text-sm font-semibold">
                Explore all {properties.length} residences
              </Link>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <ParallaxImage src={img(photos.blackCoupleHome, 1200)} alt="Couple relaxing together at home" className="aspect-[4/5] w-full rounded-[28px]" sizes="(min-width:1024px) 40vw, 100vw" />
            <ParallaxImage
              src={img("1600210492486-724fe5c67fb0", 900)}
              alt="Bright living room with gallery wall"
              className="absolute -bottom-16 -left-10 hidden aspect-square w-56 rounded-[22px] border-8 border-ivory md:block"
              speed={0.2}
              sizes="240px"
            />
          </div>
        </div>
      </section>

      {/* Featured listings */}
      <section className="bg-ivory pb-28 md:pb-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-deep">Featured residences</p>
              </Reveal>
              <SplitText text="Homes worth *coming home* to" className="mt-5 max-w-2xl text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-deep" />
            </div>
            <Reveal delay={0.2}>
              <Link href="/properties" className="btn-outline-dark">
                View all properties <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.12}>
            {featured.map((p, i) => (
              <RevealItem key={p.slug} className={i % 3 === 1 ? "xl:translate-y-16" : ""}>
                <PropertyCard property={p} priority={i < 3} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Collections />

      {/* Stats */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <RevealGroup className="grid grid-cols-2 gap-y-14 border-y border-ink/10 py-14 md:grid-cols-4">
            {[
              { v: 2.4, p: "$", s: "B", d: 1, l: "Luxury sales closed" },
              { v: 1250, s: "+", l: "Families placed in homes" },
              { v: 23, s: " days", l: "Faster than market average" },
              { v: 101.6, s: "%", d: 1, l: "Of list price achieved" },
            ].map((s) => (
              <RevealItem key={s.l} className="px-4 text-center md:border-l md:border-ink/10 md:first:border-l-0">
                <Counter value={s.v} prefix={s.p} suffix={s.s} decimals={s.d} className="font-display text-5xl text-ink md:text-7xl" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-mist">{s.l}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Why Keystone */}
      <section className="overflow-hidden bg-ivory pb-28 md:pb-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div className="relative grid grid-cols-2 gap-4">
            <ParallaxImage src={img(photos.blackFamily, 1000)} alt="Happy family at home" className="mt-16 aspect-[3/4] rounded-[24px]" sizes="(min-width:1024px) 25vw, 50vw" />
            <ParallaxImage src={img(photos.whiteCoupleMoving, 1000)} alt="Couple celebrating in their new home" className="aspect-[3/4] rounded-[24px]" speed={0.2} sizes="(min-width:1024px) 25vw, 50vw" />
            <Reveal delay={0.4} className="absolute -bottom-6 left-1/2 w-64 -translate-x-1/2 rounded-2xl bg-ink p-5 text-white shadow-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-soft">Off-market access</p>
              <p className="mt-2 text-sm text-white/80">
                <span className="font-display text-3xl text-white">38%</span> of our 2026 sales never appeared online.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow text-gold-deep">Why Keystone Crest</p>
            </Reveal>
            <SplitText text="Luxury service that feels *personal*" className="mt-5 text-5xl leading-[0.95] md:text-6xl" accentClassName="italic text-gold-deep" />
            <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-2">
              {[
                { icon: Gem, t: "Curated, not crowded", d: "A deliberately small portfolio means every home and every client gets senior attention." },
                { icon: KeyRound, t: "Private inventory", d: "Discreet access to off-market and pre-market homes through our network." },
                { icon: Sparkles, t: "Cinematic marketing", d: "Film, editorial photography and global placement that make homes unforgettable." },
                { icon: ShieldCheck, t: "Discretion guaranteed", d: "NDAs, vetted buyers and private viewings for high-profile clients." },
              ].map(({ icon: Icon, t, d }) => (
                <RevealItem key={t}>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-deep">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{d}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <Process />

      {/* Team */}
      <section className="bg-ink py-28 text-white md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-soft">Your advisors</p>
              </Reveal>
              <SplitText text="People who know every *street*" className="mt-5 max-w-2xl text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-soft" />
            </div>
            <Reveal delay={0.2}>
              <Link href="/about#team" className="btn-outline-light">
                Meet the full team <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agents.slice(0, 4).map((a) => (
              <RevealItem key={a.id}>
                <div className="group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-ink-soft">
                    <Image src={img(a.image, 900)} alt={a.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                    <div className="absolute inset-x-3 bottom-3 translate-y-4 rounded-2xl bg-ivory/95 p-4 text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-xs leading-relaxed text-ink/75">{a.bio}</p>
                      <a href={`tel:${a.phone.replace(/[^+\d]/g, "")}`} className="mt-3 inline-block text-xs font-bold text-gold-deep">{a.phone}</a>
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-3xl">{a.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{a.role}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft">{a.sales}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Testimonials />

      {/* Seller valuation */}
      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-deep">Thinking of selling?</p>
            </Reveal>
            <SplitText text="What is your home *really* worth?" className="mt-5 text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-deep" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
                Algorithms can&apos;t see the view from your terrace. Get a confidential valuation from a senior advisor, backed by private sales data, within 24 hours.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <ParallaxImage src={img(photos.keyHandover, 1400)} alt="Agent handing house keys to a happy new homeowner" className="mt-10 aspect-[16/10] rounded-[24px]" sizes="(min-width:1024px) 45vw, 100vw" />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-40px_rgba(14,26,43,0.35)] md:p-10">
            <h3 className="font-display text-3xl">Request a free valuation</h3>
            <p className="mb-7 mt-2 text-sm text-mist">No obligation. Your details stay private.</p>
            <ValuationForm compact />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
