"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { testimonials } from "@/lib/properties";
import { img } from "@/lib/site";
import { ease } from "../motion";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[i];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((n) => (n + 1) % testimonials.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused]);

  const go = (d: number) => setI((n) => (n + d + testimonials.length) % testimonials.length);

  return (
    <section className="overflow-hidden bg-sand py-28 md:py-36" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.4fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={t.image}
              initial={{ clipPath: "inset(0 0 100% 0 round 28px)", scale: 1.1 }}
              animate={{ clipPath: "inset(0 0 0% 0 round 28px)", scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease }}
              className="absolute inset-0 overflow-hidden rounded-[28px]"
            >
              <Image src={img(t.image, 1000)} alt={t.name} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-ink px-6 py-5 text-white shadow-xl md:-right-10">
            <p className="font-display text-4xl">4.9<span className="text-gold">/5</span></p>
            <p className="text-xs text-white/60">640+ verified reviews</p>
          </div>
        </div>

        <div>
          <p className="eyebrow text-gold-deep">Client stories</p>
          <div className="mt-6 flex text-gold">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={18} fill="currentColor" />)}</div>
          <div className="relative mt-6 min-h-[300px] md:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7, ease }}>
                <blockquote className="font-display text-3xl leading-[1.2] md:text-[2.75rem]">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-mist">{t.detail}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center gap-6">
            <div className="flex gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white">
                <ArrowLeft size={18} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white">
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="flex flex-1 gap-2">
              {testimonials.map((_, k) => (
                <button key={k} type="button" onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1}`} className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                  {k === i && (
                    <motion.span
                      key={`${i}-${paused}`}
                      className="absolute inset-y-0 left-0 bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: paused ? "100%" : "100%" }}
                      transition={{ duration: paused ? 0.3 : 7, ease: "linear" }}
                    />
                  )}
                  {k < i && <span className="absolute inset-0 bg-ink/40" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
