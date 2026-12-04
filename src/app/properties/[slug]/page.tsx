import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Bath, BedDouble, CalendarDays, Car, Check, ChevronRight, Mail, MapPin, Maximize, Phone, Trees } from "lucide-react";
import Gallery from "./Gallery";
import MortgageCalculator from "./MortgageCalculator";
import ViewingForm from "@/components/forms/ViewingForm";
import PropertyCard from "@/components/PropertyCard";
import CtaBand from "@/components/sections/CtaBand";
import { Reveal, RevealGroup, RevealItem, SplitText } from "@/components/motion";
import { formatPrice, getAgent, getProperty, properties } from "@/lib/properties";
import { img, site } from "@/lib/site";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  return {
    title: `${p.title}, ${p.city} ${p.state} · ${formatPrice(p.price)}`,
    description: `${p.beds} bed, ${p.baths} bath ${p.type.toLowerCase()} in ${p.neighborhood}, ${p.city}. ${p.tagline}. Book a private viewing with Keystone Crest Realty.`,
    openGraph: { images: [{ url: img(p.images[0], 1200) }] },
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();
  const agent = getAgent(p.agentId)!;
  const similar = properties
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.market === p.market || b.type === p.type) - Number(a.market === p.market || a.type === p.type))
    .slice(0, 3);

  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: p.beds },
    { icon: Bath, label: "Bathrooms", value: p.baths },
    { icon: Maximize, label: "Interior", value: `${p.sqft.toLocaleString()} ft²` },
    { icon: Trees, label: "Lot", value: p.lotAcres ? `${p.lotAcres} acres` : "Full floor" },
    { icon: CalendarDays, label: "Built", value: p.yearBuilt },
    { icon: Car, label: "Parking", value: `${p.garage} cars` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: p.title,
    description: p.description[0],
    numberOfRooms: p.beds,
    floorSize: { "@type": "QuantitativeValue", value: p.sqft, unitCode: "FTK" },
    address: { "@type": "PostalAddress", addressLocality: p.city, addressRegion: p.state, addressCountry: "US" },
    image: p.images.map((i) => img(i, 1600)),
    offers: { "@type": "Offer", price: p.price, priceCurrency: "USD" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-ink pb-6 pt-28 text-white">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/properties" className="hover:text-white">Properties</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{p.title}</span>
          </nav>
          <Gallery images={p.images} title={p.title} />
        </div>
      </section>

      <section className="bg-ink pb-14 pt-8 text-white">
        <div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink">{p.status}</span>
              <span className="flex items-center gap-2 text-sm text-white/70">
                <MapPin size={15} className="text-gold" /> {p.neighborhood}, {p.city}, {p.state}
              </span>
            </div>
            <SplitText as="h1" immediate text={p.title} className="mt-5 text-5xl leading-[0.95] md:text-7xl" />
            <p className="mt-3 font-display text-2xl italic text-gold-soft">{p.tagline}</p>
          </div>
          <Reveal className="lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Offered at</p>
            <p className="mt-1 font-display text-5xl md:text-6xl">{formatPrice(p.price)}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_420px]">
          <div className="min-w-0">
            <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-ink/10 bg-ink/10 sm:grid-cols-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <RevealItem key={label} className="bg-white p-6">
                  <Icon size={20} className="text-gold-deep" />
                  <p className="mt-4 font-display text-3xl">{value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-mist">{label}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="mt-16">
              <Reveal>
                <p className="eyebrow text-gold-deep">About the residence</p>
              </Reveal>
              {p.description.map((para, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p className={i === 0 ? "mt-6 font-display text-3xl leading-snug md:text-[2.15rem]" : "mt-6 text-lg leading-relaxed text-ink/75"}>{para}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-2">
              <Reveal>
                <h2 className="text-3xl">Highlights</h2>
                <ul className="mt-6 space-y-4">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-deep"><Check size={14} /></span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-3xl">Amenities</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.amenities.map((a) => (
                    <span key={a} className="rounded-full border border-ink/12 bg-white px-4 py-2 text-sm">{a}</span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-16">
              <MortgageCalculator price={p.price} />
            </Reveal>

            <Reveal className="mt-16">
              <div className="flex flex-col gap-6 rounded-[24px] bg-sand p-7 sm:flex-row sm:items-center md:p-9">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full">
                  <Image src={img(agent.image, 400)} alt={agent.name} fill sizes="112px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Listing advisor</p>
                  <h3 className="mt-2 text-3xl">{agent.name}</h3>
                  <p className="text-sm text-mist">{agent.role}</p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                    <a href={`tel:${agent.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-gold-deep"><Phone size={15} /> {agent.phone}</a>
                    <a href={`mailto:${agent.email}?subject=${encodeURIComponent(`Inquiry: ${p.title}`)}`} className="flex items-center gap-2 hover:text-gold-deep"><Mail size={15} /> Email {agent.name.split(" ")[0]}</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start" id="book">
            <Reveal x={30} y={0} className="rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-40px_rgba(14,26,43,0.35)] md:p-8">
              <p className="eyebrow text-gold-deep">Private viewing</p>
              <h2 className="mt-3 text-3xl leading-tight">See {p.title} in person</h2>
              <p className="mb-6 mt-2 text-sm text-mist">Choose a day. We&apos;ll confirm within two business hours.</p>
              <ViewingForm propertySlug={p.slug} compact />
            </Reveal>
            <p className="mt-5 text-center text-sm text-mist">
              Prefer to talk? Call <a href={site.phoneHref} className="font-semibold text-ink">{site.phone}</a>
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-5xl leading-none md:text-6xl">You may also <span className="italic text-gold-deep">love</span></h2>
            <Link href="/properties" className="btn-outline-dark">All properties <ArrowUpRight size={16} /></Link>
          </div>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {similar.map((s) => (
              <RevealItem key={s.slug}>
                <PropertyCard property={s} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand title={`Ready to see *${p.title.replace(/^The /, "")}?*`} image={p.images[1]} />
    </>
  );
}
