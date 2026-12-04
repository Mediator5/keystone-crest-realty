import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { Counter, Marquee, ParallaxImage, Reveal, RevealGroup, RevealItem, ScrollText, SplitText } from "@/components/motion";
import { agents } from "@/lib/properties";
import { img, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Our Advisors",
  description: "Meet Keystone Crest Realty, a boutique luxury real estate agency founded in 2009, and the advisors who represent exceptional homes across twelve markets.",
};

const values = [
  { t: "Listen first", d: "Every search and every sale begins with understanding the life behind the address." },
  { t: "Tell the truth", d: "Candid pricing advice and honest feedback, even when it isn't what people expect to hear." },
  { t: "Make it beautiful", d: "Homes deserve editorial-quality marketing. Clients deserve a calm, elegant process." },
  { t: "Open every door", d: "Our community is diverse, and so is our network. Everyone is welcome at Keystone Crest." },
];

const timeline = [
  { y: "2009", t: "Founded in Atlanta", d: "Danielle Brooks opens a two-person office in Buckhead." },
  { y: "2014", t: "Florida & the coast", d: "Miami and Palm Beach offices open, led by Claire Donovan." },
  { y: "2018", t: "West Coast debut", d: "James Holloway launches our Los Angeles and Scottsdale practice." },
  { y: "2022", t: "New York & beyond", d: "Tribeca, the Hamptons and Chicago join the Keystone Crest family." },
  { y: "2026", t: "$2.4B in annual sales", d: "Our strongest year yet, with 38% of homes sold privately." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Built on *trust,* one home at a time"
        subtitle="Since 2009, Keystone Crest has helped families, founders and first-time luxury buyers find homes that fit their lives, with the care of a boutique and the reach of a national firm."
        image={img(photos.teamMeeting, 2400)}
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal><p className="eyebrow text-gold-deep">Who we are</p></Reveal>
            <ScrollText
              className="mt-8 font-display text-4xl leading-[1.15] md:text-5xl"
              text="We believe buying or selling a remarkable home should feel as good as living in one. That means fewer clients, more attention, and advisors who treat your move like their own."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ParallaxImage src={img(photos.blackWomanLaptop, 1000)} alt="Advisor working with a client" className="aspect-[3/4] rounded-[24px]" sizes="25vw" />
            <ParallaxImage src={img(photos.handshake, 1000)} alt="Handshake closing a home sale" className="mt-20 aspect-[3/4] rounded-[24px]" speed={0.2} sizes="25vw" />
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sand py-10">
        <Marquee items={["Listen first", "Tell the truth", "Make it beautiful", "Open every door"]} />
      </section>

      <section className="bg-ivory py-28">
        <div className="container-x">
          <RevealGroup className="grid gap-px overflow-hidden rounded-[28px] bg-ink/10 md:grid-cols-4">
            {values.map((v, i) => (
              <RevealItem key={v.t} className="bg-ivory p-8 md:p-10">
                <span className="font-display text-6xl text-gold">0{i + 1}</span>
                <h3 className="mt-6 text-3xl">{v.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{v.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealGroup className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-4">
            {[
              { v: 17, s: " yrs", l: "Serving luxury clients" },
              { v: 12, l: "Markets nationwide" },
              { v: 640, s: "+", l: "Five-star reviews" },
              { v: 38, s: "%", l: "Homes sold off-market" },
            ].map((s) => (
              <RevealItem key={s.l}>
                <Counter value={s.v} suffix={s.s} className="font-display text-6xl md:text-7xl" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-mist">{s.l}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink py-28 text-white md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><p className="eyebrow text-gold-soft">Milestones</p></Reveal>
            <SplitText text="Seventeen years of *firsts*" className="mt-5 text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-soft" />
            <Reveal delay={0.2}>
              <ParallaxImage src={img(photos.whiteVilla, 1200)} alt="White villa with pool" className="mt-10 hidden aspect-[4/3] rounded-[24px] lg:block" sizes="35vw" />
            </Reveal>
          </div>
          <ol className="relative border-l border-white/15">
            {timeline.map((t, i) => (
              <Reveal key={t.y} delay={i * 0.05}>
                <li className="relative pb-16 pl-10 last:pb-0">
                  <span className="absolute -left-[7px] top-3 h-3.5 w-3.5 rounded-full border-2 border-gold bg-ink" />
                  <p className="font-display text-6xl text-gold-soft md:text-7xl">{t.y}</p>
                  <h3 className="mt-3 text-3xl">{t.t}</h3>
                  <p className="mt-2 max-w-md text-white/65">{t.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-24 bg-ivory py-28 md:py-36">
        <div className="container-x">
          <div className="max-w-3xl">
            <Reveal><p className="eyebrow text-gold-deep">The team</p></Reveal>
            <SplitText text="Advisors you'll be *glad* to know" className="mt-5 text-5xl leading-[0.95] md:text-7xl" accentClassName="italic text-gold-deep" />
          </div>
          <RevealGroup className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((a) => (
              <RevealItem key={a.id}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-linen">
                    <Image src={img(a.image, 1000)} alt={a.name} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur">{a.region}</span>
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-3xl">{a.name}</h3>
                      <p className="text-sm text-mist">{a.role}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-deep">{a.sales}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{a.bio}</p>
                  <div className="mt-4 flex gap-5 text-sm font-semibold">
                    <a href={`tel:${a.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-gold-deep"><Phone size={14} /> Call</a>
                    <a href={`mailto:${a.email}`} className="flex items-center gap-2 hover:text-gold-deep"><Mail size={14} /> Email</a>
                    <Link href="/contact" className="flex items-center gap-1 hover:text-gold-deep">Book time <ArrowUpRight size={14} /></Link>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand image={photos.blackMotherDaughter} title="Let's find the home your *family* will grow into." />
    </>
  );
}
