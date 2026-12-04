"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { MapPin, Search, Star } from "lucide-react";
import { SplitText, ease } from "../motion";
import { img, photos } from "@/lib/site";
import { markets, propertyTypes } from "@/lib/properties";

const prices = [
  { v: "", l: "Any price" },
  { v: "3000000", l: "Up to $3M" },
  { v: "5000000", l: "Up to $5M" },
  { v: "10000000", l: "Up to $10M" },
  { v: "20000000", l: "Up to $20M" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const router = useRouter();
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");
  const [max, setMax] = useState("");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (loc) q.set("location", loc);
    if (type) q.set("type", type);
    if (max) q.set("maxPrice", max);
    router.push(`/properties${q.toString() ? `?${q}` : ""}`);
  }

  const field = "w-full appearance-none bg-transparent text-[15px] font-semibold text-ink outline-none";

  return (
    <section ref={ref} className="relative h-[115svh] min-h-[760px] bg-ivory">
      <motion.div style={{ borderBottomLeftRadius: radius, borderBottomRightRadius: radius }} className="grain sticky top-0 h-[100svh] min-h-[700px] overflow-hidden bg-ink">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <motion.div initial={{ scale: 1.25, filter: "blur(8px)" }} animate={{ scale: 1, filter: "blur(0px)" }} transition={{ duration: 2.4, ease }} className="absolute inset-0">
            <Image src={img(photos.hero, 2400)} alt="Modern luxury residence at dusk with warm interior lighting" fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/25 to-ink/85" />

        <motion.div style={{ y: textY, opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-14 pt-32 text-white md:justify-center md:pb-0">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1, ease }} className="eyebrow text-gold-soft">
            Luxury Real Estate · Since 2009
          </motion.p>
          <SplitText
            as="h1"
            immediate
            delay={0.7}
            text="Where extraordinary homes find their *people.*"
            className="mt-6 max-w-5xl text-[13vw] leading-[0.9] sm:text-7xl md:text-8xl xl:text-[8.5rem]"
            accentClassName="italic text-gold-soft"
          />
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 1, ease }} className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 md:mt-7 md:text-lg">
            Private access to estates, penthouses and waterfront residences across twelve of America&apos;s most coveted markets, guided by advisors who know every street.
          </motion.p>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.1, ease }}
            className="mt-8 grid w-full max-w-4xl grid-cols-[1fr_auto] gap-1 rounded-full md:mt-10 bg-white/95 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] backdrop-blur md:grid-cols-[1.3fr_1fr_1fr_auto]"
            aria-label="Search properties"
          >
            <label className="rounded-full px-6 py-3 transition hover:bg-sand/60">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Location</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)} className={field}>
                <option value="">All markets</option>
                {markets.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </label>
            <label className="hidden rounded-full px-6 py-3 transition hover:bg-sand/60 md:block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Property type</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
                <option value="">Any type</option>
                {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="hidden rounded-full px-6 py-3 transition hover:bg-sand/60 md:block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Budget</span>
              <select value={max} onChange={(e) => setMax(e.target.value)} className={field}>
                {prices.map((p) => <option key={p.v} value={p.v}>{p.l}</option>)}
              </select>
            </label>
            <button type="submit" className="btn-gold h-full min-h-14 rounded-full! px-5! sm:px-8!">
              <Search size={18} /> <span className="hidden sm:inline">Search</span>
            </button>
          </motion.form>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }} className="mt-6 flex flex-wrap items-center gap-x-8 md:mt-8 gap-y-3 text-sm text-white/75">
            <span className="flex items-center gap-2">
              <span className="flex text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
              4.9 from 640+ client reviews
            </span>
            <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" /> 12 luxury markets</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8, duration: 1.2, ease }}
          className="absolute bottom-14 right-12 hidden w-72 rounded-3xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-xl xl:block"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-soft">Closed in 2026</p>
          <p className="mt-2 font-display text-5xl">$2.4B</p>
          <p className="mt-1 text-sm text-white/70">in luxury sales, with homes selling 23 days faster than the market average.</p>
        </motion.div>

        <motion.div style={{ opacity: fade }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 md:flex">
          Scroll
          <span className="relative h-12 w-px overflow-hidden bg-white/20">
            <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-gold" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
