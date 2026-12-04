import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Magnetic, ParallaxImage, Reveal, SplitText } from "../motion";
import { img, photos, site } from "@/lib/site";

export default function CtaBand({
  title = "Your next *chapter* begins with a private viewing.",
  text = "Tell us what home means to you. We'll curate a shortlist, including off-market residences, and arrange viewings around your schedule.",
  image = photos.blackCoupleEmbrace,
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ParallaxImage src={img(image)} alt="" className="absolute inset-0 opacity-45" speed={0.14} reveal={false} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="container-x relative grid gap-10 py-28 md:py-40 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Reveal>
            <p className="eyebrow text-gold-soft">Begin the conversation</p>
          </Reveal>
          <SplitText text={title} className="mt-6 max-w-3xl text-5xl leading-[0.98] md:text-7xl" accentClassName="italic text-gold-soft" />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">{text}</p>
          </Reveal>
        </div>
        <Reveal delay={0.3} className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
          <Magnetic>
            <Link href="/contact?inquiry=viewing" className="btn-gold px-9! py-5! text-base!">
              Book a Private Viewing <ArrowUpRight size={18} />
            </Link>
          </Magnetic>
          <a href={site.phoneHref} className="btn-outline-light px-9! py-5! text-base!">
            <Phone size={17} /> {site.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
