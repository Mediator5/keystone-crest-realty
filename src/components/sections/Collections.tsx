"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/lib/site";
import { properties } from "@/lib/properties";

const collections = [
  { name: "Waterfront", blurb: "Docks, beaches and endless horizons", image: "1613977257363-707ba9348227", type: "Waterfront" },
  { name: "Sky Residences", blurb: "Penthouses above the skyline", image: "1568115286680-d203e08a8be6", type: "Penthouse" },
  { name: "Grand Estates", blurb: "Gated acreage and timeless stature", image: "1756064173162-326c8e85215d", type: "Estate" },
  { name: "Modern Architecture", blurb: "Glass, light and clean lines", image: "1613490493576-7fde63acd811", type: "Modern" },
  { name: "Wine & Country", blurb: "Vineyards, lakes and slower days", image: "1794341396090-edf5f740e3ce", type: "Villa" },
] as const;

/** Vertical scroll drives a horizontal gallery on large screens (Webflow-style pinned section). */
export default function Collections() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const measure = () => {
      const isDesk = window.matchMedia("(min-width: 1024px)").matches;
      setDesktop(isDesk);
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const count = (c: (typeof collections)[number]) =>
    properties.filter((p) => p.collection === c.name).length;

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink text-white"
      style={desktop ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={desktop ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="container-x mb-10 flex items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-gold-soft">Signature collections</p>
            <h2 className="mt-5 max-w-2xl text-5xl leading-[0.95] md:text-7xl">
              Find the life <span className="italic text-gold-soft">you&apos;re</span> looking for
            </h2>
          </div>
          {desktop && (
            <div className="hidden w-56 lg:block">
              <div className="h-px w-full bg-white/15">
                <motion.div style={{ width: progress }} className="h-px bg-gold" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">Keep scrolling</p>
            </div>
          )}
        </div>

        <motion.div
          ref={trackRef}
          style={desktop ? { x } : undefined}
          className={desktop ? "flex gap-6 pl-[max(3rem,calc((100vw-1440px)/2+3rem))] pr-12" : "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8"}
        >
          {collections.map((c, i) => (
            <Link
              key={c.name}
              href={`/properties?type=${c.type}`}
              className="group relative h-[62vh] min-h-[420px] w-[80vw] shrink-0 snap-start overflow-hidden rounded-[28px] sm:w-[55vw] lg:w-[34vw]"
            >
              <Image src={img(c.image, 1400)} alt={c.name} fill sizes="(min-width:1024px) 34vw, 80vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <span className="absolute left-6 top-6 font-display text-7xl text-white/25">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-white/70">{c.blurb}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">{count(c) || "New"} residences</p>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
